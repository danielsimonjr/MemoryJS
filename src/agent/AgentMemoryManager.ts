/**
 * Agent Memory Manager - Unified Facade
 *
 * High-level API for AI agent memory management, wrapping all agent memory
 * components into a cohesive interface. Component managers are accessible
 * directly via public getters for advanced use cases.
 *
 * @module agent/AgentMemoryManager
 */

import { CollaborativeSynthesis } from './CollaborativeSynthesis.js';
import { GraphTraversal } from '../core/GraphTraversal.js';
import { withEnvWorkingMemory, withEnvMultiAgent } from './AgentEnvDefaults.js';
import { EventEmitter } from 'events';
import { logger } from '../utils/logger.js';
import type { IGraphStorage, Entity } from '../types/types.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import { EntityManager } from '../core/EntityManager.js';
import { ObservationManager } from '../core/ObservationManager.js';
import { RelationManager } from '../core/RelationManager.js';
import type {
  AgentEntity,
  AgentMetadata,
  MemoryVisibility,
  ConflictStrategy,
  ConflictInfo,
  SessionEntity,
  ForgetResult,
  ConsolidationResult,
  ContextRetrievalOptions,
  ContextPackage,
} from '../types/agent-memory.js';
import { AccessTracker, type AccessContext } from './AccessTracker.js';
import type { WakeUpOptions, WakeUpResult } from './ContextWindowManager.js';
import type { KnowledgeRepositoryLike } from './knowledgeContext.js';
import { DecayEngine, type ForgetOptions } from './DecayEngine.js';
import { DecayScheduler, type DecayCycleResult } from './DecayScheduler.js';
import { WorkingMemoryManager, type PromotionResult, type ConfirmationResult } from './WorkingMemoryManager.js';
import { SessionManager, type StartSessionOptions, type EndSessionResult } from './SessionManager.js';
import { EpisodicMemoryManager, type CreateEpisodeOptions, type TimelineOptions } from './EpisodicMemoryManager.js';
import { ConsolidationPipeline } from './ConsolidationPipeline.js';
import { SummarizationService, type ISummarizationProvider } from './SummarizationService.js';
import { PatternDetector } from './PatternDetector.js';
import { RuleEvaluator } from './RuleEvaluator.js';
import { SalienceEngine } from './SalienceEngine.js';
import { ContextWindowManager } from './ContextWindowManager.js';
import { MemoryFormatter } from './MemoryFormatter.js';
import { MultiAgentMemoryManager } from './MultiAgentMemoryManager.js';
import { ConflictResolver, type ResolutionResult } from './ConflictResolver.js';
import { SessionCheckpointManager, type SessionCheckpointData } from './SessionCheckpoint.js';
import { WorkThreadManager } from './WorkThreadManager.js';
import {
  type AgentMemoryConfig,
  loadConfigFromEnv,
  mergeConfig,
  validateConfig,
} from './AgentMemoryConfig.js';
import type { IDistillationPolicy } from './DistillationPolicy.js';
import { resolveRoleProfile } from './RoleProfiles.js';
import { DreamEngine, type DreamEngineConfig, type DreamCycleResult } from './DreamEngine.js';
import { ProfileManager } from './ProfileManager.js';
import { accessStatisticsStorage, asSystemWriter } from '../core/governedStorage.js';

/**
 * Options for `createMemory`. The session id and content are required. The other fields set importance, expiry, owner and visibility.
 */
export interface CreateMemoryOptions {
  sessionId: string;
  content: string;
  importance?: number;
  taskId?: string;
  ttlHours?: number;
  agentId?: string;
  visibility?: MemoryVisibility;
}

/**
 * Options for `retrieveForContext`. The fields select the memory tiers to read, filter by session, task or keywords, and limit the token budget.
 */
export interface RetrieveContextOptions {
  sessionId?: string;
  taskId?: string;
  keywords?: string[];
  maxTokens?: number;
  includeWorkingMemory?: boolean;
  includeEpisodicRecent?: boolean;
  includeSemanticRelevant?: boolean;
  mustInclude?: string[];
}

/**
 * Unified API for agent memory operations.
 * Component managers are accessible directly via public getters.
 */
export class AgentMemoryManager extends EventEmitter {
  private readonly storage: IGraphStorage;
  private readonly config: AgentMemoryConfig;
  /** Fire-and-forget writes still in flight; `whenIdle()` waits for them. */
  private readonly pendingWrites = new Set<Promise<unknown>>();

  // Lazy-initialized components
  private _accessTracker?: AccessTracker;
  private _decayEngine?: DecayEngine;
  private _decayScheduler?: DecayScheduler;
  private _collaborativeSynthesis?: CollaborativeSynthesis;
  private _workingMemory?: WorkingMemoryManager;
  private _sessionManager?: SessionManager;
  private _episodicMemory?: EpisodicMemoryManager;
  private _consolidationPipeline?: ConsolidationPipeline;
  private _summarizationService?: SummarizationService;
  private _patternDetector?: PatternDetector;
  private _ruleEvaluator?: RuleEvaluator;
  private _salienceEngine?: SalienceEngine;
  private _contextWindowManager?: ContextWindowManager;
  private _knowledgeRepository?: KnowledgeRepositoryLike;
  private _memoryFormatter?: MemoryFormatter;
  private _multiAgentManager?: MultiAgentMemoryManager;
  private _conflictResolver?: ConflictResolver;
  private _dreamEngine?: DreamEngine;
  private _profileManager?: ProfileManager;
  private _entityManager?: EntityManager;
  private _observationManager?: ObservationManager;
  private _relationManager?: RelationManager;
  private _workThreadManager?: WorkThreadManager;
  private _checkpointManager?: SessionCheckpointManager;

  constructor(storage: IGraphStorage, config: AgentMemoryConfig = {}) {
    super();
    this.storage = storage;
    const envConfig = loadConfigFromEnv();
    this.config = mergeConfig(config, envConfig);
    validateConfig(this.config);

    if (this.config.enableAutoDecay && this.config.decayScheduler) {
      this.decayScheduler.start();
    }

    // Wire profile auto-extraction on session end (opt-out via config.profile.autoExtract=false)
    if (this.config.profile?.autoExtract !== false) {
      this.on('session:ended', async ({ sessionId }: { sessionId: string }) => {
        try {
          await this.profileManager.extractFromSession(sessionId);
        } catch (err) {
          logger.error('ProfileManager auto-extract failed:', err);
        }
      });
    }
  }

  // ==================== Component Accessors ====================

  get accessTracker(): AccessTracker {
    return (this._accessTracker ??= new AccessTracker(accessStatisticsStorage(this.storage)));
  }

  get decayEngine(): DecayEngine {
    return (this._decayEngine ??= new DecayEngine(asSystemWriter(this.storage, 'DecayEngine'), this.accessTracker, this.config.decay));
  }

  get decayScheduler(): DecayScheduler {
    return (this._decayScheduler ??= new DecayScheduler(
      this.decayEngine,
      this.config.decayScheduler ?? { decayIntervalMs: 3600000 }
    ));
  }

  get workingMemory(): WorkingMemoryManager {
    return (this._workingMemory ??= new WorkingMemoryManager(this.storage, withEnvWorkingMemory(this.config.workingMemory)));
  }

  get episodicMemory(): EpisodicMemoryManager {
    return (this._episodicMemory ??= new EpisodicMemoryManager(this.storage, this.config.episodic));
  }

  get sessionManager(): SessionManager {
    return (this._sessionManager ??= new SessionManager(
      this.storage, this.workingMemory, this.config.session, this.episodicMemory
    ));
  }

  get consolidationPipeline(): ConsolidationPipeline {
    return (this._consolidationPipeline ??= new ConsolidationPipeline(
      asSystemWriter(this.storage, 'ConsolidationPipeline'), this.workingMemory, this.decayEngine, this.config.consolidation
    ));
  }

  get summarizationService(): SummarizationService {
    return (this._summarizationService ??= new SummarizationService(this.config.summarization));
  }

  get patternDetector(): PatternDetector {
    return (this._patternDetector ??= new PatternDetector());
  }

  get ruleEvaluator(): RuleEvaluator {
    return (this._ruleEvaluator ??= new RuleEvaluator());
  }

  /** CollaborativeSynthesis over this storage + salience engine; lazy, built once. */
  get collaborativeSynthesis(): CollaborativeSynthesis {
    return (this._collaborativeSynthesis ??= new CollaborativeSynthesis(
      this.storage, new GraphTraversal(this.storage), this.salienceEngine, this.config.collaborativeSynthesis));
  }

  get salienceEngine(): SalienceEngine {
    return (this._salienceEngine ??= new SalienceEngine(
      this.storage, this.accessTracker, this.decayEngine, this.config.salience
    ));
  }

  get contextWindowManager(): ContextWindowManager {
    return (this._contextWindowManager ??= new ContextWindowManager(
      this.storage, this.salienceEngine, this.config.contextWindow
    ));
  }

  get memoryFormatter(): MemoryFormatter {
    return (this._memoryFormatter ??= new MemoryFormatter(this.config.formatter));
  }

  get multiAgentManager(): MultiAgentMemoryManager {
    return (this._multiAgentManager ??= new MultiAgentMemoryManager(this.storage, withEnvMultiAgent(this.config.multiAgent)));
  }

  get conflictResolver(): ConflictResolver {
    return (this._conflictResolver ??= new ConflictResolver(this.config.conflictResolver));
  }

  // ==================== Profile Manager ====================

  /**
   * Internal EntityManager, created on demand from the underlying storage.
   * Cast is safe: the storage passed to AgentMemoryManager is always a
   * GraphStorage (or duck-typed equivalent) created by StorageFactory.
   */
  private get entityManager(): EntityManager {
    return (this._entityManager ??= new EntityManager(this.storage as GraphStorage));
  }

  /**
   * Internal ObservationManager, created on demand from the underlying storage.
   */
  private get observationManager(): ObservationManager {
    return (this._observationManager ??= new ObservationManager(this.storage as GraphStorage));
  }

  /**
   * Internal RelationManager, created on demand from the underlying storage.
   */
  private get relationManager(): RelationManager {
    return (this._relationManager ??= new RelationManager(this.storage as GraphStorage));
  }

  /** Profile manager for persistent user/agent profile facts */
  get profileManager(): ProfileManager {
    return (this._profileManager ??= new ProfileManager(
      this.storage,
      this.entityManager,
      this.observationManager,
      this.sessionManager,
      this.salienceEngine,
      this.config.profile ?? {}
    ));
  }

  // ==================== Distillation ====================

  /**
   * Set a distillation policy on the underlying ContextWindowManager.
   *
   * When set, all calls to `retrieveForContext` will first filter the
   * candidate memories through this policy before salience scoring.
   *
   * @param policy - An IDistillationPolicy implementation, or undefined to disable.
   */
  setDistillationPolicy(policy: IDistillationPolicy | undefined): void {
    this.contextWindowManager.setDistillationPolicy(policy);
  }

  /** Repository `wakeUp` uses when `options.knowledge` is absent; undefined clears it. */
  setKnowledgeRepository(repo?: KnowledgeRepositoryLike): void {
    this._knowledgeRepository = repo;
  }

  /** Wake-up context; uses the set knowledge repository unless `options.knowledge` is given. */
  wakeUp(options: WakeUpOptions = {}): Promise<WakeUpResult> {
    return this.contextWindowManager.wakeUp({ ...options, knowledge: options.knowledge ?? this._knowledgeRepository });
  }


  get workThreadManager(): WorkThreadManager {
    return (this._workThreadManager ??= new WorkThreadManager(this.storage));
  }

  get checkpointManager(): SessionCheckpointManager {
    return (this._checkpointManager ??= new SessionCheckpointManager(
      this.storage, this.workingMemory, this.decayEngine,
      this.entityManager, this.relationManager
    ));
  }

  // ==================== Session Lifecycle ====================

  async startSession(options: StartSessionOptions = {}): Promise<SessionEntity> {
    const session = await this.sessionManager.startSession(options);
    this.emit('session:started', { sessionId: session.name });
    return session;
  }

  async endSession(sessionId: string, status: 'completed' | 'abandoned' = 'completed'): Promise<EndSessionResult> {
    const result = await this.sessionManager.endSession(sessionId, status);
    this.emit('session:ended', { sessionId, result });

    // If a DreamEngine has been created and runOnSessionEnd is the default (true),
    // fire a maintenance cycle asynchronously.  The cycle runs fire-and-forget
    // so it does not block session teardown.
    if (this._dreamEngine) {
      this.track(this._dreamEngine.runDreamCycle().catch((err) => { logger.error('[AgentMemoryManager] Dream cycle failed:', err); }));
    }

    return result;
  }

  async getActiveSession(): Promise<SessionEntity | undefined> {
    return this.sessionManager.getActiveSession();
  }

  // ==================== Working Memory ====================

  async addWorkingMemory(options: CreateMemoryOptions): Promise<AgentEntity> {
    const memory = await this.workingMemory.createWorkingMemory(
      options.sessionId, options.content,
      { importance: options.importance, taskId: options.taskId, ttlHours: options.ttlHours }
    );

    if (this.config.enableMultiAgent && options.agentId) {
      const visibility = options.visibility ?? 'private';
      // Stamp the two fields in place; a vanished entity is silently ignored.
      const stamped = await this.storage.updateEntity(memory.name, {
        agentId: options.agentId,
        visibility,
      } as Partial<Entity>);
      if (stamped) {
        (memory as AgentEntity).agentId = options.agentId;
        (memory as AgentEntity).visibility = visibility;
      }
    }

    this.emit('memory:created', { memoryId: memory.name, sessionId: options.sessionId });
    return memory;
  }

  async getSessionMemories(
    sessionId: string,
    filter?: { entityType?: string; taskId?: string; minImportance?: number }
  ): Promise<AgentEntity[]> {
    return this.workingMemory.getSessionMemories(sessionId, filter);
  }

  async clearExpiredMemories(): Promise<number> {
    const count = await this.workingMemory.clearExpired();
    if (count > 0) this.emit('memory:expired', { count });
    return count;
  }

  async confirmMemory(memoryName: string, confidenceBoost?: number): Promise<ConfirmationResult> {
    return this.workingMemory.confirmMemory(memoryName, confidenceBoost);
  }

  async promoteMemory(memoryName: string, targetType: 'episodic' | 'semantic' = 'episodic'): Promise<PromotionResult> {
    return this.workingMemory.promoteMemory(memoryName, targetType);
  }

  // ==================== Episodic Memory ====================

  async createEpisode(content: string, options?: CreateEpisodeOptions): Promise<AgentEntity> {
    return this.episodicMemory.createEpisode(content, options);
  }

  async getTimeline(sessionId: string, options?: TimelineOptions): Promise<AgentEntity[]> {
    return this.episodicMemory.getTimeline(sessionId, options);
  }

  // ==================== Consolidation ====================

  async consolidateSession(sessionId: string): Promise<ConsolidationResult> {
    const result = await this.consolidationPipeline.consolidateSession(sessionId);
    this.emit('consolidation:complete', { sessionId, result });
    return result;
  }

  // ==================== Context Retrieval ====================

  async retrieveForContext(options: RetrieveContextOptions = {}): Promise<ContextPackage> {
    const retrievalOptions: ContextRetrievalOptions = {
      maxTokens: options.maxTokens ?? this.config.contextWindow?.defaultMaxTokens ?? 4000,
      context: {
        currentSession: options.sessionId,
        currentTask: options.taskId,
        queryText: options.keywords?.join(' '),
      },
      includeWorkingMemory: options.includeWorkingMemory,
      includeEpisodicRecent: options.includeEpisodicRecent,
      includeSemanticRelevant: options.includeSemanticRelevant,
      mustInclude: options.mustInclude,
    };
    return this.contextWindowManager.retrieveForContext(retrievalOptions);
  }

  formatForPrompt(
    memories: AgentEntity[],
    options?: { maxTokens?: number; header?: string; separator?: string }
  ): string {
    return this.memoryFormatter.formatForPrompt(memories, options ?? {});
  }

  /**
   * Record an access against a memory. Sync API for back-compat; the
   * underlying call is async. Errors are logged via `logger.error` and
   * never thrown — callers needing strict error propagation should call
   * `accessTracker.recordAccess` directly.
   *
   * @throws Never (errors are logged, not thrown).
   */
  recordAccess(memoryName: string, context: AccessContext): void {
    this.track(this.accessTracker.recordAccess(memoryName, context).catch((err) => {
      logger.error('[AgentMemoryManager.recordAccess] failed:', err);
    }));
  }

  // ==================== Decay ====================

  async getDecayedMemories(threshold: number = 0.1): Promise<AgentEntity[]> {
    return this.decayEngine.getDecayedMemories(threshold) as Promise<AgentEntity[]>;
  }

  async forgetWeakMemories(options: ForgetOptions): Promise<ForgetResult> {
    const result = await this.decayEngine.forgetWeakMemories(options);
    if (result.memoriesForgotten > 0) this.emit('memory:forgotten', result);
    return result;
  }

  async reinforceMemory(
    memoryName: string,
    options?: { confirmationBoost?: number; confidenceBoost?: number }
  ): Promise<void> {
    await this.decayEngine.reinforceMemory(memoryName, options);
  }

  async runDecayCycle(): Promise<DecayCycleResult> {
    return this.decayScheduler.runNow();
  }

  // ==================== Multi-Agent ====================

  /**
   * Register an agent. Sync API for back-compat — the underlying call is
   * async and runs fire-and-forget. The `'agent:registered'` event fires
   * synchronously (immediately after this method returns), regardless of
   * whether the underlying registration ultimately succeeds.
   *
   * Known limitation: a rejection from the underlying async call (e.g. a
   * duplicate agentId) is logged via `logger.error` but the success event
   * has already been emitted. Tightening this requires changing the
   * wrapper to `Promise<void>`, which is a SemVer-breaking change deferred
   * to the API-tiering work in Phase 2.
   */
  registerAgent(agentId: string, metadata: Omit<AgentMetadata, 'createdAt' | 'lastActiveAt'>): void {
    this.track(this.multiAgentManager.registerAgent(agentId, metadata).catch((err) => {
      logger.error('[AgentMemoryManager.registerAgent] failed:', err);
    }));
    this.emit('agent:registered', { agentId });
  }

  async getSharedMemories(agentIds: string[]): Promise<AgentEntity[]> {
    return this.multiAgentManager.getSharedMemories(agentIds);
  }

  async searchCrossAgent(
    requestingAgentId: string,
    query: string,
    options?: { agentIds?: string[]; useTrustWeighting?: boolean; trustWeight?: number; entityType?: string }
  ): Promise<Array<{ memory: AgentEntity; relevanceScore: number; trustScore: number; combinedScore: number }>> {
    return this.multiAgentManager.searchCrossAgent(requestingAgentId, query, options);
  }

  async copyMemory(sourceMemoryName: string, targetAgentId: string): Promise<AgentEntity | undefined> {
    return this.multiAgentManager.copyMemory(sourceMemoryName, targetAgentId);
  }

  async detectConflicts(memories: AgentEntity[]): Promise<ConflictInfo[]> {
    return this.multiAgentManager.detectConflicts(memories);
  }

  async resolveConflict(conflict: ConflictInfo, strategy?: ConflictStrategy): Promise<ResolutionResult> {
    const graph = await this.storage.loadGraph();
    const memories = graph.entities.filter((e): e is AgentEntity =>
      [conflict.primaryMemory, ...conflict.conflictingMemories].includes(e.name)
    );
    const agentIds = new Set(memories.map((m) => m.agentId).filter((id): id is string => !!id));
    const agents = new Map<string, AgentMetadata>();
    for (const id of agentIds) {
      const agent = this.multiAgentManager.getAgent(id);
      if (agent) agents.set(id, agent);
    }
    return this.conflictResolver.resolveConflict(conflict, memories, agents, strategy);
  }

  async mergeCrossAgent(
    memoryNames: string[],
    targetAgentId: string,
    options?: { resolveConflicts?: boolean; conflictStrategy?: ConflictStrategy }
  ): Promise<AgentEntity | undefined> {
    return this.multiAgentManager.mergeCrossAgent(memoryNames, targetAgentId, options);
  }

  // ==================== Session Checkpointing ====================

  async checkpointSession(sessionId: string, name?: string): Promise<SessionCheckpointData> {
    const checkpoint = await this.checkpointManager.checkpoint(sessionId, name);
    this.emit('session:checkpointed', { sessionId, checkpointId: checkpoint.id });
    return checkpoint;
  }

  async restoreSession(checkpointId: string): Promise<void> {
    await this.checkpointManager.restore(checkpointId);
    this.emit('session:restored', { checkpointId });
  }

  async sleepSession(sessionId: string): Promise<string> {
    const checkpointId = await this.checkpointManager.sleep(sessionId);
    this.emit('session:slept', { sessionId, checkpointId });
    return checkpointId;
  }

  async wakeSession(sessionId: string, checkpointId?: string): Promise<void> {
    await this.checkpointManager.wake(sessionId, checkpointId);
    this.emit('session:woken', { sessionId, checkpointId });
  }

  // ==================== Configuration & Lifecycle ====================

  setSummarizationProvider(provider: ISummarizationProvider): void {
    this.summarizationService.registerProvider(provider);
  }

  getConfig(): AgentMemoryConfig {
    return { ...this.config };
  }

  // ==================== Role-Aware Factory Methods ====================

  /**
   * Create a SalienceEngine tuned to the registered agent's role profile.
   *
   * Looks up the agent's roleProfile (attached at registration time by
   * MultiAgentMemoryManager) and merges its salience weight overrides on top
   * of the global configuration. Falls back to the 'default' profile when the
   * agent is unknown.
   *
   * @param agentId - ID of the registered agent
   * @returns SalienceEngine configured for the agent's role
   *
   * @example
   * ```typescript
   * const engine = manager.createRoleAwareSalienceEngine('planner_agent');
   * const scored = await engine.scoreEntities(memories, context);
   * ```
   */
  createRoleAwareSalienceEngine(agentId: string): SalienceEngine {
    const meta = this.multiAgentManager.getAgent(agentId);
    const profile = meta?.roleProfile ?? resolveRoleProfile('default');
    return new SalienceEngine(
      this.storage,
      this.accessTracker,
      this.decayEngine,
      { ...this.config.salience, ...profile.salienceConfig }
    );
  }

  /**
   * Create a ContextWindowManager tuned to the registered agent's role profile.
   *
   * Uses a role-aware SalienceEngine (see {@link createRoleAwareSalienceEngine})
   * and applies the role's context budget percentages for working / episodic /
   * semantic memory split.
   *
   * @param agentId - ID of the registered agent
   * @returns ContextWindowManager configured for the agent's role
   *
   * @example
   * ```typescript
   * const cwm = manager.createRoleAwareContextWindowManager('researcher_agent');
   * const pkg = await cwm.retrieveForContext({ maxTokens: 2000 });
   * ```
   */
  createRoleAwareContextWindowManager(agentId: string): ContextWindowManager {
    const meta = this.multiAgentManager.getAgent(agentId);
    const profile = meta?.roleProfile ?? resolveRoleProfile('default');
    return new ContextWindowManager(
      this.storage,
      this.createRoleAwareSalienceEngine(agentId),
      { ...this.config.contextWindow, ...profile.contextConfig }
    );
  }

  // ==================== Dream Engine ====================

  /**
   * Start the DreamEngine periodic maintenance timer.
   *
   * @param config - Optional DreamEngine configuration override.
   */
  startDreaming(config: DreamEngineConfig = {}): void {
    if (!this._dreamEngine) {
      this._dreamEngine = new DreamEngine(
        asSystemWriter(this.storage, 'DreamEngine'),
        this.consolidationPipeline,
        config
      );
    }
    this._dreamEngine.start();
    this.emit('dream:started');
  }

  /**
   * Stop the DreamEngine periodic timer.
   */
  stopDreaming(): void {
    if (this._dreamEngine) {
      this._dreamEngine.stop();
      this.emit('dream:stopped');
    }
  }

  /**
   * Run one dream cycle immediately, without affecting the timer.
   */
  async runDreamCycle(): Promise<DreamCycleResult> {
    if (!this._dreamEngine) {
      this._dreamEngine = new DreamEngine(
        asSystemWriter(this.storage, 'DreamEngine'),
        this.consolidationPipeline
      );
    }
    return this._dreamEngine.runDreamCycle();
  }

  // ==================== Diary ====================

  /**
   * Write a timestamped diary entry for a specialist agent.
   * Stored as an observation on entity 'diary-{agentId}'.
   */
  async writeDiary(
    agentId: string,
    entry: string,
    options?: { topic?: string; tags?: string[] }
  ): Promise<void> {
    if (!agentId || !/^[a-zA-Z0-9_-]+$/.test(agentId)) {
      throw new Error(`Invalid agentId: '${agentId}'. Must be alphanumeric with hyphens/underscores.`);
    }
    const entityName = `diary-${agentId}`;
    const timestamp = new Date().toISOString();
    const topicPrefix = options?.topic ? ` [${options.topic}]` : '';
    const formatted = `[${timestamp}]${topicPrefix} ${entry}`;

    const graph = await this.storage.loadGraph();
    const existing = graph.entities.find((e: Entity) => e.name === entityName);

    if (!existing) {
      try {
        await this.entityManager.createEntities([{
          name: entityName,
          entityType: 'diary',
          observations: [formatted],
          importance: 8,
          tags: options?.tags ?? [],
        }]);
      } catch {
        // Handle TOCTOU race: entity may have been created concurrently
        await this.observationManager.addObservations([{ entityName, contents: [formatted] }]);
      }
    } else {
      await this.observationManager.addObservations([{ entityName, contents: [formatted] }]);
    }
  }

  /**
   * Read recent diary entries for a specialist agent.
   * Returns entries in reverse chronological order.
   */
  async readDiary(
    agentId: string,
    options?: { lastN?: number; topic?: string }
  ): Promise<string[]> {
    const entityName = `diary-${agentId}`;
    const graph = await this.storage.loadGraph();
    const entity = graph.entities.find((e: Entity) => e.name === entityName);

    if (!entity) return [];

    let entries = [...entity.observations];

    if (options?.topic) {
      const topicTag = `] [${options.topic}]`;
      entries = entries.filter(e => e.includes(topicTag));
    }

    entries.sort((a, b) => b.localeCompare(a));

    const limit = options?.lastN ?? 10;
    return entries.slice(0, limit);
  }

  // ==================== Lifecycle ====================

  /**
   * Stop all background operations (decay scheduler, dream engine).
   */
  /**
   * Wait until every fire-and-forget write this manager started has settled
   * (`recordAccess`, `registerAgent` and the session-end dream cycle).
   * Call it after `stop()` before the storage file or its folder is removed.
   */
  async whenIdle(): Promise<void> {
    while (this.pendingWrites.size > 0) {
      await Promise.allSettled([...this.pendingWrites]);
    }
    await Promise.all([this._decayScheduler?.whenIdle(), this._dreamEngine?.whenIdle()]);
  }

  /** Remember a fire-and-forget write until it settles, for `whenIdle()`. */
  private track(write: Promise<unknown>): void {
    this.pendingWrites.add(write);
    void write.finally(() => this.pendingWrites.delete(write));
  }

  /**
   * True while a fire-and-forget write of this manager is pending, or its decay scheduler or dream engine runs.
   * @internal
   */
  hasBackgroundWork(): boolean {
    return (
      this.pendingWrites.size > 0 ||
      (this._decayScheduler?.isRunning() ?? false) ||
      (this._dreamEngine?.isRunning() ?? false)
    );
  }

  stop(): void {
    if (this._decayScheduler) {
      this._decayScheduler.stop();
    }
    if (this._dreamEngine) {
      this._dreamEngine.stop();
    }
    this.emit('manager:stopped');
  }
}
