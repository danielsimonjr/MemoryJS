/**
 * Lazy search-layer managers of the manager context.
 *
 * @module core/context/SearchFacade
 * @internal
 */

import { SearchManager } from '../../search/SearchManager.js';
import { RankedSearch } from '../../search/RankedSearch.js';
import { GraphRankPrior } from '../../search/GraphRankPrior.js';
import { HybridSearchManager } from '../../search/HybridSearchManager.js';
import { LLMQueryPlanner, type LLMQueryPlannerConfig } from '../../search/LLMQueryPlanner.js';
import { LLMSearchExecutor } from '../../search/LLMSearchExecutor.js';
import { TemporalSearch } from '../../search/TemporalSearch.js';
import { SemanticSearch } from '../../search/SemanticSearch.js';
import { createEmbeddingService } from '../../search/EmbeddingService.js';
import { EmbeddingCache } from '../../search/EmbeddingCache.js';
import { createVectorStore, isEmbeddingStorage } from '../../search/VectorStore.js';
import { MaterializedViewsManager } from '../../search/MaterializedViews.js';
import type { BloomPreScreener } from '../../search/BloomPreScreener.js';
import { AutoLinker } from '../../features/AutoLinker.js';
import { FactExtractor } from '../../features/FactExtractor.js';
import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { RelationManager } from '../RelationManager.js';
import type { ObservationManager } from '../ObservationManager.js';
import type { GraphTraversal } from '../GraphTraversal.js';
import type { CachePressureCoordinator } from '../../utils/CachePressureCoordinator.js';
import type { Entity } from '../../types/index.js';
import { readEnvNumber, readEnvStrictFlag } from '../../utils/envConfig.js';
import { getEmbeddingConfig } from '../../utils/constants.js';
import { PROBABILITY } from './envBounds.js';

const activePressure = (cache: CachePressureCoordinator): CachePressureCoordinator | undefined =>
  cache.enabled ? cache : undefined;

/** Constructor dependencies of {@link SearchFacade}. */
export interface SearchFacadeDeps {
  storage: GraphStorage;
  cachePressure: CachePressureCoordinator;
  savedSearchesFilePath: string;
  getEntityManager: () => EntityManager;
  getRelationManager: () => RelationManager;
  getObservationManager: () => ObservationManager;
  getGraphTraversal: () => GraphTraversal;
  getBloomPreScreener: () => BloomPreScreener | null;
}

/** Owns the search stack; each member resolves once, on first read, and env flags are read at that moment.
 * @internal
 */
export class SearchFacade {
  private readonly deps: SearchFacadeDeps;

  private _searchManager?: SearchManager;
  private _rankedSearch?: RankedSearch;
  private _graphRankPrior?: GraphRankPrior;
  private _hybridSearchManager?: HybridSearchManager;
  private _materializedViews?: MaterializedViewsManager;
  // `undefined` = unresolved, `null` = no embedding provider.
  private _semanticSearch?: SemanticSearch | null;
  private _autoLinker?: AutoLinker;
  private _factExtractor?: FactExtractor;
  private _llmQueryPlanner?: LLMQueryPlanner;
  private _llmSearchExecutor?: LLMSearchExecutor;
  private _temporalSearch?: TemporalSearch;

  constructor(deps: SearchFacadeDeps) {
    this.deps = deps;
  }

  get searchManager(): SearchManager {
    if (!this._searchManager) {
      // Stored before the Bloom read: building the screener calls back into peekSearchManager().
      this._searchManager = new SearchManager(
        this.deps.storage,
        this.deps.savedSearchesFilePath,
        activePressure(this.deps.cachePressure),
      );
      if (readEnvStrictFlag('MEMORY_FUZZY_BLOOM_PRESCREEN')) {
        const screener = this.deps.getBloomPreScreener();
        if (screener) this._searchManager.fuzzySearcher.setBloomPreScreener(screener);
      }
    }
    return this._searchManager;
  }

  get temporalSearch(): TemporalSearch {
    return (this._temporalSearch ??= new TemporalSearch(this.deps.storage));
  }

  get rankedSearch(): RankedSearch {
    if (!this._rankedSearch) {
      this._rankedSearch = new RankedSearch(
        this.deps.storage,
        undefined,
        activePressure(this.deps.cachePressure),
        'context-ranked-tokens',
      );
      const graphBoost = readEnvNumber('MEMORY_RANKED_GRAPH_BOOST', 0, { min: 0 });
      if (graphBoost > 0) this._rankedSearch.setGraphPrior(this.graphRankPrior, graphBoost);
    }
    return this._rankedSearch;
  }

  /** Provides the cached graph-connectivity ranking signal.
   * @experimental
   */
  get graphRankPrior(): GraphRankPrior {
    return (this._graphRankPrior ??= new GraphRankPrior(this.deps.getGraphTraversal(), {
      events: this.deps.storage.events,
    }));
  }

  get hybridSearchManager(): HybridSearchManager {
    if (!this._hybridSearchManager) {
      const graphWeight = readEnvNumber('MEMORY_HYBRID_GRAPH_WEIGHT', 0, PROBABILITY);
      this._hybridSearchManager =
        graphWeight > 0
          ? new HybridSearchManager(this.semanticSearch, this.rankedSearch, this.graphRankPrior, { graphWeight })
          : new HybridSearchManager(this.semanticSearch, this.rankedSearch);
    }
    return this._hybridSearchManager;
  }

  get materializedViews(): MaterializedViewsManager {
    return (this._materializedViews ??= new MaterializedViewsManager(this.deps.storage, this.deps.storage.events));
  }

  get semanticSearch(): SemanticSearch | null {
    if (this._semanticSearch === undefined) {
      const service = createEmbeddingService(getEmbeddingConfig());
      if (!service) {
        this._semanticSearch = null;
        return null;
      }
      const { storage } = this.deps;
      const vectorStore = isEmbeddingStorage(storage)
        ? createVectorStore('sqlite', storage, service.model)
        : createVectorStore('jsonl');
      const pressure = activePressure(this.deps.cachePressure);
      const embeddingCache = pressure ? new EmbeddingCache({ dimensions: service.dimensions }) : undefined;
      if (embeddingCache) pressure?.register(embeddingCache);
      this._semanticSearch = new SemanticSearch(service, vectorStore, {
        embeddingCache,
        onCacheInsert: () => pressure?.evictIfOverBudget(),
      });
    }
    return this._semanticSearch;
  }

  get autoLinker(): AutoLinker {
    if (!this._autoLinker) {
      this._autoLinker = new AutoLinker(this.deps.storage, this.deps.getRelationManager());
      this.deps.getObservationManager().setAutoLinker(this._autoLinker);
    }
    return this._autoLinker;
  }

  get factExtractor(): FactExtractor {
    return (this._factExtractor ??= new FactExtractor(this.deps.getEntityManager(), this.deps.getRelationManager()));
  }

  /** Builds a planner when none exists or `config` is truthy; a rebuild drops the cached executor. */
  llmQueryPlanner(config?: LLMQueryPlannerConfig): LLMQueryPlanner {
    if (!this._llmQueryPlanner || config) {
      this._llmQueryPlanner = new LLMQueryPlanner(config);
      this._llmSearchExecutor = undefined;
    }
    return this._llmQueryPlanner;
  }

  async queryNaturalLanguage(text: string): Promise<Entity[]> {
    const planner = this._llmQueryPlanner ?? this.llmQueryPlanner();
    this._llmSearchExecutor ??= new LLMSearchExecutor(this.searchManager);
    const structured = await planner.planQuery(text);
    return this._llmSearchExecutor.execute(structured);
  }

  /** Returns the cached search manager; never builds. */
  peekSearchManager(): SearchManager | undefined {
    return this._searchManager;
  }

  /** Returns the cached ranked search; never builds. */
  peekRankedSearch(): RankedSearch | undefined {
    return this._rankedSearch;
  }

  /** Returns the cached semantic search: `undefined` unresolved, `null` no provider; never builds. */
  peekSemanticSearch(): SemanticSearch | null | undefined {
    return this._semanticSearch;
  }

  /** Detaches the Bloom pre-screener from the cached search manager, if any. */
  close(): void {
    this._searchManager?.fuzzySearcher.setBloomPreScreener(null);
  }
}
