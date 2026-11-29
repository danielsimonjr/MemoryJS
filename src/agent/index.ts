/**
 * Agent Module - Barrel Export
 *
 * Central export point for agent memory management components.
 *
 * @module agent
 */

export {
  AccessTracker,
  type AccessStats,
  type AccessTrackerConfig,
  type AccessContext,
} from './AccessTracker.js';

export {
  DecayEngine,
  type DecayEngineConfig,
  type DecayOperationOptions,
  type ReinforcementOptions,
  type DecayResult,
  type ForgetOptions,
  type ForgetResult,
} from './DecayEngine.js';

export {
  DecayScheduler,
  type DecaySchedulerConfig,
  type DecayCycleResult,
} from './DecayScheduler.js';

export {
  WorkingMemoryManager,
  type WorkingMemoryConfig,
  type SessionMemoryFilter,
  type PromotionMarkOptions,
  type PromotionCriteria,
  type PromotionResult,
  type ConfirmationResult,
} from './WorkingMemoryManager.js';

export {
  SessionManager,
  type SessionConfig,
  type StartSessionOptions,
  type SessionHistoryOptions,
  type EndSessionResult,
} from './SessionManager.js';

export {
  SessionQueryBuilder,
  type SessionSearchOptions,
  type EntityWithContext,
  type SearchFunction,
} from './SessionQueryBuilder.js';

export {
  EpisodicMemoryManager,
  EpisodicRelations,
  type EpisodicMemoryConfig,
  type CreateEpisodeOptions,
  type TimelineOptions,
} from './EpisodicMemoryManager.js';

export {
  ProspectiveMemoryManager,
  type ProspectiveMemoryConfig,
  type ProcedureInvoker,
  type PredicateEvaluator,
  type ScheduleOptions,
} from './ProspectiveMemoryManager.js';

export {
  FailureManager,
  type FailureManagerConfig,
  type FailureInput,
  type FailureEntityOptions,
  type LookupOptions as FailureLookupOptions,
  type GetAllOptions as FailureGetAllOptions,
} from './FailureManager.js';

export {
  applyGuardedEdit,
  noteHelped,
  retire,
  GuardedEditError,
  type GuardedChange,
  type GuardedEditContext,
  type GuardedEditErrorCode,
  type GuardedEditResult,
  type GuardedScalarField,
} from './GuardedComponentEdit.js';

export {
  PlanManager,
  type PlanManagerConfig,
  type CreatePlanOptions,
  type PushSubGoalOptions,
  type ListPlansOptions,
} from './PlanManager.js';

export {
  // Renamed from `ReflectionManager` (collided with `src/search/ReflectionManager`,
  // which made both names ambiguous — and therefore silently excluded — at the
  // package root under ESM `export *` semantics).
  AgentReflectionManager,
  // Back-compat alias (pre-rename public name; same binding, so not ambiguous).
  AgentReflectionManager as ReflectionMemoryManager,
  type ArchiveReflectionResult,
  type ReflectionManagerConfig as ReflectionMemoryManagerConfig,
  type ReflectionInput,
  type ReflectionEntityOptions,
  type ListReflectionsOptions,
  type RelevanceOptions,
} from './AgentReflectionManager.js';

export {
  ConsolidationPipeline,
  ProspectivePromotionStage,
  ReflectionStage,
  type ConsolidationPipelineConfig,
  type PipelineStage,
  type ReflectionStageConfig,
  type StageResult,
} from './ConsolidationPipeline.js';

export {
  SummarizationService,
  LLMSummarizationProvider,
  type ISummarizationProvider,
  type SummarizationConfig,
  type SummarizationServiceOptions,
  type GroupingResult,
} from './SummarizationService.js';

export { PatternDetector } from './PatternDetector.js';

export {
  RuleEvaluator,
  // Renamed from `Rule` (collided with ExperienceExtractor's textual `Rule`).
  type EvaluatorRule,
} from './RuleEvaluator.js';

export {
  SalienceEngine,
  type SalienceEngineConfig,
} from './SalienceEngine.js';

export {
  ContextWindowManager,
  type ContextWindowManagerConfig,
  type PrioritizeOptions,
  type SpilloverResult,
  type WakeUpOptions,
  type WakeUpResult,
} from './ContextWindowManager.js';

export {
  MemoryFormatter,
  type MemoryFormatterConfig,
} from './MemoryFormatter.js';

export {
  MultiAgentMemoryManager,
  type MultiAgentConfig,
} from './MultiAgentMemoryManager.js';

export {
  ConflictResolver,
  type ConflictResolverConfig,
  type ResolutionResult,
} from './ConflictResolver.js';

export {
  SessionCheckpointManager,
  type SessionCheckpointData,
  SESSION_CHECKPOINT_ENTITY_TYPE,
  HAS_CHECKPOINT_RELATION,
  SNAPSHOTS_RELATION,
  migrateLegacySessionCheckpoints,
  decodeLegacyCheckpoint,
} from './SessionCheckpoint.js';

export {
  AgentMemoryManager,
  type CreateMemoryOptions,
  type RetrieveContextOptions,
} from './AgentMemoryManager.js';

export {
  CollaborativeSynthesis,
  type CollaborativeSynthesisConfig,
  type SynthesisResult,
} from './CollaborativeSynthesis.js';

export {
  type AgentMemoryConfig,
  loadConfigFromEnv,
  mergeConfig,
  validateConfig,
} from './AgentMemoryConfig.js';

// v1.7.0 Features
export {
  ArtifactManager,
} from './ArtifactManager.js';

export {
  type IDistillationPolicy,
  type DistilledMemory,
  type DistillationConfig,
  NoOpDistillationPolicy,
  DefaultDistillationPolicy,
  CompositeDistillationPolicy,
} from './DistillationPolicy.js';

export {
  DistillationPipeline,
  type DistillationStats,
  type DistillationResult,
} from './DistillationPipeline.js';

export {
  type AgentRole,
  type RoleProfile,
  getRoleProfile,
  listRoleProfiles,
  resolveRoleProfile,
  createCustomProfile,
} from './RoleProfiles.js';

export {
  EntropyFilterStage,
  computeEntropy,
  passesEntropyFilter,
  type EntropyFilterConfig,
  LowEntropyContentError,
} from './EntropyFilter.js';

export {
  FailureDistillation,
  type FailureDistillationResult,
  type FailureDistillationConfig,
} from './FailureDistillation.js';

export {
  CognitiveLoadAnalyzer,
  type CognitiveLoadConfig,
} from './CognitiveLoadAnalyzer.js';

export {
  VisibilityResolver,
} from './VisibilityResolver.js';

export {
  ConsolidationScheduler,
  type ConsolidationSchedulerConfig,
  type ConsolidationCycleResult,
} from './ConsolidationScheduler.js';

export {
  DreamEngine,
  type DreamEngineConfig,
  type DreamPhaseConfig,
  type DreamEngineCallbacks,
  type DreamPhaseResult,
  type DreamCycleResult,
} from './DreamEngine.js';

export {
  ProfileManager,
  type ProfileResponse,
  type ProfileManagerConfig,
  type ProfileOptions,
} from './ProfileManager.js';

export {
  ObserverPipeline,
  type ObservationScore,
  type ObserverPipelineOptions,
  type ObserverPipelineStats,
} from './ObserverPipeline.js';

export {
  WorkThreadManager,
  migrateLegacyWorkThreads,
  decodeLegacyWorkThread,
  WORK_THREAD_ENTITY_TYPE,
  CHILD_OF_RELATION,
  BLOCKED_BY_RELATION,
  type WorkThread,
  type WorkThreadStatus,
  type WorkThreadFilter,
  type CreateWorkThreadOptions,
} from './WorkThreadManager.js';

export {
  ContextProfileManager,
  type ContextProfile,
  type ProfileConfig,
} from './ContextProfileManager.js';

export {
  MemoryEngine,
  type MemoryEngineConfig,
  type AddTurnOptions,
  type AddTurnResult,
  type DedupTier,
  type DuplicateCheckResult,
  type MemoryEngineEventName,
} from './MemoryEngine.js';

export {
  ImportanceScorer,
  type ImportanceScorerConfig,
  type ScoreOptions,
} from './ImportanceScorer.js';

export type {
  IMemoryBackend,
  MemoryTurn,
  WeightedTurn,
  GetWeightedOptions,
} from './MemoryBackend.js';
export { InMemoryBackend } from './InMemoryBackend.js';
export { SQLiteBackend, type SQLiteBackendOptions } from './SQLiteBackend.js';

export {
  MemoryValidator,
  type MemoryValidatorConfig,
  type MemoryValidationResult,
  type MemoryValidationIssue,
  // Renamed from `Contradiction` (ContradictionDetector's public v1.8 shape keeps the name).
  type MemoryContradiction,
  type MemoryContradiction as MemoryValidatorContradiction,
} from './MemoryValidator.js';

export {
  TrajectoryCompressor,
  type TrajectoryCompressorConfig,
  type DistillOptions,
  type CompressedMemory,
  type Granularity,
  type RedundancyGroup,
  type TrajectoryMergeStrategy,
} from './TrajectoryCompressor.js';

export {
  ExperienceExtractor,
  type ExperienceExtractorConfig,
  type Trajectory,
  type Action,
  type Outcome,
  type Rule,
  type HeuristicGuideline,
  type DecisionRule,
  type ClusterMethod,
  type TrajectoryCluster,
  type ExperienceType,
  type Experience,
} from './ExperienceExtractor.js';

// η.5.5.d Collaboration audit enforcer
export {
  CollaborationAuditEnforcer,
  type AttributionMode,
  type CollaborationAuditEnforcerOptions,
} from './collaboration/CollaborationAuditEnforcer.js';

// 3B.5 Active Retrieval
export {
  QueryRewriter,
  ActiveRetrievalController,
  type RewriteResult,
  type RetrievalContext,
  type RetrievalDecision,
  type RetrievalRound,
  type AdaptiveResult,
  type ActiveRetrievalConfig,
} from './retrieval/index.js';

// 3B.7 World Model
export {
  WorldStateSnapshot,
  WorldModelManager,
  type WorldStateEntity,
  type WorldStateChange,
  type WorldModelManagerOptions,
} from './world/index.js';

// 3B.4 Procedural Memory
export {
  ProcedureManager,
  ProcedureStore,
  StepSequencer,
  decodeProcedure,
  migrateLegacyProcedures,
  PROCEDURE_ENTITY_TYPE,
  PROCEDURE_NAME_ENTITY_TYPE,
  type ProcedureManagerConfig,
} from './procedural/index.js';
export {
  ProceduralGraph,
  ProceduralGraphManager,
  ProceduralGraphSession,
  ProceduralGraphEvolution,
  InMemoryProceduralGraphBacking,
  JsonlProceduralGraphBacking,
  SqliteProceduralGraphBacking,
  createProceduralGraphBacking,
  procedureToGraphInput,
  parseEditSet,
  parseSnapshot,
  prepareCandidate,
  validateSnapshot,
  applyCyclePolicy,
  PG_BUILT_IN_RELATIONS,
  PG_LIMITS,
  PGNodeSchema,
  PGEdgeSchema,
  PGSnapshotSchema,
  PGEditSetSchema,
  graphDigest,
  toolCatalogHash,
  evaluationFingerprint,
  storageKey as pgStorageKey,
  canonicalJson as pgCanonicalJson,
  sha256Hex as pgSha256Hex,
  serializeLocalContext,
  serializeFullGraph,
  serializeGraphJson,
  adaptLLMProvider,
  completeWithBudget,
  tokenTail,
  concatTrajectories,
  generateGuidance,
  localizeForGuidance,
  buildRefinerPrompt,
  serializeRejections,
  proposeEdits,
  renderTemplate as pgRenderTemplate,
  withDataHandlingNote,
  DATA_HANDLING_NOTE,
  GUIDANCE_PROMPT_TEMPLATE,
  REFINER_PROMPT_TEMPLATE,
  FULL_GRAPH_CONTEXT_DESC,
  FULL_GRAPH_SOURCE,
  LOCAL_GRAPH_CONTEXT_DESC,
  LOCAL_GRAPH_SOURCE,
} from './procedural/index.js';
export type {
  ProceduralGraphManagerConfig,
  PGPolicy,
  PGGraphStats,
  PGEvolutionOptions,
  PGEvolutionResult,
  PGEvolutionStopReason,
  PGEvolutionDependencies,
  PGSessionOptions,
  PGRefinerInput,
  PGCommitInput,
  PGCommitResult,
  IProceduralGraphBacking,
  PGValidatorOptions,
  PGCompletionProvider,
  PGTokenizer,
  PGSerializerStyle,
} from './procedural/index.js';

// 3B.6 Causal Reasoning
export {
  CausalReasoner,
  DEFAULT_CAUSAL_RELATION_TYPES,
  type CausalRelationType,
  type CausalChain,
  type CausalCycle,
  type CausalReasonerConfig,
} from './causal/index.js';

// ==================== v2.1.0 — Phase 3 + 3B.8 + Tool Affordance ====================

// Phase 3B.8 — Heuristic Guidelines (storage-backed)
export {
  HeuristicManager,
  type AddHeuristicOptions,
  type HeuristicMatch,
  type HeuristicConflict,
  type HeuristicUpdateResult,
} from './HeuristicManager.js';

// Phase 3 — `do_not_remember` exclusion rules
export {
  ExclusionManager,
  type AddExclusionRuleInput,
  type ExclusionCheckResult,
} from './ExclusionManager.js';

// Phase 3 — Decision Rationale (runtime-queryable ADR memory)
export {
  DecisionManager,
  type DecisionInput,
  type DecisionEntityOptions,
  type AcceptDecisionResult,
  type RejectDecisionResult,
  type SupersedeDecisionResult,
  type ListDecisionsOptions,
} from './DecisionManager.js';

// Phase 3 — Project Context (structured per-projectId knowledge)
export {
  ProjectContextManager,
  type ProjectContextManagerConfig,
  type ProjectContextUpsertInput,
  type ForContextOptions,
} from './ProjectContextManager.js';

// Cross-entity observation dedup (read-only)
export {
  ObservationDedupManager,
  type DuplicateObservationOccurrence,
  type DuplicateObservationGroup,
  type ObservationDedupFilter,
  type ObservationDedupManagerConfig,
} from './ObservationDedupManager.js';

// Tool Affordance (catalog Type 8) — memory type
export {
  ToolAffordanceManager,
  type ToolAffordanceManagerConfig,
  type RecordOutcomeInput,
  type ToolAffordanceStats,
  type SuggestToolOptions,
  type ToolSuggestion,
} from './ToolAffordanceManager.js';

// Tool Affordance — producer pipeline (canonical caller for the manager)
export {
  ToolCallObserver,
  type ToolCallEvent,
} from './ToolCallObserver.js';

// Re-export the v2.1.0 ObservationDedupReportStage from ConsolidationPipeline.ts
export {
  ObservationDedupReportStage,
  HeuristicExtractionStage,
  type ObservationDedupReportStageConfig,
  type HeuristicExtractionStageConfig,
} from './ConsolidationPipeline.js';

// η.6.1 Role-Based Access Control
export {
  DEFAULT_PERMISSION_MATRIX,
  permissionsForRole,
  RoleAssignmentStore,
  RbacMiddleware,
  type Role,
  type Permission,
  type ResourceType,
  type RoleAssignment,
  type RbacPolicy,
  type PermissionMatrix,
  type PermissionMatrixRow,
  type ResourcePermissionOverrides,
  type RoleAssignmentStoreOptions,
  type RbacMiddlewareOptions,
} from './rbac/index.js';

// Reconstructive (MRAgent-style) associative memory — "Memory is Reconstructed,
// Not Retrieved": Cue–Tag–Content graph + active multi-step reconstruction.
export {
  CueTagContentGraph,
  normalizeKey,
  MemoryToolkit,
  type EventKeywords,
  MemoryDistiller,
  extractJson,
  MemoryReconstructor,
  ReconstructiveMemory,
  type ReconstructiveMemoryConfig,
  MemoryGraphBridge,
  TOPIC_SUMMARIZES,
  type ReconstructiveBacking,
  type BridgePersistResult,
} from './reconstruction/index.js';

// R3 — Relation-level consolidation with corrective feedback (Janitor pattern)
export {
  RelationConsolidator,
  RelationConsolidationStage,
  normalizeRelationType,
  relationKey,
  type RelationConsolidatorRelationOps,
  type RelationConsolidatorEntityOps,
  type RelationEmbeddingProvider,
  type RelationConsolidatorThresholds,
  type RelationConsolidatorOptions,
  type RelationAnalyzeOptions,
  type RelationConsolidateOptions,
  type ExactDuplicateGroup,
  type InverseDuplicatePair,
  type SemanticDuplicateGroup,
  type RelationVerdict,
  type ConsolidationFeedback,
  type RelationConsolidationReport,
  type RelationConsolidationResult,
  type RelationConsolidationStageConfig,
} from './RelationConsolidator.js';

// R1 Event Reification — n-ary "triangle" model with first-class event hubs
export {
  EventManager,
  eventEntityName,
  EVENT_ENTITY_TYPE,
  EVENT_STUB_ENTITY_TYPE,
  EVENT_TAG,
  FLOW_TAG_PREFIX,
  ACTOR_OF_RELATION,
  TARGETED_RELATION,
  OCCURRED_IN_RELATION,
  PARTICIPANT_IN_RELATION,
  type EventManagerConfig,
} from './events/index.js';

// ==================== Recursa — Phase 1 (skills, instruction sets, knowledge repository) ====================

export * from './skills/index.js';
export * from './knowledge/index.js';

// ==================== Recursa — Phase 2 (harness support) ====================
export * from './harness/index.js';

// ==================== Recursa — Phase 3 (evaluation + knowledge context) ====================
export * from './evaluation/index.js';
export * from './knowledgeContext.js';

// ==================== Recursa — Phase 4 (leaf learner) ====================
export * from './learning/index.js';

// Recursa — Phase 5 (recursive learner + bootstrapping)
export * from './bootstrap/index.js';
