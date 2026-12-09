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
import {
  clearMapWithFlushRollback,
  deleteFromMapWithFlushRollback,
  mutateMapWithFlushRollback,
} from '../../utils/mutateMapWithFlushRollback.js';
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
 * Reads wait for the same lock. A write changes the map before its flush lands and
 * restores the map when the flush fails, so a read that skipped the lock could see
 * a value that never reached the disk.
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
    return this.locked(cache => cache.get(name));
  }

  async has(name: string): Promise<boolean> {
    return this.locked(cache => cache.has(name));
  }

  async put(name: string, value: T): Promise<void> {
    // Locked end-to-end: load, mutate and flush must not interleave with another
    // mutation, or the later flush writes a Map that never saw the earlier change.
    return this.locked(cache => mutateMapWithFlushRollback(cache, name, value, (c) => this.flush(c)));
  }

  async delete(name: string): Promise<boolean> {
    return this.locked(cache => deleteFromMapWithFlushRollback(cache, name, (c) => this.flush(c)));
  }

  async batchPut(entries: ReadonlyArray<{ name: string; value: T }>): Promise<void> {
    if (entries.length === 0) return;
    // Locked like put/delete: an unserialised batch interleaving with a single put
    // loses whichever flush lands first, and a batch loses proportionally more.
    return this.locked(async cache => {
      // Snapshot the whole map so a flush failure restores every key
      // we touched. Matches the "atomic batch" contract.
      const priorSnapshot = new Map(cache);
      for (const entry of entries) {
        cache.set(entry.name, entry.value);
      }
      try {
        await this.flush(cache);
      } catch (err) {
        cache.clear();
        for (const [k, v] of priorSnapshot) cache.set(k, v);
        throw err;
      }
    });
  }

  async *keys(): AsyncIterable<string> {
    // The lock covers the snapshot only. The caller iterates after the lock is gone.
    yield* await this.locked(cache => [...cache.keys()]);
  }

  async entries(): Promise<Array<{ name: string; value: T }>> {
    return this.locked(cache => [...cache.entries()].map(([name, value]) => ({ name, value })));
  }

  async size(): Promise<number> {
    return this.locked(cache => cache.size);
  }

  async clear(): Promise<void> {
    return this.locked(cache => clearMapWithFlushRollback(cache, c => this.flush(c)));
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
   * Runs `fn` under the lock with the loaded entries. Reads use it too, so a read
   * never sees a change whose flush has not landed or has failed and rolled back.
   */
  private locked<R>(fn: (cache: Map<string, T>) => Promise<R> | R): Promise<R> {
    return this.mutex.runExclusive(async () => fn(await this.ensureLoaded()));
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
      this.loadPromise = this.loadFromDisk()
        .then((map) => {
          // Only publish if no reload() intervened while we were reading.
          if (this.generation === startedIn) this.cache = map;
          return map;
        })
        .finally(() => {
          this.loadPromise = null;
        });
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
