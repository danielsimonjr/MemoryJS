/**
 * Central context that owns every manager and delegates the search, agent and governance groups to the facades.
 *
 * @module core/ManagerContext
 */

import { governStorage } from './governedStorage.js';
import { StreamingExporter } from '../features/StreamingExporter.js';
import { logger } from '../utils/logger.js';
import { IndexHealthMonitor } from '../utils/IndexHealthMonitor.js';
import { buildDiagnosticsReport, type DiagnosticsOptions } from '../utils/Diagnostics.js';
import { BatchTransaction } from './TransactionManager.js';
import { ContradictionDetector } from '../features/ContradictionDetector.js';
import { validateFilePath } from '../utils/index.js';
import { sidecarPath } from '../utils/sidecarPath.js';
import type { BatchOptions } from '../types/index.js';
import { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { ObservationStore } from './ObservationStore.js';
import { GraphStorage } from './GraphStorage.js';
import { createStorage, createStorageFromPath } from './StorageFactory.js';
// Registers SQLiteStorage with the storage factory so MEMORY_STORAGE_TYPE=sqlite works.
import './sqlite-register.js';
import { EntityManager } from './EntityManager.js';
import { RelationManager } from './RelationManager.js';
import { ObservationManager } from './ObservationManager.js';
import { StorageInfraFacade } from './context/StorageInfraFacade.js';
import { SearchFacade } from './context/SearchFacade.js';
import { AgentMemoryFacade } from './context/AgentMemoryFacade.js';
import { AgentCognitionFacade, type ProceduralGraphConfig } from './context/AgentCognitionFacade.js';
import { AgentBookkeepingFacade } from './context/AgentBookkeepingFacade.js';
import { KnowledgeGovernanceFacade } from './context/KnowledgeGovernanceFacade.js';
import { LearningFacade, type LearningLoopDeps } from './context/LearningFacade.js';
import { BootstrapFacade, type BootstrapperOptions } from './context/BootstrapFacade.js';
import { readEnvNumber, type EnvNumberBounds } from '../utils/envConfig.js';
import { HierarchyManager } from './HierarchyManager.js';
import { GraphTraversal } from './GraphTraversal.js';
import type { LLMQueryPlannerConfig } from '../search/LLMQueryPlanner.js';
import { IOManager } from '../features/IOManager.js';
import { TagManager } from '../features/TagManager.js';
import { AnalyticsManager } from '../features/AnalyticsManager.js';
import { CompressionManager } from '../features/CompressionManager.js';
import { ArchiveManager } from '../features/ArchiveManager.js';
import type { AgentMemoryConfig } from '../agent/AgentMemoryConfig.js';
import type { DreamEngineConfig } from '../agent/DreamEngine.js';
import { RefIndex } from './RefIndex.js';
import type { PredicateEvaluator } from '../agent/ProspectiveMemoryManager.js';
import type { ReconstructiveMemoryConfig } from '../agent/reconstruction/index.js';

export type { ProceduralGraphConfig };

/** Options for constructing a {@link ManagerContext}. */
export interface ManagerContextOptions {
  storagePath: string;
  /** Default type when `MEMORY_STORAGE_TYPE` is unset; the env var wins when set. */
  storageType?: 'jsonl' | 'sqlite';
  defaultProjectId?: string;
  /** Evaluator for conditional prospective-memory triggers. */
  prospectivePredicateEvaluator?: PredicateEvaluator;
  /** Needs an embedding provider; without one a warning is logged and nothing is wired. */
  enableContradictionDetection?: boolean;
  /** Default 0.85. */
  contradictionThreshold?: number;
  /** Confinement root of `skillPublisher`; default `process.cwd()`. */
  skillPublishRoot?: string;
}

/** Holds every manager instance; each is built on first read, apart from the storage, the cache-pressure coordinator, the facades and the observation manager that the constructor builds. */
export class ManagerContext {
  readonly storage: GraphStorage;
  /** The governed write gate over `storage`, for the managers whose direct storage writes obey the policy. */
  private readonly governedStorage: GraphStorage;
  readonly defaultProjectId?: string;
  private readonly savedSearchesFilePath: string;
  private readonly tagAliasesFilePath: string;
  private readonly refIndexFilePath: string;
  private readonly infra: StorageInfraFacade;
  private readonly searchFacade: SearchFacade;
  private readonly memoryFacade: AgentMemoryFacade;
  private readonly cognitionFacade: AgentCognitionFacade;
  private readonly bookkeepingFacade: AgentBookkeepingFacade;
  private readonly knowledgeFacade: KnowledgeGovernanceFacade;
  private readonly learningFacade: LearningFacade;
  private readonly bootstrapFacade: BootstrapFacade;

  private _entityManager?: EntityManager;
  private _relationManager?: RelationManager;
  private _observationManager?: ObservationManager;
  private _hierarchyManager?: HierarchyManager;
  private _graphTraversal?: GraphTraversal;
  private _ioManager?: IOManager;
  private _tagManager?: TagManager;
  private _analyticsManager?: AnalyticsManager;
  private _compressionManager?: CompressionManager;
  private _archiveManager?: ArchiveManager;
  private _refIndex?: RefIndex;
  private _observationStore?: ObservationStore;

  /** Shared cache budget; a no-op unless `MEMORY_CACHE_BUDGET_ENTRIES` is set. */
  readonly cachePressure = new CachePressureCoordinator();

  constructor(pathOrOptions: string | ManagerContextOptions) {
    const opts: ManagerContextOptions =
      typeof pathOrOptions === 'string' ? { storagePath: pathOrOptions } : pathOrOptions;
    this.defaultProjectId = opts.defaultProjectId;

    // confineToBase is false: the path is application-controlled; the ".." check still runs.
    const validatedPath = validateFilePath(opts.storagePath, undefined, false);
    this.savedSearchesFilePath = sidecarPath(validatedPath, '-saved-searches');
    this.tagAliasesFilePath = sidecarPath(validatedPath, '-tag-aliases');
    this.refIndexFilePath = sidecarPath(validatedPath, '-ref-index');
    this.storage = (opts.storageType
      ? createStorage({ type: opts.storageType, path: validatedPath })
      : createStorageFromPath(validatedPath)) as GraphStorage;

    // The agent facades get the governed write gate; it reads the context hooks on every write.
    const governed = this.governedStorage = governStorage(this.storage, () => this.knowledgeFacade.getGovernanceHooks()) as GraphStorage;

    // The facades build nothing here; every thunk reads the public getter so spies on it see the call.
    this.infra = new StorageInfraFacade({
      storage: this.storage,
      cachePressure: this.cachePressure,
      columnStorePath: sidecarPath(validatedPath, '-observations'),
      onBloomScreenerReady: (screener) => {
        this.searchFacade.peekSearchManager()?.fuzzySearcher.setBloomPreScreener(screener);
      },
    });
    this.searchFacade = new SearchFacade({
      storage: this.storage,
      cachePressure: this.cachePressure,
      savedSearchesFilePath: this.savedSearchesFilePath,
      getEntityManager: () => this.entityManager,
      getRelationManager: () => this.relationManager,
      getObservationManager: () => this.observationManager,
      getGraphTraversal: () => this.graphTraversal,
      getBloomPreScreener: () => this.bloomPreScreener,
    });
    this.knowledgeFacade = new KnowledgeGovernanceFacade({
      storage: this.storage,
      getEntityManager: () => this.entityManager,
      getFailureManager: () => this.failureManager,
      peekSemanticSearch: () => this.searchFacade.peekSemanticSearch(),
      ...(opts.skillPublishRoot !== undefined ? { skillPublishRoot: opts.skillPublishRoot } : {}),
    });
    this.bookkeepingFacade = new AgentBookkeepingFacade({
      storage: governed,
      getEntityManager: () => this.entityManager,
      getObservationManager: () => this.observationManager,
      getSemanticSearch: () => this.semanticSearch,
    });
    this.cognitionFacade = new AgentCognitionFacade({
      storage: governed,
      getEntityManager: () => this.entityManager,
      getRelationManager: () => this.relationManager,
      getGraphTraversal: () => this.graphTraversal,
      getRankedSearch: () => this.rankedSearch,
      getSemanticSearch: () => this.semanticSearch,
      getMemoryValidator: () => this.memoryValidator,
      prospectivePredicateEvaluator: opts.prospectivePredicateEvaluator,
    });
    this.learningFacade = new LearningFacade({
      storage: this.storage,
      getEntityManager: () => this.entityManager,
      getRelationManager: () => this.relationManager,
      getKnowledgeRepository: () => this.knowledgeRepository,
      getSkillManager: () => this.skillManager,
      getSkillPublisher: () => this.skillPublisher,
      getFailureManager: () => this.failureManager,
      getReflectionManager: () => this.reflectionManager,
    });
    this.bootstrapFacade = new BootstrapFacade({
      storage: this.storage,
      getEntityManager: () => this.entityManager,
      getRelationManager: () => this.relationManager,
      getSkillManager: () => this.skillManager,
      getKnowledgeRepository: () => this.knowledgeRepository,
      learningLoop: (d) => this.learningLoop(d),
    });
    this.memoryFacade = new AgentMemoryFacade({
      storage: governed,
      getEntityManager: () => this.entityManager,
      getSearchManager: () => this.searchManager,
      getGraphTraversal: () => this.graphTraversal,
      getSemanticSearch: () => this.semanticSearch,
      getHybridSearchManager: () => this.hybridSearchManager,
      getCompressionManager: () => this.compressionManager,
      getExclusionManager: () => this.exclusionManager,
      getRefIndex: () => this.refIndex,
    });

    if (opts.enableContradictionDetection) {
      this.initContradictionDetection(opts.contradictionThreshold);
    }

    // Builds the observation manager now (reads the governance and column-store flags);
    // the validator itself is built only when the manager first calls the thunk.
    this.observationManager.setMemoryValidator(() => this.memoryValidator);
  }

  /** Wires the contradiction detector to the observation manager when an embedding provider is available.
   * @internal
   */
  private initContradictionDetection(threshold?: number): void {
    try {
      const semantic = this.semanticSearch;
      if (!semantic) {
        logger.warn(
          '[ManagerContext] Contradiction detection requested but no embedding provider is configured. ' +
            'Set MEMORY_EMBEDDING_PROVIDER to enable it.',
        );
        return;
      }
      const detector = new ContradictionDetector(semantic, threshold ?? 0.85);
      this.observationManager.setContradictionDetector(detector, this.entityManager);
    } catch (err) {
      logger.warn(
        '[ManagerContext] Could not initialise contradiction detection:',
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  // entityManager and observationManager store their instance before wiring, so a re-entrant read sees it half-wired.

  get entityManager(): EntityManager {
    if (!this._entityManager) {
      this._entityManager = new EntityManager(this.storage, { defaultProjectId: this.defaultProjectId });
      this._entityManager.setRefIndex(this.refIndex);
      this._entityManager.setGovernanceHooks(this.knowledgeFacade.getGovernanceHooks());
    }
    return this._entityManager;
  }

  get relationManager(): RelationManager {
    return (this._relationManager ??= new RelationManager(this.storage, this.knowledgeFacade.getGovernanceHooks()));
  }

  get observationManager(): ObservationManager {
    if (!this._observationManager) {
      this._observationManager = new ObservationManager(this.storage, this.knowledgeFacade.getGovernanceHooks());
      this._observationManager.setColumnStore(this.observationColumnStore);
    }
    return this._observationManager;
  }

  get hierarchyManager(): HierarchyManager {
    return (this._hierarchyManager ??= new HierarchyManager(this.governedStorage));
  }

  get graphTraversal(): GraphTraversal {
    return (this._graphTraversal ??= new GraphTraversal(this.storage));
  }

  get ioManager(): IOManager {
    return (this._ioManager ??= new IOManager(this.storage, {
      entityManager: this.entityManager,
      relationManager: this.relationManager,
      governanceHooks: this.knowledgeFacade.getGovernanceHooks(),
    }));
  }

  get tagManager(): TagManager {
    return (this._tagManager ??= new TagManager(this.tagAliasesFilePath));
  }

  get analyticsManager(): AnalyticsManager {
    return (this._analyticsManager ??= new AnalyticsManager(this.storage));
  }

  get compressionManager(): CompressionManager {
    return (this._compressionManager ??= new CompressionManager(this.storage, this.knowledgeFacade.getGovernanceHooks()));
  }

  get archiveManager(): ArchiveManager {
    return (this._archiveManager ??= new ArchiveManager(this.storage, this.knowledgeFacade.getGovernanceHooks()));
  }

  get refIndex(): RefIndex {
    return (this._refIndex ??= new RefIndex(this.refIndexFilePath));
  }

  get observationStore(): ObservationStore {
    return (this._observationStore ??= new ObservationStore());
  }

  /** Returns a new exporter on every call: it is bound to one output file. */
  streamingExporter(filePath: string) {
    return new StreamingExporter(filePath);
  }

  // ==================== Pass-through getters (StorageInfraFacade) ====================

  get observationColumnStore() { return this.infra.observationColumnStore; }
  get tieredPostingsIndex() { return this.infra.tieredPostingsIndex; }
  get compressedEntityCache() { return this.infra.compressedEntityCache; }
  get bloomPreScreener() { return this.infra.bloomPreScreener; }

  // ==================== Pass-through getters (SearchFacade) ====================

  get searchManager() { return this.searchFacade.searchManager; }
  get temporalSearch() { return this.searchFacade.temporalSearch; }
  get rankedSearch() { return this.searchFacade.rankedSearch; }
  get graphRankPrior() { return this.searchFacade.graphRankPrior; }
  get hybridSearchManager() { return this.searchFacade.hybridSearchManager; }
  get materializedViews() { return this.searchFacade.materializedViews; }
  get semanticSearch() { return this.searchFacade.semanticSearch; }
  get autoLinker() { return this.searchFacade.autoLinker; }
  get factExtractor() { return this.searchFacade.factExtractor; }
  llmQueryPlanner(config?: LLMQueryPlannerConfig) { return this.searchFacade.llmQueryPlanner(config); }
  queryNaturalLanguage(text: string) { return this.searchFacade.queryNaturalLanguage(text); }

  // ==================== Pass-through getters (AgentMemoryFacade) ====================

  agentMemory(config?: AgentMemoryConfig) { return this.memoryFacade.agentMemory(config); }
  get memoryEngine() { return this.memoryFacade.memoryEngine; }
  get memoryBackend() { return this.memoryFacade.memoryBackend; }
  get trajectoryCompressor() { return this.memoryFacade.trajectoryCompressor; }
  get experienceExtractor() { return this.memoryFacade.experienceExtractor; }
  get patternDetector() { return this.memoryFacade.patternDetector; }
  get artifactManager() { return this.memoryFacade.artifactManager; }
  get accessTracker() { return this.memoryFacade.accessTracker; }
  get decayEngine() { return this.memoryFacade.decayEngine; }
  get decayScheduler() { return this.memoryFacade.decayScheduler; }
  get consolidationScheduler() { return this.memoryFacade.consolidationScheduler; }
  dreamEngine(config: DreamEngineConfig = {}) { return this.memoryFacade.dreamEngine(config); }
  get salienceEngine() { return this.memoryFacade.salienceEngine; }
  get contextWindowManager() { return this.memoryFacade.contextWindowManager; }
  get memoryFormatter() { return this.memoryFacade.memoryFormatter; }
  get observerPipeline() { return this.memoryFacade.observerPipeline; }

  // ==================== Pass-through getters (AgentCognitionFacade) ====================

  get procedureManager() { return this.cognitionFacade.procedureManager; }
  createProceduralGraph(config: ProceduralGraphConfig) { return this.cognitionFacade.createProceduralGraph(config); }
  get eventManager() { return this.cognitionFacade.eventManager; }
  get prospectiveMemory() { return this.cognitionFacade.prospectiveMemory; }
  get failureManager() { return this.cognitionFacade.failureManager; }
  get plan() { return this.cognitionFacade.plan; }
  get reflectionManager() { return this.cognitionFacade.reflectionManager; }
  get causalReasoner() { return this.cognitionFacade.causalReasoner; }
  get worldModelManager() { return this.cognitionFacade.worldModelManager; }
  get activeRetrieval() { return this.cognitionFacade.activeRetrieval; }
  reconstructiveMemory(config?: ReconstructiveMemoryConfig) { return this.cognitionFacade.reconstructiveMemory(config); }

  // ==================== Pass-through getters (AgentBookkeepingFacade) ====================

  get memoryValidator() { return this.bookkeepingFacade.memoryValidator; }
  get freshnessManager() { return this.bookkeepingFacade.freshnessManager; }
  get heuristicManager() { return this.bookkeepingFacade.heuristicManager; }
  get observationDedupManager() { return this.bookkeepingFacade.observationDedupManager; }
  get exclusionManager() { return this.bookkeepingFacade.exclusionManager; }
  get decisionManager() { return this.bookkeepingFacade.decisionManager; }
  get projectContextManager() { return this.bookkeepingFacade.projectContextManager; }
  get spellChecker() { return this.bookkeepingFacade.spellChecker; }
  get toolAffordanceManager() { return this.bookkeepingFacade.toolAffordanceManager; }
  get toolCallObserver() { return this.bookkeepingFacade.toolCallObserver; }
  get semanticForget() { return this.bookkeepingFacade.semanticForget; }

  // ==================== Pass-through getters (KnowledgeGovernanceFacade) ====================

  get governanceManager() { return this.knowledgeFacade.governanceManager; }
  /** Read from `governanceManager` on every access. */
  get auditLog() { return this.governanceManager.auditLog; }
  get transitionLedger() { return this.knowledgeFacade.transitionLedger; }
  get skillManager() { return this.knowledgeFacade.skillManager; }
  get instructionSets() { return this.knowledgeFacade.instructionSets; }
  get knowledgeRepository() { return this.knowledgeFacade.knowledgeRepository; }
  get skillPublisher() { return this.knowledgeFacade.skillPublisher; }
  get roleAssignmentStore() { return this.knowledgeFacade.roleAssignmentStore; }
  get rbacMiddleware() { return this.knowledgeFacade.rbacMiddleware; }

  // ==================== Factories ====================

  /** Builds new leaf and recursive learners on every call; nothing is built before the first call. */
  learningLoop(deps: LearningLoopDeps) { return this.learningFacade.learningLoop(deps); }

  /** Builds a new bootstrapper over this context's managers on every call. */
  bootstrapper(deps: BootstrapperOptions = {}) { return this.bootstrapFacade.bootstrapper(deps); }

  // ==================== Reports ====================

  /** Reports index health from cached instances only; never builds `RankedSearch` or `SemanticSearch`. */
  indexHealth() {
    return new IndexHealthMonitor({
      rankedSearch: this.searchFacade.peekRankedSearch(),
      embeddingHealth: () => this.embeddingHealthSnapshot(),
    }).report();
  }

  private embeddingHealthSnapshot() {
    const semantic = this.searchFacade.peekSemanticSearch();
    if (semantic === undefined) {
      return {
        name: 'embedding',
        initialized: false,
        documentCount: -1,
        warnings: ['embedding subsystem not initialised'],
      };
    }
    return {
      name: 'embedding',
      initialized: semantic !== null,
      documentCount: -1,
      warnings: semantic === null ? ['no embedding provider configured'] : [],
    };
  }

  /** Runs `fn` over a batch builder, then executes it; if `fn` throws, the queued work is cleared and the error rethrown. */
  async batch(fn: (b: BatchTransaction) => void | Promise<void>, options: BatchOptions = {}) {
    const builder = new BatchTransaction(this.storage).setGovernanceHooks(this.knowledgeFacade.getGovernanceHooks()).setDefaultProjectId(this.defaultProjectId);
    try {
      await fn(builder);
    } catch (err) {
      builder.clear();
      throw err;
    }
    return builder.execute(options);
  }

  /** Reports diagnostics from cached state only; it builds no lazy subsystem. */
  diagnostics(options: DiagnosticsOptions = {}) {
    return buildDiagnosticsReport(
      () => this.indexHealth(),
      () => {
        const cached = this.storage.cachedGraph;
        if (!cached) return { total: -1, byType: {} };
        const byType: Record<string, number> = {};
        for (const e of cached.entities) {
          byType[e.entityType] = (byType[e.entityType] ?? 0) + 1;
        }
        return { total: cached.entities.length, byType };
      },
      () => {
        const tiered = this.infra.peekTieredPostingsIndex();
        if (!tiered) return undefined;
        const stats = tiered.stats();
        const total = stats.hits + stats.misses;
        return { ...stats, hitRate: total === 0 ? 0 : stats.hits / total };
      },
      () => {
        if (options.observationDedup !== true) return undefined;
        const cached = this.storage.cachedGraph;
        if (!cached) return undefined;
        // A throwaway store: diagnostics never populate `ctx.observationStore`.
        const store = new ObservationStore();
        for (const e of cached.entities) {
          store.internAll(e.observations);
        }
        return store.stats();
      },
    );
  }

  /**
   * Wait until every governance audit append and every transition ledger append that a write started has settled.
   * Call it before `close()` when the audit file, the ledger file or their folder goes away next; `close()` itself
   * does not wait.
   *
   * @returns A promise that never rejects.
   */
  async flushAudits(): Promise<void> {
    await this.knowledgeFacade.flushAudits();
  }

  /**
   * Stops the context and waits for the background writes that it started. The SQLite storage holds file handles,
   * so it closes before `close()` returns, and a caller that does not await the result still has the handles
   * released. The JSONL storage holds no handle and closes last, because the writes that the context started
   * still use it.
   *
   * The returned promise settles after: the fire-and-forget writes of the agent memory managers
   * (`registerAgent`, `recordAccess`, the dream cycle that ends a session), the writes that hold or queue for the
   * JSONL storage lock, the disposal of owned procedural graphs, governance audit appends, observation
   * column-store mirror writes and transition ledger appends. Then the ledger stops listening and refuses an
   * append. From then on the JSONL storage refuses a write with an error, and no write of the context creates a
   * file or a folder. A write that starts before the promise settles is accepted, and is waited for when it is
   * one of the writes above. Idempotent; stops no timers.
   *
   * @returns A promise that never rejects. A failed sidecar write goes to the logger.
   */
  close(): Promise<void> {
    const disposed = this.cognitionFacade.close();
    const hadBloomScreener = this.infra.peekBloomPreScreener() !== null;
    this.infra.close();
    if (hadBloomScreener) this.searchFacade.close();
    const storage = this.storage as unknown as { close?: () => void };
    if (this.holdsFileHandles() && typeof storage?.close === 'function') storage.close();
    return this.settleWrites(disposed);
  }

  /** True for a storage that keeps file handles open (SQLite); the JSONL storage opens a file per write. */
  private holdsFileHandles(): boolean {
    return !(this.storage instanceof GraphStorage);
  }

  private async settleWrites(disposed: Promise<void>): Promise<void> {
    await this.memoryFacade.whenIdle();
    if (!this.holdsFileHandles()) await this.storage.close();
    await Promise.all([disposed, this.observationManager.drainShadowWrites(), this.flushAudits()]);
    this.knowledgeFacade.close();
  }

  // ==================== Test probes: peek without building ====================

  /** Returns the skill manager if the context already built it.
   * @internal test probe; never constructs.
   */
  protected get _skillManager() { return this.knowledgeFacade.peekSkillManager(); }
  /** Returns the instruction sets if the context already built them.
   * @internal test probe; never constructs.
   */
  protected get _instructionSets() { return this.knowledgeFacade.peekInstructionSets(); }
  /** Returns the knowledge repository if the context already built it.
   * @internal test probe; never constructs.
   */
  protected get _knowledgeRepository() { return this.knowledgeFacade.peekKnowledgeRepository(); }
  /** Returns the skill publisher if the context already built it.
   * @internal test probe; never constructs.
   */
  protected get _skillPublisher() { return this.knowledgeFacade.peekSkillPublisher(); }
  /** Returns the prospective memory manager if the context already built it.
   * @internal test probe; never constructs.
   */
  protected get _prospectiveMemory() { return this.cognitionFacade.peekProspectiveMemory(); }

  /** Reads a bounded number from an environment variable and returns the default for an invalid value.
   * @internal
   */
  protected getEnvNumber(key: string, defaultValue: number, bounds?: EnvNumberBounds): number {
    return readEnvNumber(key, defaultValue, bounds);
  }
}
