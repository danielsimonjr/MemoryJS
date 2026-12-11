/**
 * Lazy agent-memory lifecycle and retrieval managers of the manager context.
 *
 * @module core/context/AgentMemoryFacade
 * @internal
 */

import { readConsolidationSchedulerEnabled } from '../../agent/AgentEnvDefaults.js';
import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { GraphTraversal } from '../GraphTraversal.js';
import type { RefIndex } from '../RefIndex.js';
import type { SearchManager } from '../../search/SearchManager.js';
import type { SemanticSearch } from '../../search/SemanticSearch.js';
import type { HybridSearchManager } from '../../search/HybridSearchManager.js';
import type { CompressionManager } from '../../features/CompressionManager.js';
import type { ExclusionManager } from '../../agent/ExclusionManager.js';
import { AccessTracker } from '../../agent/AccessTracker.js';
import { DecayEngine } from '../../agent/DecayEngine.js';
import { DecayScheduler } from '../../agent/DecayScheduler.js';
import { ConsolidationScheduler } from '../../agent/ConsolidationScheduler.js';
import { DreamEngine, type DreamEngineConfig } from '../../agent/DreamEngine.js';
import { SalienceEngine } from '../../agent/SalienceEngine.js';
import { ContextWindowManager } from '../../agent/ContextWindowManager.js';
import { SummarizationService } from '../../agent/SummarizationService.js';
import { MemoryFormatter } from '../../agent/MemoryFormatter.js';
import { AgentMemoryManager } from '../../agent/AgentMemoryManager.js';
import type { AgentMemoryConfig } from '../../agent/AgentMemoryConfig.js';
import { ArtifactManager } from '../../agent/ArtifactManager.js';
import { ObserverPipeline } from '../../agent/ObserverPipeline.js';
import { MemoryEngine } from '../../agent/MemoryEngine.js';
import { ImportanceScorer } from '../../agent/ImportanceScorer.js';
import type { IMemoryBackend } from '../../agent/MemoryBackend.js';
import { InMemoryBackend } from '../../agent/InMemoryBackend.js';
import { SQLiteBackend } from '../../agent/SQLiteBackend.js';
import { TrajectoryCompressor } from '../../agent/TrajectoryCompressor.js';
import { ExperienceExtractor } from '../../agent/ExperienceExtractor.js';
import { PatternDetector } from '../../agent/PatternDetector.js';
import { readEnvNumber, readEnvLooseFlag, readEnvNumberOrUndefined } from '../../utils/envConfig.js';
import { PROBABILITY } from './envBounds.js';
import { accessStatisticsStorage, asSystemWriter } from '../governedStorage.js';

const probability = (name: string, fallback: number): number => readEnvNumber(name, fallback, PROBABILITY);
const positiveInt = (name: string, fallback: number): number =>
  readEnvNumber(name, fallback, { integer: true, min: 1 });

/** Constructor dependencies of {@link AgentMemoryFacade}. */
export interface AgentMemoryFacadeDeps {
  storage: GraphStorage;
  getEntityManager: () => EntityManager;
  getSearchManager: () => SearchManager;
  getGraphTraversal: () => GraphTraversal;
  getSemanticSearch: () => SemanticSearch | null;
  getHybridSearchManager: () => HybridSearchManager;
  getCompressionManager: () => CompressionManager;
  getExclusionManager: () => ExclusionManager;
  getRefIndex: () => RefIndex;
}

/** A scheduler or dream engine: a timer that starts cycles. */
interface BackgroundTimer {
  stop(): void;
  isRunning(): boolean;
  whenIdle(): Promise<void>;
}

/** Owns the agent-memory managers; each member resolves once, on first read, and env flags are read at that moment.
 * @internal
 */
export class AgentMemoryFacade {
  private readonly deps: AgentMemoryFacadeDeps;

  private _agentMemory?: AgentMemoryManager;
  private _memoryEngine?: MemoryEngine;
  private _memoryBackend?: IMemoryBackend;
  private _consolidationScheduler?: ConsolidationScheduler;
  // The on/off decision is read once and survives `agentMemory(config)`.
  private _consolidationEnabled?: boolean;
  private _dreamEngine?: DreamEngine;
  private _accessTracker?: AccessTracker;
  private _decayEngine?: DecayEngine;
  private _decayScheduler?: DecayScheduler;
  private _salienceEngine?: SalienceEngine;
  private _contextWindowManager?: ContextWindowManager;
  private _memoryFormatter?: MemoryFormatter;
  private _observerPipeline?: ObserverPipeline;
  private _artifactManager?: ArtifactManager;
  private _trajectoryCompressor?: TrajectoryCompressor;
  private _experienceExtractor?: ExperienceExtractor;
  private _patternDetector?: PatternDetector;

  constructor(deps: AgentMemoryFacadeDeps) {
    this.deps = deps;
  }

  /**
   * Wait until the fire-and-forget writes of the current agent memory manager, and of each replaced manager
   * that was still busy, have settled. Builds nothing.
   *
   * @returns A promise that never rejects.
   */
  async whenIdle(): Promise<void> {
    const managers = [...this.retiredManagers, ...(this._agentMemory ? [this._agentMemory] : [])];
    await Promise.all(managers.map((manager) => manager.whenIdle()));
  }

  /**
   * Wait until the scheduled cycles that started have settled: those of the schedulers and dream engines of this
   * facade, and those of a replaced scheduler or engine that still ran when it was replaced. Builds nothing.
   *
   * @returns A promise that never rejects.
   */
  async whenTimersIdle(): Promise<void> {
    const timers = [this._decayScheduler, this._consolidationScheduler, this._dreamEngine, ...this.#retiredTimers];
    await Promise.all(timers.map((timer) => (timer ? timer.whenIdle() : Promise.resolve())));
  }

  /**
   * Stop every timer that runs now: the decay and consolidation schedulers and the dream engines of this facade
   * and of the current manager, and those of a replaced manager or engine that was still running when it was
   * replaced. A cycle that runs finishes. Builds nothing.
   */
  stopBackground(): void {
    this._agentMemory?.stop();
    for (const manager of this.retiredManagers) manager.stop();
    this._decayScheduler?.stop();
    this._consolidationScheduler?.stop();
    this._dreamEngine?.stop();
    for (const timer of this.#retiredTimers) timer.stop();
  }

  /** Drop every replaced manager and engine that this facade keeps. `closeAsync()` calls it at the end. */
  releaseRetired(): void {
    this.retiredManagers.clear();
    this.#retiredTimers.clear();
  }

  /**
   * Replaced managers that still had a pending write or a running timer. A manager leaves the set when its
   * writes settle and no timer of it runs, so an idle replaced manager is free for garbage collection.
   */
  private readonly retiredManagers = new Set<AgentMemoryManager>();

  /** Replaced schedulers and dream engines that were running when they were replaced. */
  readonly #retiredTimers = new Set<BackgroundTimer>();

  /** Keep a replaced manager only while it is busy. */
  #retireManager(manager: AgentMemoryManager): void {
    if (!manager.hasBackgroundWork()) return;
    this.retiredManagers.add(manager);
    void manager.whenIdle().then(() => {
      if (!manager.hasBackgroundWork()) this.retiredManagers.delete(manager);
    });
  }

  /** Keep a replaced scheduler or dream engine only while it runs. */
  #retireTimer(timer: BackgroundTimer | undefined): void {
    if (timer?.isRunning()) this.#retiredTimers.add(timer);
  }

  /** Builds the manager when none exists or `config` is truthy; a rebuild drops every cache that captured the old one. */
  agentMemory(config?: AgentMemoryConfig): AgentMemoryManager {
    if (!this._agentMemory || config) {
      if (this._agentMemory) this.#retireManager(this._agentMemory);
      this.#retireTimer(this._consolidationScheduler);
      this.#retireTimer(this._dreamEngine);
      this._agentMemory = new AgentMemoryManager(this.deps.storage, config);
      this._memoryEngine = undefined;
      this._memoryBackend = undefined;
      this._consolidationScheduler = undefined;
      this._dreamEngine = undefined;
    }
    return this._agentMemory;
  }

  get memoryEngine(): MemoryEngine {
    if (!this._memoryEngine) {
      const agent = this.agentMemory();
      const importanceScorer = new ImportanceScorer({
        lengthWeight: probability('MEMORY_ENGINE_LENGTH_WEIGHT', 0.3),
        keywordWeight: probability('MEMORY_ENGINE_KEYWORD_WEIGHT', 0.4),
        overlapWeight: probability('MEMORY_ENGINE_OVERLAP_WEIGHT', 0.3),
      });
      const semanticSearch = this.deps.getSemanticSearch() ?? null;
      const embeddingService = semanticSearch?.getEmbeddingService() ?? null;
      this._memoryEngine = new MemoryEngine(
        this.deps.storage,
        this.deps.getEntityManager(),
        agent.episodicMemory,
        agent.workingMemory,
        importanceScorer,
        semanticSearch,
        embeddingService,
        {
          jaccardThreshold: probability('MEMORY_ENGINE_JACCARD_THRESHOLD', 0.72),
          prefixOverlapThreshold: probability('MEMORY_ENGINE_PREFIX_OVERLAP', 0.5),
          dedupScanWindow: Math.trunc(positiveInt('MEMORY_ENGINE_DEDUP_SCAN_WINDOW', 200)),
          maxTurnsPerSession: Math.trunc(positiveInt('MEMORY_ENGINE_MAX_TURNS_PER_SESSION', 1000)),
          semanticDedupEnabled: readEnvLooseFlag('MEMORY_ENGINE_SEMANTIC_DEDUP', false),
          semanticThreshold: probability('MEMORY_ENGINE_SEMANTIC_THRESHOLD', 0.92),
          recentTurnsForImportance: Math.trunc(positiveInt('MEMORY_ENGINE_RECENT_TURNS', 10)),
          exclusionManager: this.deps.getExclusionManager(),
        },
      );
    }
    return this._memoryEngine;
  }

  get memoryBackend(): IMemoryBackend {
    if (!this._memoryBackend) {
      const choice = (process.env.MEMORY_BACKEND ?? 'sqlite').toLowerCase();
      this._memoryBackend = ['in-memory', 'inmemory', 'memory'].includes(choice)
        ? new InMemoryBackend(this.decayEngine)
        : new SQLiteBackend(this.memoryEngine, this.decayEngine, {
            renameEntity: (oldName, newName) => this.deps.getEntityManager().renameEntity(oldName, newName),
          });
    }
    return this._memoryBackend;
  }

  get trajectoryCompressor(): TrajectoryCompressor {
    return (this._trajectoryCompressor ??= new TrajectoryCompressor(this.contextWindowManager));
  }

  get experienceExtractor(): ExperienceExtractor {
    return (this._experienceExtractor ??= new ExperienceExtractor(this.patternDetector));
  }

  get patternDetector(): PatternDetector {
    return (this._patternDetector ??= new PatternDetector());
  }

  get accessTracker(): AccessTracker {
    if (!this._accessTracker) {
      this._accessTracker = new AccessTracker(accessStatisticsStorage(this.deps.storage));
      this.deps.getEntityManager().setAccessTracker(this._accessTracker);
      this.deps.getSearchManager().setAccessTracker(this._accessTracker);
      this.deps.getGraphTraversal().setAccessTracker(this._accessTracker);
    }
    return this._accessTracker;
  }

  get decayEngine(): DecayEngine {
    return (this._decayEngine ??= new DecayEngine(asSystemWriter(this.deps.storage, 'DecayEngine'), this.accessTracker, {
      halfLifeHours: readEnvNumber('MEMORY_DECAY_HALF_LIFE_HOURS', 168, { min: 0 }),
      minImportance: readEnvNumber('MEMORY_DECAY_MIN_IMPORTANCE', 0.1, { min: 0 }),
      importanceModulation: readEnvLooseFlag('MEMORY_DECAY_IMPORTANCE_MOD', true),
      accessModulation: readEnvLooseFlag('MEMORY_DECAY_ACCESS_MOD', true),
      connectivityProtection: probability('MEMORY_DECAY_CONNECTIVITY_PROTECTION', 0),
      decayRate: readEnvNumberOrUndefined('MEMORY_PRD_DECAY_RATE'),
      freshnessCoefficient: readEnvNumber('MEMORY_PRD_FRESHNESS_COEFFICIENT', 0.01, { min: 0 }),
      relevanceWeight: probability('MEMORY_PRD_RELEVANCE_WEIGHT', 0.35),
      minImportanceThreshold: readEnvNumber('MEMORY_PRD_MIN_IMPORTANCE_THRESHOLD', 0.1, { min: 0 }),
    }));
  }

  /** Not cached while off: `MEMORY_AUTO_DECAY` is re-read on every access until the scheduler exists. */
  get decayScheduler(): DecayScheduler | undefined {
    if (!this._decayScheduler && readEnvLooseFlag('MEMORY_AUTO_DECAY', false)) {
      this._decayScheduler = new DecayScheduler(this.decayEngine, {
        decayIntervalMs: positiveInt('MEMORY_DECAY_INTERVAL_MS', 3600000),
        autoForget: readEnvLooseFlag('MEMORY_AUTO_FORGET', false),
        forgetOptions: {
          effectiveImportanceThreshold: readEnvNumber('MEMORY_FORGET_THRESHOLD', 0.05, { min: 0 }),
        },
      });
    }
    return this._decayScheduler;
  }

  get consolidationScheduler(): ConsolidationScheduler | undefined {
    if (!this._consolidationScheduler && (this._consolidationEnabled ??= readConsolidationSchedulerEnabled())) {
      this._consolidationScheduler = new ConsolidationScheduler(
        this.agentMemory().consolidationPipeline,
        this.deps.getCompressionManager(),
        {
          consolidationIntervalMs: positiveInt('MEMORY_CONSOLIDATION_INTERVAL_MS', 3600000),
          autoMergeDuplicates: readEnvLooseFlag('MEMORY_CONSOLIDATION_MERGE_DUPLICATES', false),
          duplicateThreshold: readEnvNumber('MEMORY_CONSOLIDATION_DUPLICATE_THRESHOLD', 0.9),
        },
      );
    }
    return this._consolidationScheduler;
  }

  /** Rebuilds when none exists or `config` has keys; the timer is not started. */
  dreamEngine(config: DreamEngineConfig = {}): DreamEngine {
    if (!this._dreamEngine || Object.keys(config).length > 0) {
      this.#retireTimer(this._dreamEngine);
      this._dreamEngine = new DreamEngine(asSystemWriter(this.deps.storage, 'DreamEngine'), this.agentMemory().consolidationPipeline, {
        intervalMs: positiveInt('MEMORY_DREAM_INTERVAL_MS', 4 * 60 * 60 * 1000),
        ...config,
      });
    }
    return this._dreamEngine;
  }

  get salienceEngine(): SalienceEngine {
    return (this._salienceEngine ??= new SalienceEngine(this.deps.storage, this.accessTracker, this.decayEngine, {
      importanceWeight: probability('MEMORY_SALIENCE_IMPORTANCE_WEIGHT', 0.25),
      recencyWeight: probability('MEMORY_SALIENCE_RECENCY_WEIGHT', 0.25),
      frequencyWeight: probability('MEMORY_SALIENCE_FREQUENCY_WEIGHT', 0.2),
      contextWeight: probability('MEMORY_SALIENCE_CONTEXT_WEIGHT', 0.2),
      noveltyWeight: probability('MEMORY_SALIENCE_NOVELTY_WEIGHT', 0.1),
      connectivityWeight: probability('MEMORY_SALIENCE_CONNECTIVITY_WEIGHT', 0),
    }));
  }

  get contextWindowManager(): ContextWindowManager {
    if (!this._contextWindowManager) {
      const manager = new ContextWindowManager(this.deps.storage, this.salienceEngine, {
        defaultMaxTokens: readEnvNumber('MEMORY_CONTEXT_MAX_TOKENS', 4000),
        tokenMultiplier: readEnvNumber('MEMORY_CONTEXT_TOKEN_MULTIPLIER', 1.3),
        reserveBuffer: readEnvNumber('MEMORY_CONTEXT_RESERVE_BUFFER', 100),
        diversityThreshold: readEnvNumber('MEMORY_CONTEXT_DIVERSITY_THRESHOLD', 0.8),
        enforceDiversity: readEnvLooseFlag('MEMORY_CONTEXT_ENFORCE_DIVERSITY', true),
      });
      manager.setSummarizer(new SummarizationService());
      if (readEnvLooseFlag('MEMORY_CONTEXT_HYBRID_RANKING', false)) {
        manager.setHybridSearch(this.deps.getHybridSearchManager());
      }
      this._contextWindowManager = manager;
    }
    return this._contextWindowManager;
  }

  get memoryFormatter(): MemoryFormatter {
    return (this._memoryFormatter ??= new MemoryFormatter({
      includeTimestamps: readEnvLooseFlag('MEMORY_FORMAT_TIMESTAMPS', true),
      includeMemoryType: readEnvLooseFlag('MEMORY_FORMAT_MEMORY_TYPE', true),
    }));
  }

  /** Not cached while off: `MEMORY_OBSERVER_PIPELINE` is re-read on every access until the pipeline exists. */
  get observerPipeline(): ObserverPipeline | undefined {
    if (!this._observerPipeline && readEnvLooseFlag('MEMORY_OBSERVER_PIPELINE', false)) {
      const options = {
        minImportanceThreshold: readEnvNumber('MEMORY_OBSERVER_MIN_THRESHOLD', 0.3),
        autoTag: readEnvLooseFlag('MEMORY_OBSERVER_AUTO_TAG', true),
        autoRoute: readEnvLooseFlag('MEMORY_OBSERVER_AUTO_ROUTE', false),
      };
      this._observerPipeline = new ObserverPipeline(this.deps.getEntityManager(), options);
    }
    return this._observerPipeline;
  }

  get artifactManager(): ArtifactManager {
    return (this._artifactManager ??= new ArtifactManager(
      this.deps.storage,
      this.deps.getEntityManager(),
      this.deps.getRefIndex(),
    ));
  }
}
