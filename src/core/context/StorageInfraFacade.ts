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
  /** Called once when the Bloom pre-screener is built, so the owner can attach it. */
  onBloomScreenerReady?: (screener: BloomPreScreener) => void;
}

/** Owns the env-gated optional storage structures; each member resolves once, on first read. */
export class StorageInfraFacade {
  private readonly storage: GraphStorage;
  private readonly cachePressure: CachePressureCoordinator;
  private readonly columnStorePath: string;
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
    this.onBloomScreenerReady = deps.onBloomScreenerReady;
  }

  get observationColumnStore(): IColumnStore<ObservationColumn> | null {
    if (this._observationColumnStore === undefined) {
      this._observationColumnStore = readEnvStrictFlag('MEMORY_OBSERVATIONS_COLUMNAR')
        ? new JsonlColumnStore<ObservationColumn>(this.columnStorePath)
        : null;
    }
    return this._observationColumnStore;
  }

  get tieredPostingsIndex(): TieredIndex<unknown> | null {
    if (this._tieredPostingsIndex === undefined) {
      if (!readEnvStrictFlag('MEMORY_TIERED_INDEX')) {
        this._tieredPostingsIndex = null;
        return null;
      }
      const filePath = this.storage.getFilePath();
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
