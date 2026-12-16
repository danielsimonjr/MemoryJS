/**
 * Lazy, env-gated storage infrastructure of the manager context.
 *
 * @module core/context/StorageInfraFacade
 * @internal
 */

import { TieredIndex, buildTieredIndex } from '../../search/tiered/TieredIndex.js';
import { LRUHotTier } from '../../search/tiered/LRUHotTier.js';
import { DiskWarmTier } from '../../search/tiered/DiskWarmTier.js';
import { BrotliColdTier } from '../../search/tiered/BrotliColdTier.js';
import { CompressedMap } from '../../utils/compression/CompressedMap.js';
import { ZlibCompressionAdapter } from '../../utils/compression/ICompressionAdapter.js';
import { BloomPreScreener } from '../../search/BloomPreScreener.js';
import { JsonlColumnStore } from '../columns/JsonlColumnStore.js';
import type { IColumnStore, ObservationColumn } from '../columns/IColumnStore.js';
import type { GraphStorage } from '../GraphStorage.js';
import type { CachePressureCoordinator } from '../../utils/CachePressureCoordinator.js';
import type { Entity } from '../../types/index.js';
import { readEnvStrictFlag } from '../../utils/envConfig.js';
import { sidecarPath } from '../../utils/sidecarPath.js';

const BLOOM_INVALIDATING_EVENTS = [
  'entity:created',
  'entity:updated',
  'entity:deleted',
  'entity:renamed',
  'graph:saved',
] as const;

/** Constructor dependencies of {@link StorageInfraFacade}. */
export interface StorageInfraDeps {
  storage: GraphStorage;
  cachePressure: CachePressureCoordinator;
  columnStorePath: string;
  /** The base path of the sidecar files; the storage path when unset. */
  sidecarBasePath?: string;
  /** Called once when the Bloom pre-screener is built, so the owner can attach it. */
  onBloomScreenerReady?: (screener: BloomPreScreener) => void;
}

/** Owns the env-gated optional storage structures; each member resolves once, on first read.
 * @internal
 */
export class StorageInfraFacade {
  private readonly storage: GraphStorage;
  private readonly cachePressure: CachePressureCoordinator;
  private readonly columnStorePath: string;
  private readonly sidecarBasePath?: string;
  private readonly onBloomScreenerReady?: (screener: BloomPreScreener) => void;

  // For each cache below: `undefined` = unresolved, `null` = gated off.
  private _observationColumnStore: IColumnStore<ObservationColumn> | null | undefined;
  private _tieredPostingsIndex: TieredIndex<unknown> | null | undefined;
  private _compressedEntityCache: CompressedMap<string, Entity> | null | undefined;
  private _bloomPreScreener: BloomPreScreener | null | undefined;
  private _bloomPreScreenerUnsubscribe: Array<() => void> = [];

  constructor(deps: StorageInfraDeps) {
    this.storage = deps.storage;
    this.cachePressure = deps.cachePressure;
    this.columnStorePath = deps.columnStorePath;
    this.sidecarBasePath = deps.sidecarBasePath;
    this.onBloomScreenerReady = deps.onBloomScreenerReady;
  }

  /** Provides the shadow column store for observations; `MEMORY_OBSERVATIONS_COLUMNAR=true` enables it.
   * @experimental Phase 8 — call signature stable; the underlying sidecar format may grow new
   *   fields in non-breaking ways.
   */
  get observationColumnStore(): IColumnStore<ObservationColumn> | null {
    if (this._observationColumnStore === undefined) {
      this._observationColumnStore = readEnvStrictFlag('MEMORY_OBSERVATIONS_COLUMNAR')
        ? new JsonlColumnStore<ObservationColumn>(this.columnStorePath)
        : null;
    }
    return this._observationColumnStore;
  }

  /** Provides the hot, warm and cold posting-list index; `MEMORY_TIERED_INDEX=true` enables it.
   * @internal Until `OptimizedInvertedIndex` (or another concrete index implementation) actually
   *   consumes this property, the typing `TieredIndex<unknown>` is loose and the property has no
   *   in-tree caller. Marked `@internal` per Phase 9 review #5 so external adopters don't lock
   *   themselves to a surface that may grow stricter generics once a concrete consumer lands. The
   *   `@experimental` notes still apply: tier sizing defaults and the `stats()` shape may change in
   *   non-breaking ways.
   */
  get tieredPostingsIndex(): TieredIndex<unknown> | null {
    if (this._tieredPostingsIndex === undefined) {
      if (!readEnvStrictFlag('MEMORY_TIERED_INDEX')) {
        this._tieredPostingsIndex = null;
        return null;
      }
      const filePath = this.sidecarBasePath ?? this.storage.getFilePath();
      const warmPath = sidecarPath(filePath, '-tiered-warm', '.jsonl');
      const coldPath = sidecarPath(filePath, '-tiered-cold', '.jsonl.br');
      this._tieredPostingsIndex = buildTieredIndex<unknown>({
        makeHot: (onEvict) => new LRUHotTier({ maxEntries: 10_000, onEvict, name: 'hot' }),
        makeWarm: (onEvict) => new DiskWarmTier({ filePath: warmPath, maxEntries: 100_000, onEvict, name: 'warm' }),
        makeCold: () => new BrotliColdTier({ filePath: coldPath, name: 'cold' }),
      });
    }
    return this._tieredPostingsIndex;
  }

  /** Provides the compressed entity map; `MEMORY_CACHE_COMPRESS=true` enables it.
   * @internal Until `GraphStorage.cache` is restructured to use per-entity caching, the property
   *   has no in-tree consumer. Marked `@internal` per Phase 9 precedent so external adopters don't
   *   lock themselves to a surface that may grow stricter typing once a concrete consumer lands.
   */
  get compressedEntityCache(): CompressedMap<string, Entity> | null {
    if (this._compressedEntityCache === undefined) {
      if (!readEnvStrictFlag('MEMORY_CACHE_COMPRESS')) {
        this._compressedEntityCache = null;
        return null;
      }
      const pressure = this.cachePressure.enabled ? this.cachePressure : undefined;
      const compressed = new CompressedMap<string, Entity>({
        hotThreshold: 1000,
        adapter: new ZlibCompressionAdapter(6),
        onInsert: () => pressure?.evictIfOverBudget(),
      });
      this._compressedEntityCache = compressed;
      pressure?.register({
        name: 'compressed-entities',
        currentEntries: () => compressed.currentEntries(),
        evictTo: (target) => compressed.evictTo(target),
      });
    }
    return this._compressedEntityCache;
  }

  /** Provides the Bloom-filter pre-screen for fuzzy search; `MEMORY_FUZZY_BLOOM_PRESCREEN=true` enables it.
   * @experimental
   */
  get bloomPreScreener(): BloomPreScreener | null {
    if (this._bloomPreScreener === undefined) {
      if (!readEnvStrictFlag('MEMORY_FUZZY_BLOOM_PRESCREEN')) {
        this._bloomPreScreener = null;
        return null;
      }
      const screener = new BloomPreScreener(this.storage);
      const events = this.storage.events;
      if (events) {
        const clear = (): void => screener.clear();
        for (const type of BLOOM_INVALIDATING_EVENTS) {
          this._bloomPreScreenerUnsubscribe.push(events.on(type, clear));
        }
      }
      this._bloomPreScreener = screener;
      this.onBloomScreenerReady?.(screener);
    }
    return this._bloomPreScreener;
  }

  /** Returns the cached tiered index, or `null`; never builds. */
  peekTieredPostingsIndex(): TieredIndex<unknown> | null {
    return this._tieredPostingsIndex ?? null;
  }

  /** Returns the cached Bloom pre-screener, or `null`; never builds. */
  peekBloomPreScreener(): BloomPreScreener | null {
    return this._bloomPreScreener ?? null;
  }

  /** Detaches the Bloom listeners and forgets the screener so the next read rebuilds it. Does not close storage. */
  close(): void {
    for (const unsubscribe of this._bloomPreScreenerUnsubscribe) unsubscribe();
    this._bloomPreScreenerUnsubscribe = [];
    this._bloomPreScreener = undefined;
  }
}
