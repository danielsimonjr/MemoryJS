/**
 * JsonlColumnStore — JSONL-sidecar-backed `IColumnStore<T>`
 *
 * Phase 8 task 65 (§4.3) — durable on-disk implementation of
 * `IColumnStore`. Persists every (name, value) pair as a single
 * line in a sidecar JSONL file. The whole sidecar is rewritten on
 * every mutation via temp-file + fsync + rename — same pattern as
 * `GraphStorage.durableWriteFile`. This trades write efficiency
 * for correctness; a future task may add per-entry append + periodic
 * compaction once profiling shows it's worth the complexity.
 *
 * Wire format (one JSON object per line):
 *
 * ```jsonl
 * {"name":"alice","value":["likes coffee","works at TechCo"]}
 * {"name":"bob","value":["plays chess"]}
 * ```
 *
 * `value` is `T` JSON-encoded — the canonical first user is
 * `ObservationColumn = string[]` but the class is generic over T.
 *
 * @module core/columns/JsonlColumnStore
 * @experimental Wire format may grow new optional sidecar fields
 *   (e.g. per-entry timestamps) in non-breaking ways. Existing
 *   sidecars stay readable. Single-writer only — concurrent
 *   processes are not supported in this first pass.
 */

import { promises as fs } from 'fs';
import { RunExclusiveMutex } from '../../utils/RunExclusiveMutex.js';
import { durableWriteFile } from '../../utils/durableWriteFile.js';
import { parseJsonlMapLines, serializeJsonlMap } from '../../utils/jsonlMapFile.js';
import type { IColumnStore } from './IColumnStore.js';

/**
 * Durable JSONL-backed column store.
 *
 * Concurrent mutations from separate PROCESSES against the same sidecar
 * path will still produce lost writes — that remains out of scope.
 *
 * In-process concurrency IS handled, via `RunExclusiveMutex`, following the same
 * pattern as `RefIndex`. It previously was not, and the class documented
 * the opposite: "in-process callers are fine because every mutation is
 * awaited end-to-end". That was false for this codebase's own primary
 * caller. `ObservationManager` mirrors writes from SYNCHRONOUS event
 * listeners that fire `void shadowWriteColumn(...)`, so several
 * read-modify-write cycles overlap. Because `flush` rewrites the WHOLE
 * sidecar from an in-memory Map, two overlapping `put`s each loaded their
 * own Map and the later flush erased the earlier entity outright.
 * Measured: creating three entities in one bulk save left exactly one in
 * the sidecar, silently.
 *
 * Reads do not take the lock, and a flush does not hold them up. A write flushes a
 * copy of the entries and publishes the copy only after the flush lands, so a read
 * sees committed entries only. A value whose flush fails is never visible.
 *
 * @example
 * ```typescript
 * const store = new JsonlColumnStore<ObservationColumn>('./memory.observations.jsonl');
 * await store.put('alice', ['likes coffee']);
 * const obs = await store.get('alice'); // ['likes coffee']
 * ```
 */
export class JsonlColumnStore<T> implements IColumnStore<T> {
  private cache: Map<string, T> | null = null;

  /**
   * Serialises read-modify-write cycles. `flush` rewrites the entire sidecar from
   * the in-memory Map, so two overlapping mutations lose data even when they touch
   * different keys. Same reason `RefIndex` holds one.
   */
  private readonly mutex = new RunExclusiveMutex();

  /**
   * The IN-FLIGHT load, not just the finished one. Without this, two concurrent
   * callers both see `cache === null`, both call `loadFromDisk`, and each gets its
   * OWN Map — after which their flushes overwrite each other wholesale.
   */
  private loadPromise: Promise<Map<string, T>> | null = null;

  /**
   * Bumped by `reload()`. An in-flight load carries the generation it started in and
   * only publishes its Map if that generation is still current — otherwise a load
   * already running when `reload()` is called would resolve afterwards and reinstate
   * exactly the stale snapshot the caller asked to discard.
   */
  private generation = 0;

  constructor(private readonly sidecarPath: string) {}

  async get(name: string): Promise<T | undefined> {
    const cache = await this.ensureLoaded();
    return cache.get(name);
  }

  async has(name: string): Promise<boolean> {
    const cache = await this.ensureLoaded();
    return cache.has(name);
  }

  async put(name: string, value: T): Promise<void> {
    await this.commit(current => new Map(current).set(name, value));
  }

  async delete(name: string): Promise<boolean> {
    return this.commit(current => {
      if (!current.has(name)) return null;
      const next = new Map(current);
      next.delete(name);
      return next;
    });
  }

  async batchPut(entries: ReadonlyArray<{ name: string; value: T }>): Promise<void> {
    if (entries.length === 0) return;
    // One copy and one flush for the whole batch, so a failed flush leaves every key as it was.
    await this.commit(current => {
      const next = new Map(current);
      for (const entry of entries) next.set(entry.name, entry.value);
      return next;
    });
  }

  async *keys(): AsyncIterable<string> {
    const cache = await this.ensureLoaded();
    for (const key of cache.keys()) {
      yield key;
    }
  }

  async entries(): Promise<Array<{ name: string; value: T }>> {
    const cache = await this.ensureLoaded();
    return [...cache.entries()].map(([name, value]) => ({ name, value }));
  }

  async size(): Promise<number> {
    const cache = await this.ensureLoaded();
    return cache.size;
  }

  async clear(): Promise<void> {
    await this.commit(current => (current.size === 0 ? null : new Map()));
  }

  /**
   * Drop the in-memory cache so the next read pulls from disk. Used
   * by callers that know an external process (the migration tool, a
   * hand-edit) modified the sidecar while we held a stale snapshot.
   * Cheap — the next `ensureLoaded` re-parses the sidecar lazily.
   *
   * Phase 8 review fix (#4).
   */
  async reload(): Promise<void> {
    // Bump first: any load already in flight will see a changed generation and
    // decline to publish its now-stale snapshot.
    this.generation++;
    this.cache = null;
    this.loadPromise = null;
  }

  /**
   * Runs one write under the lock. `change` receives the committed entries and returns
   * the entries to store, built as a copy, or null for no change. The copy is flushed
   * and becomes the committed entries only after the flush lands. A failed flush leaves
   * the committed entries as they were. The committed map is never changed in place, so
   * a read without the lock sees committed entries only and a flush does not hold it up.
   *
   * @returns false when `change` returned null, else true
   */
  private async commit(
    change: (current: Map<string, T>) => Map<string, T> | null,
  ): Promise<boolean> {
    // Locked end-to-end: load, copy and flush must not interleave with another
    // mutation, or the later flush writes a Map that never saw the earlier change.
    return this.mutex.runExclusive(async () => {
      const startedIn = this.generation;
      const next = change(await this.ensureLoaded());
      if (next === null) return false;
      await this.flush(next);
      if (this.generation === startedIn) {
        this.cache = next;
      } else {
        // A reload() ran during the flush. A load that started before the flush landed can
        // hold the file without this write, and a read may already have published it. Drop
        // the cache and bump the generation again, so no such load publishes later and the
        // next read loads the file that the flush wrote. The dropped load does not clear a newer
        // `loadPromise` when it settles: `ensureLoaded` compares identity first.
        this.generation++;
        this.cache = null;
        this.loadPromise = null;
      }
      return true;
    });
  }

  private async ensureLoaded(): Promise<Map<string, T>> {
    if (this.cache !== null) {
      return this.cache;
    }
    // Memoise the in-flight promise, not just the resolved value. The `await` below
    // is a suspension point: without this, two concurrent callers both observe
    // `cache === null` and each ends up with a DIFFERENT Map, after which their
    // whole-file flushes silently erase one another.
    if (this.loadPromise === null) {
      const startedIn = this.generation;
      // A load acts on the shared state only while it is still the current load. A `reload()` or a
      // commit that met a `reload()` starts a new generation and drops this promise, and a newer
      // load may then own `loadPromise`. Without the identity check, the older load would clear
      // the newer promise (so a third load starts and overlaps it) or publish a map that was read
      // before a committed write.
      const load: Promise<Map<string, T>> = this.loadFromDisk()
        .then((map) => {
          if (this.generation === startedIn && this.loadPromise === load) this.cache = map;
          return map;
        })
        .finally(() => {
          if (this.loadPromise === load) this.loadPromise = null;
        });
      this.loadPromise = load;
    }
    return this.loadPromise;
  }

  private async loadFromDisk(): Promise<Map<string, T>> {
    let raw: string;
    try {
      raw = await fs.readFile(this.sidecarPath, 'utf-8');
    } catch (error) {
      if (error instanceof Error && 'code' in error && (error as NodeJS.ErrnoException).code === 'ENOENT') {
        return new Map<string, T>();
      }
      throw error;
    }
    return parseJsonlMapLines<T>(raw, {
      keyField: 'name',
      valueField: 'value',
      warnPrefix: 'JsonlColumnStore',
      keyLabel: 'name',
      filePath: this.sidecarPath,
    });
  }

  private async flush(cache: Map<string, T>): Promise<void> {
    const content = serializeJsonlMap(cache, { keyField: 'name', valueField: 'value' });
    await durableWriteFile(this.sidecarPath, content);
  }
}
