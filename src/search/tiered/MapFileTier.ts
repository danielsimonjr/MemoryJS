/**
 * MapFileTier — shared base of the file-backed index tiers
 *
 * `DiskWarmTier` and `BrotliColdTier` keep their entries in memory and in
 * one file. This base class holds the lock, the lazy load and the operations
 * that both tiers share. A subclass supplies the file access. It can override
 * `put` to add its own bookkeeping.
 *
 * Each line of the file text holds one `{ "k": key, "v": value }` object. A
 * subclass can store that text in another form, for example compressed.
 *
 * @module search/tiered/MapFileTier
 */

import {
  clearMapWithFlushRollback,
  deleteFromMapWithFlushRollback,
  mutateMapWithFlushRollback,
} from '../../utils/mutateMapWithFlushRollback.js';
import { RunExclusiveMutex } from '../../utils/RunExclusiveMutex.js';
import {
  parseJsonlMapLines,
  serializeJsonlMap,
  type JsonlMapFormat,
} from '../../utils/jsonlMapFile.js';
import type { IIndexTier } from './ITieredIndex.js';

/** Line format of the file-backed tiers. */
const TIER_LINE_FORMAT: JsonlMapFormat = { keyField: 'k', valueField: 'v' };

/**
 * Field that marks a tombstone line, `{"k":key,"d":1}`. Only a tier that
 * appends records writes tombstones. The loader accepts them in every tier.
 */
export const TOMBSTONE_FIELD = 'd';

/**
 * Base class of the file-backed tiers.
 *
 * Every operation runs under one lock, because the tier keeps one file.
 * Reads and reloads wait for the lock too, so a failed flush never exposes
 * uncommitted data.
 *
 * @typeParam V - Value type stored in the tier
 */
export abstract class MapFileTier<V> implements IIndexTier<string, V> {
  abstract readonly name: string;

  protected abstract readonly filePath: string;

  /** The loaded entries, or null until the first read or write. */
  protected cache: Map<string, V> | null = null;

  protected readonly mutex = new RunExclusiveMutex();

  /** Returns the text that starts each warning from this tier. */
  protected abstract warnPrefix(): string;

  /** Returns the file text, or null when the file does not exist. */
  protected abstract readContent(): Promise<string | null>;

  /** Replaces the file text with `content`. */
  protected abstract writeContent(content: string): Promise<void>;

  /**
   * Sets `key` and rewrites the file. A failed flush restores the previous
   * entry. A subclass can override this to add its own bookkeeping.
   */
  async put(key: string, value: V): Promise<void> {
    return this.locked(cache =>
      mutateMapWithFlushRollback(cache, key, value, c => this.flush(c)),
    );
  }

  async get(key: string): Promise<V | undefined> {
    return this.locked(cache => cache.get(key));
  }

  async has(key: string): Promise<boolean> {
    return this.locked(cache => cache.has(key));
  }

  async delete(key: string): Promise<boolean> {
    return this.locked(cache =>
      deleteFromMapWithFlushRollback(cache, key, c => this.persistDelete(c, key)),
    );
  }

  async size(): Promise<number> {
    return this.locked(cache => cache.size);
  }

  async clear(): Promise<void> {
    return this.locked(cache => clearMapWithFlushRollback(cache, c => this.flush(c)));
  }

  /**
   * Drops the in-memory entries. The next read loads the file again, so
   * edits made by another process become visible.
   */
  async reload(): Promise<void> {
    return this.mutex.runExclusive(async () => {
      this.cache = null;
    });
  }

  /**
   * Runs `fn` under the lock with the loaded entries. Every read and write
   * goes through this method, so an operation sees committed entries only.
   */
  protected locked<T>(fn: (cache: Map<string, V>) => Promise<T> | T): Promise<T> {
    return this.mutex.runExclusive(async () => fn(await this.ensureLoaded()));
  }

  /**
   * Returns the entries, loading them from the file on first use.
   * The caller must hold the lock.
   */
  protected async ensureLoaded(): Promise<Map<string, V>> {
    if (this.cache !== null) {
      return this.cache;
    }
    this.cache = await this.loadFromDisk();
    return this.cache;
  }

  /**
   * Writes the entries to the file. The caller must hold the lock.
   *
   * @param cache - Entries to write, in file order
   */
  protected async flush(cache: Map<string, V>): Promise<void> {
    await this.writeContent(serializeJsonlMap(cache, TIER_LINE_FORMAT));
  }

  /**
   * Persists the removal of `key`, which `cache` no longer holds. The caller
   * must hold the lock. The default rewrites the whole file. A subclass can
   * append a tombstone instead.
   */
  protected async persistDelete(cache: Map<string, V>, _key: string): Promise<void> {
    await this.flush(cache);
  }

  private async loadFromDisk(): Promise<Map<string, V>> {
    const raw = await this.readContent();
    if (raw === null) {
      return new Map();
    }
    return parseJsonlMapLines<V>(raw, {
      ...TIER_LINE_FORMAT,
      warnPrefix: this.warnPrefix(),
      keyLabel: 'key',
      filePath: this.filePath,
      tombstoneField: TOMBSTONE_FIELD,
    });
  }
}
