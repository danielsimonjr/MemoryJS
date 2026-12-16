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
import { sidecarPath, resolveSidecarBase } from '../utils/sidecarPath.js';
import { isPostgresConnectionString, redactConnectionString } from '../utils/entityUtils.js';
import type { BatchOptions } from '../types/index.js';
import { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { ObservationStore } from './ObservationStore.js';
import { GraphStorage } from './GraphStorage.js';
import { createStorage, createStorageFromPath, resolveStorageType, isPostgresStorageType } from './StorageFactory.js';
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
import { readEnvNumber, readEnvStrictInt, type EnvNumberBounds } from '../utils/envConfig.js';
import { MAX_TIMER_MS } from '../utils/timerLimits.js';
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
  /**
   * The storage file path. With `MEMORY_STORAGE_TYPE=postgres` it is the PostgreSQL connection string,
   * and the storage gets it unchanged. A connection string is refused for the other storage types.
   */
  storagePath: string;
  /**
   * The base path of the sidecar files and folders (saved searches, tag aliases, ref index, observation
   * columns, audit log, transition ledger, tiered index, procedural graph, backups, archives). They are named
   * from this path as they are named from the storage path. `MEMORY_SIDECAR_BASE_PATH` gives the same value;
   * the option wins. Required for PostgreSQL, where the connection string is no file path. Without it, the
   * other storage types use the storage path.
   */
  sidecarBasePath?: string;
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
  /** The path from which every sidecar file and folder is named. */
  private readonly sidecarBase: string;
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

    // PostgreSQL: the storage path is a connection string. It goes to the storage unchanged and never
    // through path code, because its user, password and host are secret and it is no file.
    // Other types: confineToBase is false: the path is application-controlled; the ".." check still runs.
    const storageType = resolveStorageType(opts.storageType);
    const isPostgres = isPostgresStorageType(storageType);
    if (!isPostgres && isPostgresConnectionString(opts.storagePath)) {
      throw new Error(
        `The storage path is a PostgreSQL connection string (${redactConnectionString(opts.storagePath)}), ` +
          `but the storage type is "${storageType}". Set MEMORY_STORAGE_TYPE=postgres, or give a file path.`,
      );
    }
    const validatedPath = isPostgres ? opts.storagePath : validateFilePath(opts.storagePath, undefined, false);
    const sidecarBase = this.sidecarBase = resolveSidecarBase(validatedPath, {
      explicit: opts.sidecarBasePath,
      required: isPostgres,
    });
    this.savedSearchesFilePath = sidecarPath(sidecarBase, '-saved-searches');
    this.tagAliasesFilePath = sidecarPath(sidecarBase, '-tag-aliases');
    this.refIndexFilePath = sidecarPath(sidecarBase, '-ref-index');
    this.storage = (opts.storageType
      ? createStorage({ type: opts.storageType, path: validatedPath })
      : createStorageFromPath(validatedPath)) as GraphStorage;

    // The agent facades get the governed write gate; it reads the context hooks on every write.
    const governed = this.governedStorage = governStorage(this.storage, () => this.knowledgeFacade.getGovernanceHooks()) as GraphStorage;

    // The facades build nothing here; every thunk reads the public getter so spies on it see the call.
    this.infra = new StorageInfraFacade({
      storage: this.storage,
      cachePressure: this.cachePressure,
      columnStorePath: sidecarPath(sidecarBase, '-observations'),
      sidecarBasePath: sidecarBase,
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
      sidecarBasePath: sidecarBase,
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
      sidecarBasePath: sidecarBase,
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
      sidecarBasePath: this.sidecarBase,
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
    return (this._archiveManager ??= new ArchiveManager(this.storage, this.knowledgeFacade.getGovernanceHooks(), this.sidecarBase));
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
   * Use it to read the audit file or the ledger file while the context stays open; `closeAsync()` waits for these
   * appends itself.
   *
   * @returns A promise that never rejects.
   */
  async flushAudits(): Promise<void> {
    await this.knowledgeFacade.flushAudits();
  }

  /**
   * Disposes owned procedural graphs, detaches the Bloom pre-screener and closes the storage. Idempotent; stops
   * no timers and waits for nothing. Use `await ctx.closeAsync()` to stop the timers and wait for the background
   * work of the context.
   */
  close(): void {
    this.#disposals.push(this.cognitionFacade.close());
    const hadBloomScreener = this.infra.peekBloomPreScreener() !== null;
    this.infra.close();
    if (hadBloomScreener) this.searchFacade.close();
    void this.#closeStorageNow();
  }

  /**
   * Closes the context and waits for the background work that the context itself started. Idempotent: every
   * call returns the same promise, and the options of the first call apply.
   *
   * At once, the decay and consolidation schedulers and the dream engines that run now stop. A scheduler or
   * engine that is started after the call is not stopped. Then the promise waits for: the cycles of those
   * schedulers and engines that already run, the fire-and-forget writes of the agent memory managers, the
   * storage writes that were called before the close, the disposal of owned procedural graphs, the observation
   * column-store mirror writes, the governance audit appends and the transition ledger appends. Then the storage
   * closes, also after a `close()` call.
   *
   * A call that the caller makes after the close is the caller's call: the context neither refuses it nor waits
   * for it.
   *
   * @param options - `timeoutMs`: the longest wait, in milliseconds. A value that is not a finite number at or
   *   above 0 gives the default: `MEMORY_CLOSE_TIMEOUT_MS` (a strict decimal integer), else 30 000. A value above
   *   2^31 - 1 is clamped to it. At the bound, each step that is still pending is logged by name, the storage
   *   close starts, and the promise resolves.
   * @returns A promise that never rejects. A write that fails goes to its own channel (the logger, or `onError`).
   */
  closeAsync(options: { timeoutMs?: number } = {}): Promise<void> {
    return (this.#closing ??= this.#startClose(closeTimeoutMs(options.timeoutMs)));
  }

  /** The one promise of {@link closeAsync}. ES-private, so no subclass field can collide with it. */
  #closing?: Promise<void>;

  /** The procedural-graph disposals that `close()` started. */
  readonly #disposals: Array<Promise<void>> = [];

  /** Does the synchronous part of the close, then returns the bounded drain. */
  #startClose(timeoutMs: number): Promise<void> {
    this.memoryFacade.stopBackground();
    this.#disposals.push(this.cognitionFacade.close());
    const hadBloomScreener = this.infra.peekBloomPreScreener() !== null;
    this.infra.close();
    if (hadBloomScreener) this.searchFacade.close();
    const agentWrites = this.memoryFacade.whenIdle();
    const cycles = this.memoryFacade.whenTimersIdle();
    // The writes of a cycle or an agent memory manager reach the storage first; then the storage writes settle.
    const storageWrites = Promise.all([agentWrites, cycles]).then(() => this.#storageWritesSettled());
    // A storage write emits its events when it ends, and a listener starts a sidecar write then: drain the
    // sidecars again after the storage writes.
    const sidecar = (drain: () => Promise<unknown>): Promise<unknown> =>
      Promise.all([drain(), storageWrites.then(drain)]);
    const writers: Record<string, Promise<unknown>> = {
      'agent memory writes': agentWrites,
      'scheduler and dream cycles': cycles,
      'storage writes': storageWrites,
      'procedural graph disposal': Promise.all(this.#disposals),
      'observation column-store mirror writes': sidecar(() => this.observationManager.drainShadowWrites()),
      'governance audit appends': sidecar(() => this.knowledgeFacade.flushGovernanceAudits()),
      'transition ledger appends': sidecar(() => this.knowledgeFacade.flushLedger()),
    };
    // A mirror resync reads the storage, so the storage closes after every other step.
    let closeStarted = false;
    const startStorageClose = (): Promise<void> => {
      closeStarted = true;
      return this.#closeStorageNow();
    };
    const steps: Record<string, Promise<unknown>> = {
      ...writers,
      'storage close': Promise.allSettled(Object.values(writers)).then(startStorageClose),
    };
    return settleWithin(steps, timeoutMs).then((pending) => {
      this.memoryFacade.releaseRetired();
      if (pending.length === 0) return;
      logger.warn('ManagerContext.closeAsync() reached its time bound', { pending, timeoutMs });
      if (!closeStarted) void startStorageClose();
    });
  }

  /**
   * Wait for the storage writes that were called before. A manager write queues on the shared write lock before it
   * reaches the storage, so the wait first takes that lock once, behind every queued write.
   */
  async #storageWritesSettled(): Promise<void> {
    const lock = (this.storage as unknown as { graphMutex?: { acquire(): Promise<() => void> } }).graphMutex;
    if (lock) {
      try {
        (await lock.acquire())();
      } catch (error) {
        logger.warn('ManagerContext.closeAsync() could not take the write lock', {
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }
    const storage = this.storage as unknown as { whenWritesSettled?: () => Promise<void> };
    if (this.storage instanceof GraphStorage) return this.storage.close();
    return typeof storage.whenWritesSettled === 'function' ? storage.whenWritesSettled() : Promise.resolve();
  }

  /** Call the storage `close`; a throw goes to the logger. */
  #closeStorageNow(): Promise<void> {
    const storage = this.storage as unknown as { close?: () => Promise<void> | void };
    try {
      return Promise.resolve(typeof storage?.close === 'function' ? storage.close() : undefined).catch(logCloseFailure);
    } catch (error) {
      logCloseFailure(error);
      return Promise.resolve();
    }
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

/** Default bound of `closeAsync()`, in milliseconds. */
const CLOSE_TIMEOUT_DEFAULT_MS = 30_000;

/**
 * The bound of `closeAsync()`: the option when it is a finite number at or above 0, else the strict decimal
 * `MEMORY_CLOSE_TIMEOUT_MS`, else 30 000; never above the largest timer delay.
 *
 * @internal
 */
export function closeTimeoutMs(given: unknown): number {
  const ms =
    typeof given === 'number' && Number.isFinite(given) && given >= 0
      ? given
      : (readEnvStrictInt('MEMORY_CLOSE_TIMEOUT_MS', { min: 0 }) ?? CLOSE_TIMEOUT_DEFAULT_MS);
  return Math.min(ms, MAX_TIMER_MS);
}

/** Log a storage close that failed. */
function logCloseFailure(error: unknown): void {
  logger.warn('ManagerContext: the storage close failed', { error: error instanceof Error ? error.message : String(error) });
}

/**
 * Wait until every writer settles or `timeoutMs` passes.
 *
 * @returns The names of the writers that were still pending at the bound; empty when all settled.
 */
async function settleWithin(writers: Record<string, Promise<unknown>>, timeoutMs: number): Promise<string[]> {
  const pending = new Set(Object.keys(writers));
  const all = Promise.allSettled(
    Object.entries(writers).map(([name, p]) => p.then(() => pending.delete(name), () => pending.delete(name))),
  );
  let timer: ReturnType<typeof setTimeout> | undefined;
  const bound = new Promise<void>((resolve) => {
    // A referenced timer: a wait on a pure promise chain must still reach the bound and log.
    timer = setTimeout(resolve, timeoutMs);
  });
  await Promise.race([all, bound]);
  clearTimeout(timer);
  return [...pending];
}
