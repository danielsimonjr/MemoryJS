/**
 * Agent Memory Type Definitions
 *
 * Extended type definitions for AI agent memory systems.
 * Provides interfaces for working, episodic, and semantic memory
 * with lifecycle management and multi-agent support.
 *
 * @module types/agent-memory
 */

import type { Entity } from './types.js';
import type {
  CoverageEntity,
  InstructionSetEntity,
  KnowledgeRevisionEntity,
  KnowledgeSnapshotEntity,
  NavigationNodeEntity,
  SkillEntity,
} from './skills.js';
import type { LearningTraceEntity, TaskEntity } from './learning.js';

// ==================== Context Profiles ====================

/**
 * Named context profiles that tune retrieval strategy based on task type.
 *
 * S10: definition lives here (types layer) because both this module and
 * `agent/ContextProfileManager.ts` reference it; the manager re-exports it
 * from its original location for backwards compatibility.
 *
 * - default: Balanced weights for general use
 * - planning: Optimizes for decisions, patterns, and semantic knowledge
 * - incident: Optimizes for recency and errors/failures
 * - handoff: Optimizes for session continuity and context
 * - review: Balanced with high context weight for retrospectives
 * - lookup: For short factual questions (who, which, when, where)
 * - synthesis: For why and how questions
 * - auto: Automatically inferred from query text
 */
export type ContextProfile =
  | 'default'
  | 'planning'
  | 'incident'
  | 'handoff'
  | 'review'
  | 'lookup'
  | 'synthesis'
  | 'auto';

// ==================== Role Profiles (S10 — relocated from src/agent) ====================
// Definitions live here because `AgentMetadata.roleProfile` (this module)
// references them and the types layer must stay a leaf. The original agent
// modules (`SalienceEngine.ts`, `ContextWindowManager.ts`, `RoleProfiles.ts`)
// re-export them for backwards compatibility.

/**
 * Configuration options for SalienceEngine.
 * All weights should sum to ~1.0 for normalized scores.
 */
export interface SalienceEngineConfig {
  /** Weight for base importance (default: 0.25) */
  importanceWeight?: number;
  /** Weight for recency boost (default: 0.25) */
  recencyWeight?: number;
  /** Weight for frequency boost (default: 0.2) */
  frequencyWeight?: number;
  /** Weight for context relevance (default: 0.2) */
  contextWeight?: number;
  /** Weight for novelty bonus (default: 0.1) */
  noveltyWeight?: number;
  /** Recency decay hours (default: 24) */
  recencyDecayHours?: number;
  /** Boost factor for session match (default: 1.0) */
  sessionBoostFactor?: number;
  /** Boost factor for recent entities (default: 0.7) */
  recentEntityBoostFactor?: number;
  /** Enable TF-IDF similarity for task/query matching (default: true) */
  useSemanticSimilarity?: boolean;
  /** Threshold for observation uniqueness (default: 0.5) */
  uniquenessThreshold?: number;
  /**
   * Weight given to freshness penalty when scoring salience (default: 0.15).
   * A higher value makes stale/expired entities rank lower.
   * The freshness factor is subtracted from the final score proportionally.
   */
  freshnessWeight?: number;
  /**
   * Weight for graph connectivity boost (default: 0 = disabled).
   * The connectivity signal is an entity's relation degree normalized
   * by the maximum degree in the graph, in [0, 1]. With the default
   * weight of 0 the signal is never computed and scores are unchanged.
   */
  connectivityWeight?: number;
}

/**
 * Configuration for the context window manager.
 */
export interface ContextWindowManagerConfig {
  /** Default maximum tokens (default: 4000) */
  defaultMaxTokens?: number;
  /** Token estimation multiplier (default: 1.3, roughly words to tokens) */
  tokenMultiplier?: number;
  /** Reserve buffer for system/formatting (default: 100) */
  reserveBuffer?: number;
  /** Maximum entities to consider (default: 1000) */
  maxEntitiesToConsider?: number;
  /** Budget percentage for working memory (default: 0.3 = 30%) */
  workingBudgetPct?: number;
  /** Budget percentage for episodic memory (default: 0.3 = 30%) */
  episodicBudgetPct?: number;
  /** Budget percentage for semantic memory (default: 0.4 = 40%) */
  semanticBudgetPct?: number;
  /** Number of recent sessions to include for episodic (default: 3) */
  recentSessionCount?: number;
  /** Similarity threshold for diversity enforcement (default: 0.8) */
  diversityThreshold?: number;
  /** Enable diversity enforcement (default: true) */
  enforceDiversity?: boolean;
  /** Maximum `[evicted]` lines appended by wakeUp / retrieveForContext when an eviction index is set (default: 5) */
  maxEvictionLines?: number;
}

/**
 * Role identifier for built-in agent profiles.
 */
export type AgentRole =
  | 'planner'
  | 'executor'
  | 'researcher'
  | 'reviewer'
  | 'default';

/**
 * A role profile encapsulates salience weight overrides and context window
 * budget percentages optimised for a specific agent role.
 */
export interface RoleProfile {
  /** Unique role identifier */
  role: AgentRole;
  /** Human-readable label */
  label: string;
  /** Salience engine weight overrides for this role */
  salienceConfig: SalienceEngineConfig;
  /** Context window budget overrides for this role */
  contextConfig: ContextWindowManagerConfig;
}

// ==================== Memory Classification Types ====================

/**
 * Classification of memory types based on cognitive patterns.
 * - working: Short-term, session-scoped, TTL-based
 * - episodic: Conversation history, events, experiences
 * - semantic: Long-term facts, concepts, knowledge
 * - procedural: Skills, patterns, procedures (3B.4)
 * - prospective: Intentions-to-act at a future time / event (Phase 1)
 * - failure: Structured pre-task failure lookup (Phase 2 Sprint 4)
 * - plan: Hierarchical goal trees (Phase 2 Sprint 5)
 * - reflection: Derived pattern + trajectory insights (Phase 2 Sprint 8)
 */

/**
 * Single source of truth for the set of memory-type slots. `MemoryType`
 * is derived from this tuple, and runtime guards (`isAgentEntity`) check
 * membership against it — so adding a slot here updates the type, the
 * guard, and every drift-guard test in one edit. Previously the union
 * and the `isAgentEntity` allowlist were hand-maintained separately and
 * fell out of sync twice ('plan', 'reflection').
 */
export const MEMORY_TYPES = [
  'working',
  'episodic',
  'semantic',
  'procedural',
  'prospective',
  'failure',
  'plan',
  'reflection',
  'heuristic',
  'exclusion',
  'decision',
  'project_context',
  'tool_affordance',
  'skill',
  'instruction_set',
  'knowledge_snapshot',
  'knowledge_revision',
  'navigation_node',
  'coverage',
  'task',
  'learning_trace',
] as const;

/**
 * Kind of agent memory. The values come from `MEMORY_TYPES`.
 */
export type MemoryType = (typeof MEMORY_TYPES)[number];

/**
 * Classification of memory access frequency.
 * Used for decay calculations and retrieval ranking.
 */
export type AccessPattern = 'frequent' | 'occasional' | 'rare';

/**
 * Memory visibility for multi-agent scenarios.
 * - private: Only owning agent can access
 * - team: Agents in the same team can access
 * - org: Agents in the same organisation can access
 * - shared: Any registered agent can access
 * - public: All agents can access
 */
export type MemoryVisibility = 'private' | 'team' | 'org' | 'shared' | 'public';

/**
 * How a memory was acquired.
 * - observed: Directly perceived/received
 * - inferred: Derived through reasoning
 * - told: Communicated by another agent
 * - consolidated: Created by merging other memories
 */
export type MemoryAcquisitionMethod = 'observed' | 'inferred' | 'told' | 'consolidated';

/**
 * Trust-hierarchy mixin (Phase 2 Sprint 6, Catalog Type 12 — Provenance).
 *
 * Categorical complement to the numeric `MemorySource.reliability` /
 * `AgentEntity.confidence` / `AgentMetadata.trustLevel` scores. The
 * catalog frames trust as a discriminated label so conflict-resolution
 * ordering is explicit ("user-authored beats tool-verified regardless
 * of recency") rather than a scalar comparison that hides the *kind*
 * of trust.
 *
 * Ordering: `ground-truth` > `verified` > `inferred` > `unverified`.
 * - **ground-truth**: user-authored or tool-verified at acquisition
 * - **verified**: confirmed by a second source / observation
 * - **inferred**: agent inference, not externally confirmed
 * - **unverified**: imported / low-confidence / unknown
 */
export type TrustLevel = 'ground-truth' | 'verified' | 'inferred' | 'unverified';

/**
 * Numeric ordering for `TrustLevel` — higher = more trustworthy.
 *
 * **Prefer `compareTrustLevel`** for ordering decisions; the numeric
 * values here are an implementation detail of the comparator and may
 * change. Exposed for tests and the comparator itself, not as a
 * stable public API for client comparisons.
 *
 * @internal
 */
export const TRUST_LEVEL_ORDER: Record<TrustLevel, number> = {
  'ground-truth': 4,
  verified: 3,
  inferred: 2,
  unverified: 1,
};

/**
 * Standard sort comparator. Negative → a < b; 0 → equal; positive → a > b.
 */
export function compareTrustLevel(a: TrustLevel, b: TrustLevel): number {
  return TRUST_LEVEL_ORDER[a] - TRUST_LEVEL_ORDER[b];
}

/**
 * Per-method reliability thresholds for `inferTrustLevel`. Exported so
 * deployments that disagree with the conservative defaults (e.g. a
 * stricter compliance environment requiring `reliability ≥ 0.95` for
 * `'verified'`) can override without forking the library — pass a
 * spread-merged object to a wrapping `inferTrustLevel`-with-thresholds
 * caller.
 *
 * The thresholds split the bucket *one tier up*; below the threshold,
 * the method's lower-tier label is returned (see `inferTrustLevel`).
 */
export const DEFAULT_TRUST_THRESHOLDS = {
  /** `'told'` ≥ this → `'ground-truth'`; lower → `'verified'`. */
  told: 0.9,
  /** `'observed'` ≥ this → `'verified'`; lower → `'inferred'`. */
  observed: 0.8,
  /** `'consolidated'` ≥ this → `'verified'`; lower → `'inferred'`. */
  consolidated: 0.7,
} as const;

/**
 * Backfill mapping from existing `MemorySource` fields (method + reliability)
 * to a `TrustLevel`. Explicit `source.trustLevel` takes precedence.
 *
 * Mapping rules (precedence top-down):
 * - explicit `source.trustLevel` → return as-is
 * - reliability is `NaN` / not a finite number → 'unverified' (defensive;
 *   `>=` with `NaN` would silently coerce to a *lower* bucket if not caught)
 * - `method: 'told'` + reliability ≥ 0.9 → 'ground-truth' (user/tool told us)
 * - `method: 'told'` (lower reliability) → 'verified'
 * - `method: 'observed'` + reliability ≥ 0.8 → 'verified'
 * - `method: 'observed'` (lower) → 'inferred'
 * - `method: 'consolidated'` + reliability ≥ 0.7 → 'verified'
 * - `method: 'consolidated'` (lower) → 'inferred'
 * - `method: 'inferred'` → 'inferred' (regardless of reliability)
 * - undefined source → 'unverified'
 *
 * `inferTrustLevel(undefined) === 'unverified'` is the **designed**
 * total-function contract, not a bug — missing source is a defined
 * input value.
 *
 * Thresholds come from `DEFAULT_TRUST_THRESHOLDS`; tune per-deployment
 * by either setting `source.trustLevel` explicitly at write time or
 * wrapping this function with custom thresholds.
 */
export function inferTrustLevel(source: MemorySource | undefined): TrustLevel {
  if (!source) return 'unverified';
  if (source.trustLevel) return source.trustLevel;
  const r = source.reliability;
  if (typeof r !== 'number' || !Number.isFinite(r)) return 'unverified';
  switch (source.method) {
    case 'told':
      return r >= DEFAULT_TRUST_THRESHOLDS.told ? 'ground-truth' : 'verified';
    case 'observed':
      return r >= DEFAULT_TRUST_THRESHOLDS.observed ? 'verified' : 'inferred';
    case 'consolidated':
      return r >= DEFAULT_TRUST_THRESHOLDS.consolidated ? 'verified' : 'inferred';
    case 'inferred':
      return 'inferred';
    default:
      return 'unverified';
  }
}

/**
 * Session lifecycle status.
 * - active: Session is currently in progress
 * - completed: Session ended normally
 * - abandoned: Session ended without proper closure
 */
export type SessionStatus = 'active' | 'completed' | 'abandoned' | 'suspended';

/**
 * Outcome of a completed session.
 * - success: Session achieved its goal
 * - failure: Session failed to achieve its goal
 * - partial: Session partially achieved its goal
 * - unknown: Session outcome could not be determined
 */
export type SessionOutcome = 'success' | 'failure' | 'partial' | 'unknown';

/**
 * Temporal focus for salience calculation.
 */
export type TemporalFocus = 'recent' | 'historical' | 'balanced';

/**
 * Strategy for resolving conflicts between memories from different agents.
 * - most_recent: Use the memory with most recent lastModified
 * - highest_confidence: Use the memory with highest confidence score
 * - most_confirmations: Use the memory with most confirmations
 * - trusted_agent: Use the memory from agent with highest trustLevel
 * - trust_level: Use the memory with highest categorical `TrustLevel`
 *   (ground-truth > verified > inferred > unverified); recency tiebreak
 * - merge_all: Combine observations from all conflicting memories
 */
export type ConflictStrategy =
  | 'most_recent'
  | 'highest_confidence'
  | 'most_confirmations'
  | 'trusted_agent'
  | 'trust_level'
  | 'merge_all';

/**
 * Information about a detected memory conflict.
 */
export interface ConflictInfo {
  /** Primary memory in the conflict */
  primaryMemory: string;
  /** Conflicting memory names */
  conflictingMemories: string[];
  /** How conflict was detected */
  detectionMethod: 'similarity' | 'negation' | 'manual';
  /** Similarity score between memories (0-1) */
  similarityScore?: number;
  /** Suggested resolution strategy */
  suggestedStrategy: ConflictStrategy;
  /** Timestamp when conflict was detected */
  detectedAt: string;
}

// ==================== Memory Source Types ====================

/**
 * Source tracking for observation provenance.
 *
 * Tracks how an observation was acquired:
 * - user_input: Directly from user conversation
 * - agent_inference: Derived by agent reasoning
 * - external_api: Retrieved from external service
 * - consolidation: Created by summarizing other observations
 */
export interface ObservationSource {
  /** How the observation was acquired */
  type: 'user_input' | 'agent_inference' | 'external_api' | 'consolidation';
  /** Agent that created this observation */
  agentId?: string;
  /** Session during which observation was created */
  sessionId?: string;
  /** Original user input if transformed */
  rawInput?: string;
}

/**
 * Provenance tracking for memory origin.
 *
 * Tracks the complete lineage of a memory:
 * - Which agent created it
 * - When it was created
 * - How it was acquired
 * - How reliable it is
 * - What it was derived from (if consolidated)
 *
 * @example
 * ```typescript
 * const source: MemorySource = {
 *   agentId: 'travel_assistant',
 *   timestamp: '2024-01-15T10:30:00Z',
 *   method: 'observed',
 *   reliability: 0.95
 * };
 * ```
 */
export interface MemorySource {
  /** ID of the agent that created this memory */
  agentId: string;
  /** ISO 8601 timestamp when memory was created */
  timestamp: string;
  /** How the memory was acquired */
  method: MemoryAcquisitionMethod;
  /** Trust/reliability score (0.0-1.0) */
  reliability: number;
  /**
   * Categorical trust label (Phase 2 Sprint 6). Optional — when absent,
   * `inferTrustLevel(source)` backfills from `method` + `reliability`.
   * Set explicitly to override the inferred default (e.g. user-authored
   * memories explicitly marked `'ground-truth'`).
   */
  trustLevel?: TrustLevel;
  /** Original entity ID if consolidated from another memory */
  originalEntityId?: string;
}

// ==================== Agent Entity Types ====================

/**
 * Extended entity interface for agent memory systems.
 *
 * Extends the base Entity with fields for:
 * - Memory classification (working/episodic/semantic/procedural)
 * - Session and task context
 * - Lifecycle management (TTL, promotion tracking)
 * - Access tracking (frequency, recency, patterns)
 * - Memory strength (confidence, confirmations, decay)
 * - Multi-agent support (ownership, visibility, provenance)
 *
 * @example
 * ```typescript
 * const memory: AgentEntity = {
 *   name: 'user_preference_budget_travel',
 *   entityType: 'preference',
 *   observations: ['User prefers budget travel options'],
 *   memoryType: 'working',
 *   sessionId: 'session_123',
 *   expiresAt: '2024-01-02T00:00:00Z',
 *   accessCount: 5,
 *   confidence: 0.9,
 *   confirmationCount: 2,
 *   visibility: 'private'
 * };
 * ```
 */
export interface AgentEntity extends Entity {
  // === Memory Classification ===
  /** Type of memory: working, episodic, semantic, or procedural */
  memoryType: MemoryType;

  // === Session & Context ===
  /** Session ID grouping related memories */
  sessionId?: string;
  /** Specific conversation identifier */
  conversationId?: string;
  /** Associated task or goal identifier */
  taskId?: string;

  // === Lifecycle Management ===
  /** ISO 8601 timestamp for auto-cleanup (working memory) */
  expiresAt?: string;
  /** Flag indicating temporary working memory */
  isWorkingMemory?: boolean;
  /** ISO 8601 timestamp when promoted to long-term */
  promotedAt?: string;
  /** Source session or entity ID if promoted */
  promotedFrom?: string;
  /** Flag indicating memory is marked for promotion consideration */
  markedForPromotion?: boolean;

  // === Access Tracking ===
  /** Total number of times this memory was retrieved */
  accessCount: number;
  /** ISO 8601 timestamp of most recent access */
  lastAccessedAt?: string;
  /** Classified access frequency pattern */
  accessPattern?: AccessPattern;

  // === Memory Strength ===
  /** Belief strength / certainty (0.0-1.0) */
  confidence: number;
  /** Number of times this memory was verified/reinforced */
  confirmationCount: number;
  /** Custom decay rate multiplier (default 1.0) */
  decayRate?: number;

  // === Multi-Agent ===
  /** Owning agent identifier */
  agentId?: string;
  /** Visibility level for multi-agent access */
  visibility: MemoryVisibility;
  /** Provenance tracking for memory origin */
  source?: MemorySource;

  // === η.5.5.b: Visibility hierarchy expansion ===

  /**
   * Optional role gate. When set, requesting agents whose
   * `AgentMetadata.role` is NOT in this list are denied access — even
   * if the visibility level would otherwise grant it. AND-combined with
   * the level check; this tightens, never widens.
   *
   * Free-form strings; aligns with the five built-in `RoleProfiles`
   * (`researcher`/`planner`/`executor`/`reviewer`/`coordinator`) but
   * accepts any caller-defined role.
   */
  allowedRoles?: string[];

  /**
   * ISO 8601 — memory becomes visible at this instant. Absent ⇒ visible
   * since creation. Evaluated FIRST in the resolver, before owner/level
   * rules: a memory whose `visibleFrom` is in the future is unreachable
   * even by its owner until then.
   */
  visibleFrom?: string;

  /**
   * ISO 8601 — memory stops being visible at this instant. Absent ⇒
   * visible indefinitely. Useful for shared drafts that should expire on
   * a known handoff date — the entity is still stored, just hidden after.
   */
  visibleUntil?: string;

  /**
   * Address (`e<n>`) of the InteractionLog record this entity was derived from;
   * consumed by the EvictionIndex hook in `ContextWindowManager` spillover.
   */
  interactionAddr?: string;
}

// ==================== Agent Observation Types ====================

/**
 * Extended observation with confidence, temporal validity, and provenance.
 *
 * Agent observations go beyond simple strings to include:
 * - Confidence scoring for belief strength
 * - Confirmation counting for verification tracking
 * - Contradiction references for conflicting information
 * - Temporal scoping for time-bounded facts
 * - Source provenance for audit trails
 * - Consolidation metadata for summarization tracking
 *
 * @example
 * ```typescript
 * const observation: AgentObservation = {
 *   content: 'User prefers budget travel under $100/night',
 *   confidence: 0.95,
 *   confirmationCount: 3,
 *   observedAt: '2024-01-15T10:30:00Z',
 *   source: { type: 'user_input', sessionId: 'session_123' },
 *   abstractionLevel: 0
 * };
 * ```
 */
export interface AgentObservation {
  /** The observation content text */
  content: string;

  // === Confidence & Verification ===
  /** Certainty level (0.0-1.0) */
  confidence: number;
  /** Number of times this observation was confirmed */
  confirmationCount: number;
  /** IDs of observations that contradict this one */
  contradictedBy?: string[];

  // === Temporal Context ===
  /** ISO 8601 timestamp when this was learned */
  observedAt: string;
  /** ISO 8601 timestamp when this fact becomes valid */
  validFrom?: string;
  /** ISO 8601 timestamp when this fact expires */
  validUntil?: string;

  // === Source Tracking ===
  /** Provenance information */
  source: ObservationSource;

  // === Consolidation ===
  /** IDs of observations this was summarized from */
  consolidatedFrom?: string[];
  /** Abstraction depth: 0=raw, 1=summarized, 2=generalized */
  abstractionLevel: number;
}

// ==================== Session Entity Types ====================

/**
 * Entity representing a conversation or task session.
 *
 * Sessions group working memories and provide context for:
 * - Memory scoping (all memories in a session)
 * - Consolidation triggers (end of session)
 * - Context continuity (linked sessions)
 * - Goal tracking (task metadata)
 *
 * @example
 * ```typescript
 * const session: SessionEntity = {
 *   name: 'session_trip_planning_2024_01_15',
 *   entityType: 'session',
 *   observations: ['Planning trip to Japan'],
 *   memoryType: 'episodic',
 *   status: 'active',
 *   startedAt: '2024-01-15T10:00:00Z',
 *   goalDescription: 'Help user plan a 2-week trip to Japan',
 *   taskType: 'travel_planning',
 *   memoryCount: 15,
 *   consolidatedCount: 0,
 *   accessCount: 0,
 *   confidence: 1.0,
 *   confirmationCount: 0,
 *   visibility: 'private'
 * };
 * ```
 */
export interface SessionEntity extends AgentEntity {
  /** Fixed entity type for sessions */
  entityType: 'session';
  /** Sessions are episodic memory */
  memoryType: 'episodic';

  // === Session Metadata ===
  /** ISO 8601 timestamp when session started */
  startedAt: string;
  /** ISO 8601 timestamp when session ended */
  endedAt?: string;
  /** Current session status */
  status: SessionStatus;

  // === Context ===
  /** Description of the session's goal or purpose */
  goalDescription?: string;
  /** Type of task being performed */
  taskType?: string;
  /** Detected user intent for the session */
  userIntent?: string;

  // === Statistics ===
  /** Count of memories created during this session */
  memoryCount: number;
  /** Count of memories promoted to long-term storage */
  consolidatedCount: number;

  // === Relationships ===
  /** ID of previous session if this is a continuation */
  previousSessionId?: string;
  /** IDs of related sessions */
  relatedSessionIds?: string[];

  // === Outcome ===
  /** Outcome of the session (set when session ends) */
  outcome?: SessionOutcome;
  /** Reasons for failure if outcome is 'failure' */
  failureCauses?: string[];
}

// ==================== Profile Entity Types ====================

/**
 * Entity representing an agent's profile with static and dynamic facts.
 *
 * Profile entities store persistent information about agents, users, or systems.
 * Observations are prefixed [static] for immutable facts or [dynamic] for
 * mutable facts that can change over time.
 *
 * @example
 * ```typescript
 * const profile: ProfileEntity = {
 *   name: 'profile-alice',
 *   entityType: 'profile',
 *   observations: [
 *     '[static] Name is Alice',
 *     '[dynamic] Current timezone is EST',
 *     '[dynamic] Prefers TypeScript'
 *   ],
 *   accessCount: 42,
 *   confidence: 0.95,
 *   confirmationCount: 5,
 *   visibility: 'private'
 * };
 * ```
 */
export interface ProfileEntity extends Entity {
  /** Fixed entity type for profiles */
  entityType: 'profile';
}

/**
 * Type guard to check if an entity is a ProfileEntity.
 *
 * @param entity - Entity to check
 * @returns True if entity has entityType='profile'
 *
 * @example
 * ```typescript
 * if (isProfileEntity(entity)) {
 *   console.log(entity.observations); // TypeScript knows this is ProfileEntity
 * }
 * ```
 */
export function isProfileEntity(entity: unknown): entity is ProfileEntity {
  if (!entity || typeof entity !== 'object') return false;
  const e = entity as Record<string, unknown>;
  return e.entityType === 'profile';
}

// ==================== Context Types ====================

/**
 * Context provided when recording a memory access.
 * Used to track how and why a memory was retrieved.
 */
export interface AccessContext {
  /** Session ID during which access occurred */
  sessionId?: string;
  /** Task ID associated with access */
  taskId?: string;
  /** Search query that triggered this access */
  queryContext?: string;
  /** How the memory was retrieved */
  retrievalMethod?: 'search' | 'direct' | 'traversal';
}

/**
 * Builder for constructing AccessContext objects.
 *
 * @example
 * ```typescript
 * const ctx = new AccessContextBuilder()
 *   .forSession('session_123')
 *   .withQuery('budget hotels')
 *   .viaSearch()
 *   .build();
 * ```
 */
export class AccessContextBuilder {
  private context: AccessContext = {};

  forSession(sessionId: string): this {
    this.context.sessionId = sessionId;
    return this;
  }

  forTask(taskId: string): this {
    this.context.taskId = taskId;
    return this;
  }

  withQuery(queryContext: string): this {
    this.context.queryContext = queryContext;
    return this;
  }

  viaSearch(): this {
    this.context.retrievalMethod = 'search';
    return this;
  }

  viaDirect(): this {
    this.context.retrievalMethod = 'direct';
    return this;
  }

  viaTraversal(): this {
    this.context.retrievalMethod = 'traversal';
    return this;
  }

  build(): AccessContext {
    return { ...this.context };
  }
}

/**
 * Context for salience calculation.
 *
 * @example
 * ```typescript
 * const context: SalienceContext = {
 *   currentTask: 'travel_booking',
 *   currentSession: 'session_123',
 *   queryText: 'hotel preferences',
 *   temporalFocus: 'recent',
 * };
 * ```
 */
export interface SalienceContext {
  /** Current task identifier */
  currentTask?: string;
  /** Current session identifier */
  currentSession?: string;
  /** Recently accessed entity names */
  recentEntities?: string[];
  /** Query text for relevance matching */
  queryText?: string;
  /** Inferred user intent */
  userIntent?: string;
  /** Temporal focus for scoring */
  temporalFocus?: TemporalFocus;
  /** Custom context fields */
  metadata?: Record<string, unknown>;
}

/**
 * Weights for salience calculation components.
 */
export interface SalienceWeights {
  importance: number;
  recency: number;
  frequency: number;
  context: number;
  novelty: number;
}

/**
 * Component breakdown of salience score.
 */
export interface SalienceComponents {
  /** Base importance after decay */
  baseImportance: number;
  /** Recency contribution */
  recencyBoost: number;
  /** Frequency contribution */
  frequencyBoost: number;
  /** Context relevance contribution */
  contextRelevance: number;
  /** Novelty contribution */
  noveltyBoost: number;
  /**
   * Graph connectivity contribution (relation degree normalized by max
   * degree). Optional for backwards compatibility; 0 when the
   * connectivity signal is disabled (connectivityWeight = 0).
   */
  connectivityBoost?: number;
}

/**
 * Entity with calculated salience score.
 *
 * @example
 * ```typescript
 * const scored = await engine.calculateSalience(entity, context);
 * console.log(`Score: ${scored.salienceScore}`);
 * console.log(`Recency: ${scored.components.recencyBoost}`);
 * ```
 */
export interface ScoredEntity {
  /** The entity being scored */
  entity: AgentEntity;
  /** Overall salience score (0-1) */
  salienceScore: number;
  /** Component breakdown */
  components: SalienceComponents;
}

// ==================== Working Memory Types ====================

/**
 * Options for creating working memory.
 *
 * @example
 * ```typescript
 * const options: WorkingMemoryOptions = {
 *   ttlHours: 48,
 *   taskId: 'trip_planning',
 *   importance: 7,
 *   confidence: 0.9,
 * };
 * ```
 */
export interface WorkingMemoryOptions {
  /** TTL in hours (default: 24) */
  ttlHours?: number;
  /** Enable auto-promotion when thresholds met */
  autoPromote?: boolean;
  /** Associated task ID */
  taskId?: string;
  /** Initial importance (0-10) */
  importance?: number;
  /** Initial confidence (0-1) */
  confidence?: number;
  /** Entity type (default: 'working_memory') */
  entityType?: string;
  /** Visibility for multi-agent scenarios */
  visibility?: MemoryVisibility;
  /** Agent ID for multi-agent scenarios */
  agentId?: string;
}

// ==================== Decay Types ====================

/**
 * Options for decay operations.
 *
 * @remarks
 * - halfLifeHours must be positive
 * - minImportance should be in range [0, 10]
 */
export interface DecayOptions {
  /** Override half-life in hours (must be > 0) */
  halfLifeHours?: number;
  /** Enable importance-based half-life modulation */
  importanceModulation?: boolean;
  /** Enable access frequency-based modulation */
  accessModulation?: boolean;
  /** Minimum importance floor (0-10) */
  minImportance?: number;
  /** Dry run - calculate but don't persist */
  dryRun?: boolean;
}

/**
 * Options for forgetting weak memories.
 *
 * @remarks
 * - effectiveImportanceThreshold is required and must be in range [0, 10]
 * - olderThanHours must be positive if specified
 */
export interface ForgetOptions {
  /** Threshold - forget memories with effective importance below this (required) */
  effectiveImportanceThreshold: number;
  /** Only forget memories older than this many hours */
  olderThanHours?: number;
  /** Tags that protect memories from forgetting */
  excludeTags?: string[];
  /** Preview mode - calculate but don't delete */
  dryRun?: boolean;
  /** Archive instead of hard delete */
  archive?: boolean;
}

/**
 * Result of batch decay operation.
 */
export interface DecayResult {
  /** Number of entities processed */
  entitiesProcessed: number;
  /** Average decay factor (0-1, higher = more decay) */
  averageDecay: number;
  /** Memories below warning threshold but not forgotten */
  memoriesAtRisk: number;
  /** Processing time in milliseconds */
  processingTimeMs: number;
}

/**
 * Result of forget operation.
 */
export interface ForgetResult {
  /** Number of memories forgotten */
  memoriesForgotten: number;
  /** Names of forgotten entities */
  forgottenNames: string[];
  /** Memories protected by tags */
  memoriesProtected: number;
  /** Memories too young to forget */
  memoriesTooYoung: number;
  /** Was this a dry run? */
  dryRun: boolean;
  /** Names that the governance policy kept: the sweep did not delete them. Present only when a policy denied one. */
  deniedByPolicy?: string[];
}

// ==================== Type Guards ====================

/**
 * Type guard to check if an entity is an AgentEntity.
 *
 * @param entity - Entity to check
 * @returns True if entity has AgentEntity required fields
 *
 * @example
 * ```typescript
 * if (isAgentEntity(entity)) {
 *   console.log(entity.memoryType); // TypeScript knows this exists
 * }
 * ```
 */
export function isAgentEntity(entity: unknown): entity is AgentEntity {
  if (!entity || typeof entity !== 'object') return false;
  const e = entity as Record<string, unknown>;
  return (
    typeof e.name === 'string' &&
    typeof e.entityType === 'string' &&
    typeof e.memoryType === 'string' &&
    (MEMORY_TYPES as readonly string[]).includes(e.memoryType) &&
    typeof e.accessCount === 'number' &&
    typeof e.confidence === 'number' &&
    typeof e.confirmationCount === 'number' &&
    typeof e.visibility === 'string' &&
    ['private', 'team', 'org', 'shared', 'public'].includes(e.visibility as string)
  );
}

/**
 * Type guard to check if an entity is a SessionEntity.
 *
 * @param entity - Entity to check
 * @returns True if entity is a session
 *
 * @example
 * ```typescript
 * if (isSessionEntity(entity)) {
 *   console.log(entity.status); // TypeScript knows this is SessionEntity
 * }
 * ```
 */
export function isSessionEntity(entity: unknown): entity is SessionEntity {
  if (!isAgentEntity(entity)) return false;
  const e = entity as AgentEntity;
  return (
    e.entityType === 'session' &&
    e.memoryType === 'episodic' &&
    typeof (e as SessionEntity).startedAt === 'string' &&
    typeof (e as SessionEntity).status === 'string' &&
    ['active', 'completed', 'abandoned', 'suspended'].includes((e as SessionEntity).status) &&
    typeof (e as SessionEntity).memoryCount === 'number' &&
    typeof (e as SessionEntity).consolidatedCount === 'number'
  );
}

/**
 * Type guard to check if an entity is working memory.
 */
export function isWorkingMemory(entity: unknown): entity is AgentEntity & { memoryType: 'working' } {
  return isAgentEntity(entity) && entity.memoryType === 'working';
}

/**
 * Type guard to check if an entity is episodic memory.
 */
export function isEpisodicMemory(entity: unknown): entity is AgentEntity & { memoryType: 'episodic' } {
  return isAgentEntity(entity) && entity.memoryType === 'episodic';
}

/**
 * Type guard to check if an entity is semantic memory.
 */
export function isSemanticMemory(entity: unknown): entity is AgentEntity & { memoryType: 'semantic' } {
  return isAgentEntity(entity) && entity.memoryType === 'semantic';
}

/**
 * Type guard to check if an entity is procedural memory.
 */
export function isProceduralMemory(entity: unknown): entity is AgentEntity & { memoryType: 'procedural' } {
  return isAgentEntity(entity) && entity.memoryType === 'procedural';
}

/** Kinds of record field that a record guard checks. */
type RecordFieldKind = 'string' | 'number' | 'object' | 'array' | 'optionalObject';

/**
 * Checks one field of a record against each record field kind.
 * Each check reads the field itself, so an `object` kind reads it twice:
 * once for the type test and once for the null test.
 */
const RECORD_FIELD_KIND_CHECK: Readonly<
  Record<RecordFieldKind, (record: Record<string, unknown>, field: string) => boolean>
> = {
  string: (record, field) => typeof record[field] === 'string',
  number: (record, field) => typeof record[field] === 'number',
  object: (record, field) => typeof record[field] === 'object' && record[field] !== null,
  array: (record, field) => Array.isArray(record[field]),
  optionalObject: (record, field) => {
    const value = record[field];
    return value === undefined || (typeof value === 'object' && value !== null && !Array.isArray(value));
  },
};

/**
 * Returns a type guard for agent entities that hold a memory record.
 * The value must pass `isAgentEntity` and have the given `memoryType`.
 * The record property `recordKey` must be a non-null object.
 * Each field in `fields` must match its declared kind. An `object` kind also accepts arrays.
 */
function recordGuard(
  memoryType: string,
  recordKey: string,
  fields: Readonly<Record<string, RecordFieldKind>>,
): (entity: unknown) => boolean {
  const checks = Object.entries(fields);
  return (entity: unknown): boolean => {
    if (!isAgentEntity(entity) || entity.memoryType !== memoryType) return false;
    const record: unknown = (entity as unknown as Record<string, unknown>)[recordKey];
    if (typeof record !== 'object' || record === null) return false;
    return checks.every(([field, kind]) => RECORD_FIELD_KIND_CHECK[kind](record as Record<string, unknown>, field));
  };
}

// ==================== Prospective Memory Types ====================

// ---- Branded primitives ----

/**
 * Branded ISO 8601 datetime string. Use `toIsoDateTime()` to construct;
 * this prevents accidentally storing a non-parseable string in a
 * timestamp field. Compatible with plain `string` consumption (read
 * paths can pass it where `string` is expected without a cast).
 */
export type IsoDateTime = string & { readonly __iso: unique symbol };

/**
 * Parse / brand a value as `IsoDateTime`. Throws on invalid input.
 */
export function toIsoDateTime(value: Date | string): IsoDateTime {
  const s = typeof value === 'string' ? value : value.toISOString();
  if (Number.isNaN(new Date(s).getTime())) {
    throw new Error(`Invalid ISO 8601 datetime: ${JSON.stringify(value)}`);
  }
  return s as IsoDateTime;
}

/** Branded positive integer (≥ 1). Use `toPositiveInt()` to construct. */
export type PositiveInt = number & { readonly __positiveInt: unique symbol };

/** Construct a `PositiveInt`. Throws on non-integer or non-positive. */
export function toPositiveInt(n: number): PositiveInt {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error(`Expected positive integer (≥ 1), got ${n}`);
  }
  return n as PositiveInt;
}

// ---- At-least-one constraint helper ----

/**
 * Constrain `T` to require at least one of its keys to be populated.
 * Used by `TriggerCondition` to make empty `{}` un-constructable at the
 * type level — the matcher's runtime "anyFieldPopulated" guard is now
 * a belt to the structural suspenders.
 */
export type AtLeastOne<T, K extends keyof T = keyof T> = {
  [P in K]: Required<Pick<T, P>> & Partial<Omit<T, P>>;
}[K];

// ---- Trigger condition ----

/**
 * Fields a `TriggerCondition` can populate. Shared by event-trigger
 * firing and `cancelOnEvent` cancellation predicates.
 */
interface TriggerConditionFields {
  /** Plain-text substring match against incoming observation content. */
  text: string;
  /** Tag match — fires if ANY of these tags is on the related entity. */
  tags: string[];
  /** Entity-type filter — fires if observation's entity has this type. */
  entityType: string;
  /** Session-id filter — fires only within this session. */
  sessionId: string;
}

/**
 * Trigger condition for event-based scheduling and cancellation.
 *
 * **Semantics**: OR / any-of across the populated fields (D2 in
 * `docs/roadmap/MEMORY_TYPES_EXPANSION.md`). At least one field MUST
 * be populated — empty conditions are now un-constructable at the
 * type level.
 */
export type TriggerCondition = AtLeastOne<TriggerConditionFields>;

// ---- Trigger ----

/** Trigger describes WHEN a prospective intention should fire. */
export type ProspectiveTrigger =
  | { kind: 'time'; at: IsoDateTime }
  | { kind: 'time-window'; from: IsoDateTime; until?: IsoDateTime }
  | { kind: 'event'; condition: TriggerCondition }
  | { kind: 'conditional'; predicate: string; checkIntervalMs?: PositiveInt };

// ---- Action ----

/** Action describes WHAT happens when a prospective intention fires. */
export type ProspectiveAction =
  | {
      kind: 'inject-context';
      /** Optional target session for the injection. Defaults to the intention's own session. */
      targetSession?: string;
      /** Brief = headline only; full = full content. Default 'brief'. */
      format?: 'brief' | 'full';
    }
  | {
      kind: 'invoke';
      /** Procedure to invoke via the DI callback. */
      procedureId: string;
    }
  | {
      kind: 'tag-related';
      /** Tags to add to entities matching `relatedEntityFilter`. */
      tagsToAdd: string[];
      /** Filter for which entities receive the tags. */
      relatedEntityFilter: TriggerCondition;
    };

// ---- Lifecycle (discriminated state machine) ----

/**
 * Lifecycle state of a prospective intention.
 *
 * Discriminated by `status`. Each variant carries exactly the fields
 * valid for that state; illegal combinations like
 * `{ status: 'pending', firedAt: '...' }` are unrepresentable.
 *
 * Transitions:
 * - `pending` → `fired` (on tick or onObservation match)
 * - `pending` → `expired` (on `expireOverdue`)
 * - `pending` → `cancelled` (on `cancel()` or `cancelOnEvent` match)
 * - `fired` (recurring event-based) → `pending` (if `fireCount < maxFireCount`)
 * - `fired` → `expired` (if `fireCount >= maxFireCount`)
 */
export type ProspectiveLifecycle =
  | { status: 'pending'; fireCount: number; firedAt?: IsoDateTime; lastCheckedAt?: IsoDateTime }
  | { status: 'fired'; firedAt: IsoDateTime; fireCount: number }
  | { status: 'expired'; firedAt?: IsoDateTime; fireCount: number; expiredAt: IsoDateTime }
  | { status: 'cancelled'; cancelledAt: IsoDateTime; fireCount: number };

/**
 * Prospective memory — intention-to-act / future-tense memory.
 *
 * Extends `AgentEntity` with trigger / action / lifecycle fields.
 * Persisted via the standard `agentMetadata` round-trip on SQLite or
 * as plain JSON properties on JSONL.
 *
 * @see docs/roadmap/MEMORY_TYPES_EXPANSION.md §4.1 for full design.
 */
export interface ProspectiveEntity extends AgentEntity {
  memoryType: 'prospective';
  trigger: ProspectiveTrigger;
  action: ProspectiveAction;
  /** Discriminated lifecycle — replaces flat status/firedAt/fireCount. */
  lifecycle: ProspectiveLifecycle;
  /** Optional cap on `lifecycle.fireCount`. Reaching it transitions to `'expired'`. */
  maxFireCount?: PositiveInt;
  /** Optional condition that cancels the intention without firing. OR-semantics. */
  cancelOnEvent?: TriggerCondition;
}

/**
 * Argument passed to a conditional-trigger predicate evaluator. Carries the
 * intention as stored and the instant the tick is evaluated at.
 */
export interface ProspectiveEvaluationContext {
  entity: ProspectiveEntity;
  now: Date;
}

/**
 * Type guard for prospective memory entities. Verifies the entity is
 * an AgentEntity of the right `memoryType` AND has a structurally
 * valid `lifecycle` object.
 */
export function isProspectiveMemory(entity: unknown): entity is ProspectiveEntity {
  if (!isAgentEntity(entity) || entity.memoryType !== 'prospective') return false;
  const e = entity as ProspectiveEntity;
  const lc = e.lifecycle as { status?: unknown } | undefined;
  return (
    typeof lc === 'object' &&
    lc !== null &&
    typeof lc.status === 'string' &&
    ['pending', 'fired', 'expired', 'cancelled'].includes(lc.status)
  );
}

/**
 * Result of `cancel()`. Discriminated so callers can branch on what
 * actually happened — distinguishes "not found", "already fired",
 * "already cancelled / expired" from a successful cancellation.
 */
export type CancelResult = 'cancelled' | 'not-found' | 'already-fired' | 'already-cancelled' | 'already-expired';

/**
 * Result of a single fire event from the prospective memory manager.
 *
 * Returned by `tick()` and `onObservation()` so callers can observe
 * what fired and either (a) deliver the `injectionPayload` to a
 * wake-up channel, (b) react to invoked procedures and their errors,
 * or (c) audit which related entities were tagged.
 */
export interface FiredEvent {
  /** The intention that fired (post-update, with new lifecycle state). */
  entity: ProspectiveEntity;
  /** When it fired. */
  firedAt: Date;
  /** Formatted content payload for `action: 'inject-context'`. */
  injectionPayload?: string;
  /** Procedure id for `action: 'invoke'`. Always set on invoke firings. */
  invokedProcedureId?: string;
  /**
   * Error from the injected procedure invoker, if it rejected. The
   * intention still transitions to `fired` — this field tells the
   * caller the downstream procedure did NOT execute successfully.
   */
  invocationError?: Error;
  /** Names of entities that received tags from `action: 'tag-related'`. */
  taggedEntityNames?: string[];
}

/**
 * Context passed to `onObservation()` to evaluate event-based triggers.
 */
export interface ObservationContext {
  /** Tags associated with the incoming observation. */
  tags?: string[];
  /** Entity type of the source entity, if applicable. */
  entityType?: string;
  /** Session that produced the observation. */
  sessionId?: string;
}

// ==================== Failure Memory Types ====================

/**
 * Discriminated lifecycle for a `FailureRecord`. Mirrors the
 * `ProspectiveLifecycle` pattern so `resolvedAt` / `resolvedReason`
 * are only valid in the `resolved` variant — illegal states like
 * `{ status: 'open', resolvedAt: '...' }` are unrepresentable.
 */
export type FailureLifecycle =
  | { status: 'open' }
  | { status: 'resolved'; resolvedAt: IsoDateTime; resolvedReason?: string };

export const BLAMED_COMPONENT_KINDS = [
  'entity',
  'heuristic',
  'procedure',
  'plan-node',
  'pg-node',
] as const;

/** Allowed `BlamedComponent.kind` values for failure blame. */
export type BlamedComponentKind = (typeof BLAMED_COMPONENT_KINDS)[number];

/** One component a failure blames. The object holds one id. */
export interface BlamedComponent {
  kind: BlamedComponentKind;
  id: string;
}

/**
 * Structured failure-memory record per the Agentic Memory Library
 * design catalog (Type 9). Designed for **pre-task semantic lookup**:
 * the `applicability_hint` field is the retrieval key.
 *
 * Catalog framing: failure memory is "the single biggest concrete win
 * available to most agentic systems" because a structured pre-task
 * lookup of "what failed when I tried similar work before" prevents
 * the most common class of agentic regression.
 *
 * Distinct from `DistilledLesson` (causal-chain output from
 * `FailureDistillation`): a `FailureRecord` is the *retrievable input
 * for the next task*. `FailureDistillation` should produce
 * `FailureRecord`s via `FailureManager.record()` so the two compose
 * — see `sourceSessionId` for provenance.
 *
 * **Embeddings are NOT stored on this type** — they live in a
 * downstream vector store (when configured) or are computed on demand
 * by `lookupForTask`. Keeps the public surface small per encapsulation
 * review.
 */
export interface FailureRecord {
  /** Stable unique id, prefixed `failure-`. */
  id: string;
  /** When the failure occurred. */
  timestamp: IsoDateTime;
  /** What was being attempted (free-form description). */
  context: string;
  /** The specific action / approach taken. */
  attempted: string;
  /** What went wrong, verbatim if possible. */
  failure_mode: string;
  /** Agent's or user's diagnosis. */
  root_cause: string;
  /** What worked instead (optional). */
  alternative_taken?: string;
  /**
   * When does this lesson apply — the retrieval key.
   * MUST be non-empty (enforced at `record()` time).
   */
  applicability_hint: string;
  /** Discriminated lifecycle — see `FailureLifecycle`. */
  lifecycle: FailureLifecycle;
  /**
   * Session id when this record was produced by
   * `FailureDistillation`. Optional for manual `record()` calls.
   */
  sourceSessionId?: string;
  /**
   * The one component this failure blames. Absent on records written
   * before this field existed. `record` stores `{ kind, id }` only.
   */
  blamedComponent?: BlamedComponent;
}

/**
 * Persisted shape of a failure-memory entity. `failureRecord` is the
 * canonical state; `observations`/`tags` etc. come from the inherited
 * `AgentEntity`. The entity's `name` matches `failureRecord.id`.
 */
export interface FailureEntity extends AgentEntity {
  memoryType: 'failure';
  failureRecord: FailureRecord;
}

const failureGuard = recordGuard('failure', 'failureRecord', { id: 'string', lifecycle: 'object' });

/** Type guard for failure-memory entities. */
export function isFailureMemory(entity: unknown): entity is FailureEntity {
  return failureGuard(entity);
}

/**
 * Discriminated result for `FailureManager.markResolved()`. Mirrors
 * `CancelResult` on the prospective-memory manager so callers can
 * distinguish "id not found" / "already resolved" / "successfully
 * resolved" without lying via a single boolean.
 */
export type MarkResolvedResult =
  | 'resolved'
  | 'already-resolved'
  | 'not-found'
  | 'vanished-mid-update'
  | 'conflict';

// ==================== Plan / Goal-Stack Types ====================

/** Branded plan id — minted only by `PlanManager`. */
export type PlanId = string & { readonly __planId: unique symbol };

/** Branded goal-node id — minted only by `PlanManager`. */
export type GoalNodeId = string & { readonly __goalNodeId: unique symbol };

/**
 * Discriminated lifecycle for a `GoalNode`. Per the pre-implementation
 * type-design review (single biggest type-quality win): each variant
 * carries exactly the fields valid in that state, mirroring the
 * `PlanLifecycle` / `ProspectiveLifecycle` / `FailureLifecycle`
 * patterns shipped in Sprints 2/3/4.
 */
export type GoalNodeLifecycle =
  | { status: 'pending' }
  | { status: 'active'; activatedAt: IsoDateTime }
  | { status: 'complete'; completedAt: IsoDateTime; completionNote?: string }
  | { status: 'blocked'; blockedAt: IsoDateTime; blockedReason: string };

/**
 * Recursive goal tree node. Built up via `PlanManager.pushSubGoal`;
 * transitions via `PlanManager.transitionNode`. Tree integrity
 * (unique ids, no cycles, currentNodeId ∈ tree) is enforced at
 * runtime by `validatePlanInvariants` after every mutation.
 */
export interface GoalNode {
  id: GoalNodeId;
  description: string;
  lifecycle: GoalNodeLifecycle;
  /** Free-form criteria for v1. Structured `{id, predicate, met}` deferred. */
  acceptanceCriteria?: string;
  children: GoalNode[];
  createdAt: IsoDateTime;
}

/**
 * Plan-level lifecycle. Distinct from `GoalNodeLifecycle` — operates
 * over the entire plan tree, not individual nodes.
 */
export type PlanLifecycle =
  | { status: 'active' }
  | { status: 'blocked'; blockedAt: IsoDateTime; blockedReason: string }
  | { status: 'complete'; completedAt: IsoDateTime; completionNote?: string }
  | { status: 'abandoned'; abandonedAt: IsoDateTime; abandonedReason?: string };

/**
 * Audit entry for one node state transition. Plan-local, in-record,
 * queryable without cross-referencing the global `AuditLog`. Intentional
 * duplication per type-design review: enables `getCurrentPath` rendering
 * and "why is this blocked?" debugging without a separate query.
 */
export interface GoalEvent {
  timestamp: IsoDateTime;
  goalId: GoalNodeId;
  fromStatus: GoalNodeLifecycle['status'];
  toStatus: GoalNodeLifecycle['status'];
  note?: string;
}

/** Discriminated transition payload for `PlanManager.transitionNode`. */
export type GoalNodeTransition =
  | { to: 'pending' }
  | { to: 'active' }
  | { to: 'complete'; note?: string }
  | { to: 'blocked'; reason: string };

/**
 * Canonical plan / goal-stack record. The whole tree is embedded by
 * value (round-trips through the `agentMetadata` JSON blob, same path
 * as `ProspectiveEntity.trigger`). Query methods return `Readonly`
 * views — all mutations flow through `PlanManager`.
 */
export interface PlanRecord {
  id: PlanId;
  rootGoal: GoalNode;
  currentNodeId: GoalNodeId;
  lifecycle: PlanLifecycle;
  createdAt: IsoDateTime;
  lastModified: IsoDateTime;
  history: GoalEvent[];
  sessionId?: string;
  agentId?: string;
}

/**
 * Persisted shape of a plan-memory entity.
 */
export interface PlanEntity extends AgentEntity {
  memoryType: 'plan';
  planRecord: PlanRecord;
}

const planGuard = recordGuard('plan', 'planRecord', { id: 'string', rootGoal: 'object', lifecycle: 'object' });

/** Type guard for plan-memory entities. */
export function isPlanMemory(entity: unknown): entity is PlanEntity {
  return planGuard(entity);
}

// ==================== Reflection Memory Types (Phase 2 Sprint 8) ====================

/**
 * Branded reflection id. Format: `reflection-<timestamp>-<shortrandom>`.
 * Minted by `AgentReflectionManager` — do not construct manually.
 */
export type ReflectionId = string & { readonly __reflectionId: unique symbol };

/**
 * Reflection scope (Catalog Type 10). Determines how broadly the
 * reflection should be retrieved during context assembly.
 *
 * - `session`: applies only to the source session
 * - `project`: applies across a project (multi-session)
 * - `global`: applies across all projects (durable agent-level insight)
 * - `learning`: produced by the recursive learner (Recursa, spec RS-21)
 */
export type ReflectionScope = 'session' | 'project' | 'global' | 'learning';

/**
 * Reflection record (Phase 2 Sprint 8, Catalog Type 10).
 *
 * Reflections are derived memories — pattern + trajectory summary +
 * experience extraction synthesized into a single record with
 * provenance back to the evidence entities. **Additive** by design:
 * evidence entities remain queryable; reflections sit on top as
 * a derived layer (per Sprint 8 user decision).
 */
export interface ReflectionRecord {
  id: ReflectionId;
  timestamp: IsoDateTime;
  scope: ReflectionScope;
  /** TrajectoryCompressor summary or hand-written reflection text. */
  summary: string;
  /** Top patterns surfaced from PatternDetector (≤ 5 entries). */
  keyInsights: string[];
  /** Entity names that backed this reflection (non-empty). */
  evidence: string[];
  /** Combined pattern + compression confidence in `[0.0, 1.0]`. */
  generalization_confidence: number;
  /** ExperienceExtractor experience type, if available. */
  experienceType?: string;
  sourceSessionId?: string;
  sourceProjectId?: string;
  /**
   * SHA-256 hash of `scope + sorted(evidence)`. Used by
   * `AgentReflectionManager.create` for Tier-1 dedup (mirrors
   * `MemoryEngine.contentHash` pattern from v1.11.0).
   */
  evidenceHash: string;
  /** Whether the reflection has been archived (soft-delete). */
  archived?: boolean;
  archivedAt?: IsoDateTime;
}

/**
 * Reflection entity — `AgentEntity` carrying a `ReflectionRecord`.
 * `name === reflectionRecord.id`.
 */
export interface ReflectionEntity extends AgentEntity {
  memoryType: 'reflection';
  reflectionRecord: ReflectionRecord;
}

const reflectionGuard = recordGuard('reflection', 'reflectionRecord', {
  id: 'string',
  scope: 'string',
  evidenceHash: 'string',
  evidence: 'array',
});

/** Type guard for reflection-memory entities. */
export function isReflectionMemory(entity: unknown): entity is ReflectionEntity {
  return reflectionGuard(entity);
}

// ==================== Heuristic Memory (Phase 3B.8) ====================

/** Branded identifier for heuristic-memory entities. */
export type HeuristicId = string & { readonly __heuristicId: unique symbol };

/**
 * A single heuristic — a natural-language condition mapped to an action,
 * with provenance and confidence tracking. Promoted from
 * `HeuristicManager.ts` to live with sibling memory-type records.
 *
 * @experimental Match algorithm (Jaccard token-overlap × confidence) and
 *   conflict-detection are conservative v1; may evolve toward
 *   semantic-similarity matching.
 */
export interface Heuristic {
  id: HeuristicId;
  /** Natural-language condition that triggers the action. */
  condition: string;
  /** Recommended action when the condition matches. */
  action: string;
  /** Optional priority for tie-breaking when multiple heuristics match (higher wins). */
  priority?: number;
  /** Number of times `reinforce` has been called. */
  support: number;
  /** Number of times `recordContradiction` has been called. */
  contradictions: number;
  /** Confidence in `[0, 1]`, updated on every reinforce / contradict. */
  confidence: number;
  /** ISO 8601 timestamp of creation. */
  createdAt: IsoDateTime;
  /** ISO 8601 timestamp of last reinforce / contradict. */
  lastUpdatedAt: IsoDateTime;
}

/**
 * Heuristic entity — `AgentEntity` carrying a `Heuristic` record.
 * `name === heuristicRecord.id`.
 */
export interface HeuristicEntity extends AgentEntity {
  memoryType: 'heuristic';
  heuristicRecord: Heuristic;
}

const heuristicGuard = recordGuard('heuristic', 'heuristicRecord', {
  id: 'string',
  condition: 'string',
  action: 'string',
  confidence: 'number',
});

/** Type guard for heuristic-memory entities. */
export function isHeuristicMemory(entity: unknown): entity is HeuristicEntity {
  return heuristicGuard(entity);
}

// ==================== Recursa Knowledge & Learning Entities (spec §3.0) ====================

const skillGuard = recordGuard('skill', 'skillRecord', {
  id: 'string', name: 'string', description: 'string', kind: 'string', scope: 'object',
  uncertainty: 'number', body: 'string', resources: 'array', sources: 'array',
  lineage: 'object', stats: 'object', createdAt: 'string', lastUpdatedAt: 'string',
  retired: 'optionalObject',
});
/** Type guard for skill entities (`skillRecord`). */
export function isSkillEntity(entity: unknown): entity is SkillEntity {
  return skillGuard(entity);
}

const instructionSetGuard = recordGuard('instruction_set', 'instructionSetRecord', {
  id: 'string', role: 'string', sections: 'array', createdAt: 'string', lastUpdatedAt: 'string',
});
/** Type guard for instruction-set entities (`instructionSetRecord`). */
export function isInstructionSetEntity(entity: unknown): entity is InstructionSetEntity {
  return instructionSetGuard(entity);
}

const knowledgeSnapshotGuard = recordGuard('knowledge_snapshot', 'knowledgeSnapshotRecord', {
  id: 'string', createdAt: 'string', instructionSets: 'array', skills: 'array',
  memoryRefs: 'object', digest: 'string',
});
/** Type guard for knowledge-snapshot entities (`knowledgeSnapshotRecord`). */
export function isKnowledgeSnapshotEntity(entity: unknown): entity is KnowledgeSnapshotEntity {
  return knowledgeSnapshotGuard(entity);
}

const knowledgeRevisionGuard = recordGuard('knowledge_revision', 'knowledgeRevisionRecord', {
  id: 'string', baseSnapshotId: 'string', ops: 'array', rationale: 'string',
  diagnosedFailureIds: 'array', producedBy: 'string', createdAt: 'string',
});
/** Type guard for knowledge-revision entities (`knowledgeRevisionRecord`). */
export function isKnowledgeRevisionEntity(entity: unknown): entity is KnowledgeRevisionEntity {
  return knowledgeRevisionGuard(entity);
}

const navigationNodeGuard = recordGuard('navigation_node', 'navigationNodeRecord', {
  level: 'number', ref: 'string', title: 'string', summary: 'string',
  keywords: 'array', metadata: 'object', contentHash: 'string', sourceRefs: 'array',
});
/** Type guard for navigation-node entities (`navigationNodeRecord`). */
export function isNavigationNodeEntity(entity: unknown): entity is NavigationNodeEntity {
  return navigationNodeGuard(entity);
}

const coverageGuard = recordGuard('coverage', 'coverageRecord', {
  region: 'string', status: 'string', evidence: 'array', note: 'string', recordedAt: 'string',
});
/** Type guard for coverage entities (`coverageRecord`). */
export function isCoverageEntity(entity: unknown): entity is CoverageEntity {
  return coverageGuard(entity);
}

const taskGuard = recordGuard('task', 'taskRecord', {
  id: 'string', input: 'string', rubric: 'array',
});
/** Type guard for task entities (`taskRecord`). */
export function isTaskEntity(entity: unknown): entity is TaskEntity {
  return taskGuard(entity);
}

const learningTraceGuard = recordGuard('learning_trace', 'learningTraceRecord', {
  id: 'string', learnerKind: 'string', round: 'number', subsetLabel: 'string',
  actions: 'array', revisionIds: 'array', metrics: 'object',
});
/** Type guard for learning-trace entities (`learningTraceRecord`). */
export function isLearningTraceEntity(entity: unknown): entity is LearningTraceEntity {
  return learningTraceGuard(entity);
}

// ==================== Exclusion Memory (Phase 3 — do_not_remember) ====================

/**
 * Matching mode for an `ExclusionRule`.
 *
 * v1 ships **substring only**. `'regex'` is deferred — the ReDoS surface
 * requires a careful design (`vm.runInNewContext` timeout, max length cap,
 * governance integration) that's out of scope for the first phase.
 */
export type ExclusionMode = 'substring';

/**
 * When an `ExclusionRule` applies. `'future-only'` write-blocks new
 * matching content; `'past-only'` hard-deletes existing matches on add
 * but does not block future writes; `'both'` does both (the default).
 */
export type ExclusionScope = 'future-only' | 'past-only' | 'both';

/**
 * Content-pattern exclusion rule (`do_not_remember`). The rule itself is
 * stored as an `ExclusionEntity`; the runtime mechanism is hard-delete
 * for past matches + write-block for future matches.
 *
 * Distinct from `PiiRedactor` (structural pattern redaction for
 * credit-card / SSN-style content). `ExclusionRule` is user-supplied
 * free-form content filtering.
 */
export interface ExclusionRule {
  id: string;
  timestamp: IsoDateTime;
  /** Pattern to match. Interpretation depends on `mode`. */
  pattern: string;
  mode: ExclusionMode;
  scope: ExclusionScope;
  /** Optional restriction by `entityType`. When unset, matches all types. */
  entityType?: string;
  /** Optional free-text justification. */
  reason?: string;
  /** Number of past memories deleted when the rule was added. */
  deletedCount?: number;
  /** Number of future writes blocked by this rule (updated on each block). */
  blockedCount: number;
}

/**
 * Persisted shape of an exclusion-rule entity. `exclusionRule` is the
 * canonical state; the entity's `name` matches `exclusionRule.id`.
 */
export interface ExclusionEntity extends AgentEntity {
  memoryType: 'exclusion';
  exclusionRule: ExclusionRule;
}

const exclusionGuard = recordGuard('exclusion', 'exclusionRule', {
  id: 'string',
  pattern: 'string',
  mode: 'string',
  scope: 'string',
});

/** Type guard for exclusion-memory entities. */
export function isExclusionMemory(entity: unknown): entity is ExclusionEntity {
  return exclusionGuard(entity);
}

// ==================== Decision Memory (Phase 3 — Decision Rationale) ====================

/** Branded identifier for decision-memory entities. */
export type DecisionId = string & { readonly __decisionId: unique symbol };

/**
 * Discriminated lifecycle for a `DecisionRecord`. Mirrors
 * `FailureLifecycle`'s shape so consumers can switch uniformly.
 */
export type DecisionLifecycle =
  | { status: 'proposed' }
  | { status: 'accepted'; acceptedAt: IsoDateTime }
  | { status: 'superseded'; supersededAt: IsoDateTime; supersededBy: DecisionId }
  | { status: 'rejected'; rejectedAt: IsoDateTime; rejectedReason: string };

/** Top-level status discriminator from `DecisionLifecycle`. */
export type DecisionStatus = DecisionLifecycle['status'];

/**
 * Runtime-queryable architecture-decision-record (ADR-equivalent).
 * Lets an agent answer "have we already decided X?" without scanning
 * markdown files.
 *
 * The `status` field is duplicated from the `lifecycle` discriminator
 * for convenient flat-shape filtering (`list({ status: 'accepted' })`);
 * the two are kept in lockstep by the manager.
 */
export interface DecisionRecord {
  id: DecisionId;
  timestamp: IsoDateTime;
  status: DecisionStatus;
  lifecycle: DecisionLifecycle;
  /** Problem-space description — the question the decision answers. */
  context: string;
  /** The chosen path. */
  decision: string;
  /** Considered-but-not-chosen options. */
  alternatives: string[];
  /** Anticipated downstream effects. */
  consequences: string[];
  /** Optional paths to related ADRs or code. */
  relatedFiles?: string[];
  /** Backward link to the decision this one replaces (if any). */
  supersedes?: DecisionId;
  sourceSessionId?: string;
  sourceProjectId?: string;
}

/**
 * Persisted shape of a decision-memory entity. `decisionRecord` is the
 * canonical state; the entity's `name` matches `decisionRecord.id`.
 */
export interface DecisionEntity extends AgentEntity {
  memoryType: 'decision';
  decisionRecord: DecisionRecord;
}

const decisionGuard = recordGuard('decision', 'decisionRecord', {
  id: 'string',
  status: 'string',
  context: 'string',
  decision: 'string',
  lifecycle: 'object',
});

/** Type guard for decision-memory entities. */
export function isDecisionMemory(entity: unknown): entity is DecisionEntity {
  return decisionGuard(entity);
}

// ==================== Project Context Memory (Phase 3 — Type 2) ====================

/** A documented project-specific command (build, test, lint, etc.). */
export interface ProjectContextCommand {
  name: string;
  command: string;
  purpose: string;
}

/** A domain-term entry in the project glossary. */
export interface ProjectContextGlossaryTerm {
  term: string;
  definition: string;
}

/**
 * Structured project knowledge — the runtime-queryable companion to
 * unstructured CLAUDE.md content. One record per `projectId` (uniqueness
 * enforced at the manager level). The entity's `name` is
 * `project-context-${projectId}`.
 */
export interface ProjectContextRecord {
  /** Equal to `projectId`. */
  id: string;
  /** Original creation timestamp. */
  timestamp: IsoDateTime;
  projectId: string;
  /** Project-level facts (e.g. "Built with TypeScript"). */
  facts: string[];
  /** Project-specific conventions (e.g. "Use Result<T,E>"). */
  conventions: string[];
  /** Documented project commands. */
  commands: ProjectContextCommand[];
  /** Domain-term glossary. */
  glossary: ProjectContextGlossaryTerm[];
  /** Updated on every merge / append / remove. */
  lastUpdated: IsoDateTime;
}

/**
 * Persisted shape of a project-context entity. `projectContextRecord`
 * is the canonical state. The entity's `name` is
 * `project-context-${projectId}`.
 */
export interface ProjectContextEntity extends AgentEntity {
  memoryType: 'project_context';
  projectContextRecord: ProjectContextRecord;
}

const projectContextGuard = recordGuard('project_context', 'projectContextRecord', {
  id: 'string',
  projectId: 'string',
  facts: 'array',
  conventions: 'array',
  commands: 'array',
  glossary: 'array',
});

/** Type guard for project-context-memory entities. */
export function isProjectContextMemory(entity: unknown): entity is ProjectContextEntity {
  return projectContextGuard(entity);
}

// ==================== Tool Affordance Memory (Phase Tool A) ====================

/** Branded identifier for tool-affordance entities. */
export type ToolAffordanceId = string & { readonly __toolAffordanceId: unique symbol };

/** A single tool-call outcome (one element of the rolling window). */
export interface ToolCallOutcome {
  outcome: 'success' | 'failure' | 'partial';
  /** Error / reason text (when outcome is `failure` or `partial`). */
  errorMessage?: string;
  /** Wall-clock duration in milliseconds. */
  durationMs?: number;
  /** When the call completed. */
  timestamp: IsoDateTime;
}

/**
 * Rolling-window outcome statistics per tool. One record per `toolName`
 * (uniqueness enforced; entity name is `tool-affordance-${toolName}`).
 */
export interface ToolAffordanceRecord {
  id: ToolAffordanceId;
  toolName: string;
  /** First observation timestamp. */
  timestamp: IsoDateTime;
  /** Most recent outcome timestamp. */
  lastUpdated: IsoDateTime;
  /** Rolling window of recent outcomes, capped by manager config. */
  outcomes: ToolCallOutcome[];
  /** Pre-computed top-N failure-mode strings ranked by frequency. */
  commonFailureModes: string[];
  /** Rolling-mean duration. Undefined when no outcome carries duration. */
  avgDurationMs?: number;
  /** Fraction of successful outcomes in the rolling window (0..1). */
  successRate: number;
  /** Lifetime call count — increments past `outcomes.length` after window cap. */
  totalCalls: number;
}

/** Persisted shape of a tool-affordance entity. */
export interface ToolAffordanceEntity extends AgentEntity {
  memoryType: 'tool_affordance';
  toolAffordanceRecord: ToolAffordanceRecord;
}

const toolAffordanceGuard = recordGuard('tool_affordance', 'toolAffordanceRecord', {
  id: 'string',
  toolName: 'string',
  outcomes: 'array',
  successRate: 'number',
  totalCalls: 'number',
});

/** Type guard for tool-affordance entities. */
export function isToolAffordanceMemory(entity: unknown): entity is ToolAffordanceEntity {
  return toolAffordanceGuard(entity);
}

// ==================== Utility Types ====================

/**
 * Utility type for working memory entities.
 */
export type WorkingMemoryEntity = AgentEntity & { memoryType: 'working' };

/**
 * Utility type for episodic memory entities.
 */
export type EpisodicMemoryEntity = AgentEntity & { memoryType: 'episodic' };

/**
 * Utility type for semantic memory entities.
 */
export type SemanticMemoryEntity = AgentEntity & { memoryType: 'semantic' };

/**
 * Utility type for procedural memory entities (future).
 */
export type ProceduralMemoryEntity = AgentEntity & { memoryType: 'procedural' };

// ==================== Consolidation Types ====================

/**
 * Options for memory consolidation operations.
 *
 * Controls how working memories are transformed and promoted
 * to long-term storage.
 *
 * @example
 * ```typescript
 * const options: ConsolidateOptions = {
 *   summarize: true,
 *   extractPatterns: true,
 *   minConfidence: 0.8,
 *   minConfirmations: 3,
 * };
 * ```
 */
export interface ConsolidateOptions {
  /** Enable observation summarization (default: true) */
  summarize?: boolean;
  /** Enable pattern extraction (default: true) */
  extractPatterns?: boolean;
  /** Minimum confidence for promotion (0-1, default: 0.7) */
  minConfidence?: number;
  /** Minimum confirmation count for promotion (default: 2) */
  minConfirmations?: number;
  /** Keep original working memories after promotion (default: false) */
  preserveOriginals?: boolean;
  /** Target memory type for promotion (default: 'episodic') */
  targetType?: MemoryType;
}

/**
 * Result of a consolidation operation.
 *
 * Provides detailed statistics about what was processed
 * and any errors encountered.
 *
 * @example
 * ```typescript
 * const result = await pipeline.consolidateSession('session_1');
 * console.log(`Promoted ${result.memoriesPromoted} of ${result.memoriesProcessed}`);
 * ```
 */
export interface ConsolidationResult {
  /** Total memories processed */
  memoriesProcessed: number;
  /** Memories successfully promoted to long-term */
  memoriesPromoted: number;
  /** Memories merged with existing entities */
  memoriesMerged: number;
  /** Patterns extracted from observations */
  patternsExtracted: number;
  /** Summary observations created */
  summariesCreated: number;
  /** Error messages encountered */
  errors: string[];
}

/**
 * Result of observation summarization.
 *
 * Provides detailed statistics about the summarization operation
 * including compression metrics and provenance tracking.
 *
 * @example
 * ```typescript
 * const result = await pipeline.summarizeObservations(entity);
 * console.log(`Compressed ${result.originalCount} to ${result.summaryCount}`);
 * console.log(`Compression ratio: ${result.compressionRatio.toFixed(2)}x`);
 * ```
 */
export interface SummarizationResult {
  /** Number of original observations */
  originalCount: number;
  /** Number of summary observations */
  summaryCount: number;
  /** Compression ratio (original / summary) */
  compressionRatio: number;
  /** The generated summaries */
  summaries: string[];
  /** Source observations for each summary (for provenance) */
  sourceObservations: string[][];
}

/**
 * Result of pattern detection in observations.
 *
 * Represents a detected template pattern with variable slots.
 * Used for identifying recurring patterns and creating semantic memories.
 *
 * @example
 * ```typescript
 * const patterns = await pipeline.extractPatterns('preference');
 * for (const p of patterns) {
 *   console.log(`Pattern: ${p.pattern}`);
 *   console.log(`Variables: ${p.variables.join(', ')}`);
 *   console.log(`Confidence: ${p.confidence}`);
 * }
 * ```
 */
export interface PatternResult {
  /** Template pattern with {X} variable slots (e.g., "User prefers {X}") */
  pattern: string;
  /** Extracted variable values from matching observations */
  variables: string[];
  /** Number of times pattern appeared */
  occurrences: number;
  /** Confidence score based on frequency (0-1) */
  confidence: number;
  /** Names of source entities that contain this pattern */
  sourceEntities: string[];
}

/**
 * Strategy for merging duplicate memories.
 * - newest: Keep the most recently modified entity
 * - strongest: Keep entity with highest confidence * confirmations
 * - merge_observations: Combine all observations into first entity
 */
export type MemoryMergeStrategy = 'newest' | 'strongest' | 'merge_observations';

/**
 * Result of a memory merge operation.
 *
 * @example
 * ```typescript
 * const result = await pipeline.mergeMemories(['ent1', 'ent2'], 'newest');
 * console.log(`Survivor: ${result.survivor.name}`);
 * console.log(`Merged ${result.mergedCount} entities`);
 * ```
 */
export interface MergeResult {
  /** The surviving merged entity */
  survivor: AgentEntity;
  /** Names of entities that were merged */
  mergedEntities: string[];
  /** Number of entities merged */
  mergedCount: number;
  /** Strategy used for merge */
  strategy: MemoryMergeStrategy;
  /** Combined observation count after dedup */
  observationCount: number;
}

/**
 * Result of duplicate detection.
 */
export interface DuplicatePair {
  /** First entity name */
  entity1: string;
  /** Second entity name */
  entity2: string;
  /** Similarity score between entities (0-1) */
  similarity: number;
}

// ==================== Failure Distillation Types ====================

/**
 * A lesson distilled from a failure session's causal chain.
 */
export interface DistilledLesson {
  /** Human-readable description of the failure */
  failureDescription: string;
  /** Ordered list of entity names forming the causal chain */
  causeChain: string[];
  /** Actionable lesson derived from the failure */
  lesson: string;
  /** Confidence score for this lesson (0-1) */
  confidence: number;
  /** ID of the source session */
  sourceSessionId: string;
  /** Names of episode entities used to derive this lesson */
  sourceEpisodes: string[];
}

// ==================== Cognitive Load Types ====================

/**
 * Metrics measuring cognitive load of a set of agent memories.
 */
export interface CognitiveLoadMetrics {
  /** Total estimated token count across all memories */
  tokenCount: number;
  /** Average tokens per memory */
  tokenDensity: number;
  /** Ratio of redundant observations (0-1, lower is better) */
  redundancyRatio: number;
  /** Diversity score across observations (0-1, higher is better) */
  diversityScore: number;
  /** Composite load score (0-1, higher = more overloaded) */
  loadScore: number;
  /** Whether the load score exceeds the configured threshold */
  exceedsThreshold: boolean;
}

/**
 * Result of an adaptive reduction operation that removes high-load memories.
 */
export interface AdaptiveReductionResult {
  /** Memories retained after reduction */
  retained: AgentEntity[];
  /** Memories removed during reduction */
  removed: AgentEntity[];
  /** Cognitive load metrics before reduction */
  beforeMetrics: CognitiveLoadMetrics;
  /** Cognitive load metrics after reduction */
  afterMetrics: CognitiveLoadMetrics;
  /** Number of redundant entity pairs detected */
  redundantPairsFound: number;
}

// ==================== Auto-Consolidation Rule Types ====================

/**
 * Trigger types for consolidation rules.
 */
export type ConsolidationTrigger =
  | 'session_end'
  | 'time_elapsed'
  | 'confirmation_threshold'
  | 'manual';

/**
 * Actions for consolidation rules.
 */
export type ConsolidationAction =
  | 'promote_to_episodic'
  | 'promote_to_semantic'
  | 'merge_duplicates'
  | 'archive'
  | 'summarize';

/**
 * Conditions for rule evaluation.
 *
 * @example
 * ```typescript
 * const conditions: RuleConditions = {
 *   minConfidence: 0.8,
 *   minConfirmations: 2,
 *   memoryType: 'working',
 *   useAnd: true,
 * };
 * ```
 */
export interface RuleConditions {
  /** Minimum confidence score (0-1) */
  minConfidence?: number;
  /** Minimum confirmation count */
  minConfirmations?: number;
  /** Minimum access count */
  minAccessCount?: number;
  /** Memory type filter */
  memoryType?: MemoryType;
  /** Entity type filter */
  entityType?: string;
  /** Minimum age in hours */
  minAgeHours?: number;
  /** Use AND logic (default: true) */
  useAnd?: boolean;
}

/**
 * Rule for automatic consolidation.
 *
 * @example
 * ```typescript
 * const rule: ConsolidationRule = {
 *   name: 'Promote confirmed memories',
 *   trigger: 'session_end',
 *   conditions: {
 *     minConfidence: 0.8,
 *     minConfirmations: 2,
 *     memoryType: 'working',
 *   },
 *   action: 'promote_to_episodic',
 *   enabled: true,
 *   priority: 10,
 * };
 * ```
 */
export interface ConsolidationRule {
  /** Rule name for identification */
  name: string;
  /** What triggers this rule */
  trigger: ConsolidationTrigger;
  /** Conditions that must be met */
  conditions: RuleConditions;
  /** Action to take */
  action: ConsolidationAction;
  /** Whether rule is active */
  enabled: boolean;
  /** Optional priority (higher = processed first) */
  priority?: number;
}

/**
 * Result of rule evaluation.
 */
export interface RuleEvaluationResult {
  /** Whether all conditions passed */
  passed: boolean;
  /** Per-condition results */
  details: Record<string, boolean>;
}

// ==================== Context Window Management Types ====================

/**
 * Options for retrieving memories within a token budget.
 *
 * @example
 * ```typescript
 * const options: ContextRetrievalOptions = {
 *   maxTokens: 4000,
 *   context: { currentTask: 'booking', queryText: 'hotel' },
 *   includeWorkingMemory: true,
 *   includeEpisodicRecent: true,
 *   mustInclude: ['user_preferences'],
 * };
 * ```
 */
export interface ContextRetrievalOptions {
  /** Maximum token budget for retrieved memories */
  maxTokens: number;
  /** Salience context for relevance scoring */
  context?: SalienceContext;
  /** Include working memory entities (default: true) */
  includeWorkingMemory?: boolean;
  /** Include recent episodic memories (default: true) */
  includeEpisodicRecent?: boolean;
  /** Include semantically relevant memories (default: true) */
  includeSemanticRelevant?: boolean;
  /** Entity names that must be included regardless of budget */
  mustInclude?: string[];
  /** Minimum salience score to consider (default: 0) */
  minSalience?: number;
  /** Context profile to tune retrieval strategy. Use 'auto' to infer from query text. */
  profile?: ContextProfile;
  /**
   * Maximum number of memories, or no cap when unset. Must-include entities count
   * against the cap but are never cut.
   */
  maxSlots?: number;
  /**
   * Hybrid search hop count. `1` adds the one-hop neighbors of the top hybrid results.
   * Needs `context.queryText`, an attached hybrid search and a `GraphRankPrior`.
   */
  composeHops?: 0 | 1;
  /**
   * Summarize the memories retrieval excluded (budget, slot and low-salience cuts) into
   * `ContextPackage.excludedSummary`. Off by default. Needs a summarizer attached with
   * `ContextWindowManager.setSummarizer()`.
   */
  summarizeExcluded?: boolean;
}

/**
 * Token breakdown by memory type.
 */
export interface TokenBreakdown {
  /** Tokens used by working memory */
  working: number;
  /** Tokens used by episodic memory */
  episodic: number;
  /** Tokens used by semantic memory */
  semantic: number;
  /** Tokens used by procedural memory */
  procedural: number;
  /** Tokens used by must-include entities */
  mustInclude: number;
}

/**
 * Result of context window memory retrieval.
 *
 * @example
 * ```typescript
 * const result: ContextPackage = {
 *   memories: [entity1, entity2],
 *   totalTokens: 3500,
 *   sourceTokens: 4300,
 *   compressionRatio: 1.23,
 *   breakdown: { working: 1000, episodic: 2000, semantic: 500, procedural: 0, mustInclude: 0 },
 *   excluded: [{ entity: entity3, reason: 'budget_exceeded', tokens: 800 }],
 *   suggestions: ['Consider retrieving user_history if more space available'],
 * };
 * ```
 */
export interface ContextPackage {
  /** Retrieved memory entities */
  memories: AgentEntity[];
  /** Total tokens used */
  totalTokens: number;
  /** `totalTokens` plus the tokens of every excluded entity */
  sourceTokens: number;
  /** `sourceTokens / totalTokens`; 1 when nothing is excluded */
  compressionRatio: number;
  /** Token breakdown by memory type */
  breakdown: TokenBreakdown;
  /** Entities that didn't fit in budget */
  excluded: ExcludedEntity[];
  /** Suggestions for additional retrieval if budget increases */
  suggestions: string[];
  /**
   * One summary of the excluded entities. Set only when `summarizeExcluded` is on, a
   * summarizer is attached and at least one excluded entity has observation text. Not counted in `totalTokens`.
   */
  excludedSummary?: string;
}

/**
 * Entity excluded from context package with reason.
 */
export interface ExcludedEntity {
  /** The excluded entity */
  entity: AgentEntity;
  /** Why it was excluded */
  reason: 'budget_exceeded' | 'low_salience' | 'filtered' | 'slot_limit';
  /** Estimated tokens for this entity */
  tokens: number;
  /** Salience score at time of exclusion */
  salience?: number;
}

// ==================== Multi-Agent Types ====================

/**
 * Agent type classifications.
 */
export type AgentType = 'llm' | 'tool' | 'human' | 'system' | 'default';

/**
 * Group membership for an agent, used by VisibilityResolver for org/team access control.
 */
export interface GroupMembership {
  /** Organisation the agent belongs to */
  org?: string;
  /** Teams the agent is a member of */
  teams?: string[];
}

/**
 * Metadata for registered agents.
 *
 * @example
 * ```typescript
 * const metadata: AgentMetadata = {
 *   name: 'Travel Assistant',
 *   type: 'llm',
 *   trustLevel: 0.9,
 *   capabilities: ['read', 'write', 'share'],
 *   createdAt: new Date().toISOString(),
 *   lastActiveAt: new Date().toISOString(),
 * };
 * ```
 */
export interface AgentMetadata {
  /** Human-readable agent name */
  name: string;
  /** Agent type classification */
  type: AgentType;
  /** Trust level (0-1, higher = more trusted) */
  trustLevel: number;
  /** Agent capabilities */
  capabilities: string[];
  /** Registration timestamp */
  createdAt: string;
  /** Last activity timestamp */
  lastActiveAt: string;
  /** Optional custom metadata */
  metadata?: Record<string, unknown>;
  /** Group membership for org/team-level visibility resolution */
  groupMembership?: GroupMembership;
  /**
   * Role profile attached at registration time.
   * Provides salience weight overrides and context window budget
   * percentages tuned for the agent's functional role.
   */
  roleProfile?: RoleProfile;
  /**
   * Free-form role string used by `VisibilityResolver` for `allowedRoles`
   * predicate checks (η.5.5.b). Distinct from `roleProfile` (which is the
   * built-in salience-tuning profile); a single agent can have a
   * `roleProfile: 'researcher'` while bearing `role: 'admin'` for
   * visibility purposes.
   */
  role?: string;
}
