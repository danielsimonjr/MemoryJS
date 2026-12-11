/**
 * Session Manager
 *
 * Manages conversation/task session lifecycle including creation,
 * updates, ending, and session linking for continuity tracking.
 *
 * @module agent/SessionManager
 */

import { randomBytes } from 'crypto';
import type { IGraphStorage, Entity, Relation } from '../types/types.js';
import type {
  AgentEntity,
  SessionEntity,
  SessionStatus,
  SessionOutcome,
} from '../types/agent-memory.js';
import { isSessionEntity } from '../types/agent-memory.js';
import { WorkingMemoryManager } from './WorkingMemoryManager.js';
import type { EpisodicMemoryManager } from './EpisodicMemoryManager.js';
import { fillDefaults } from '../utils/fillDefaults.js';
import { needsLoad } from '../core/storageCapabilities.js';
import { assertNameNotReserved } from '../core/entityCreateChecks.js';
import { preflightGovernedWrites, withGovernanceActor } from '../core/governedStorage.js';

/**
 * Configuration for SessionManager.
 */
export interface SessionConfig {
  /** Consolidate memories on session end (default: false) */
  consolidateOnEnd?: boolean;
  /** Delete working memories on end (default: false) */
  cleanupOnEnd?: boolean;
  /** Promote high-confidence memories on end (default: true) */
  promoteOnEnd?: boolean;
  /** Create episodic summary on session end (default: true when episodicMemory provided) */
  createSummaryOnEnd?: boolean;
  /** Default agent ID for sessions */
  defaultAgentId?: string;
}

/**
 * Options for starting a new session.
 */
export interface StartSessionOptions {
  /** Description of session goal */
  goalDescription?: string;
  /** Type of task being performed */
  taskType?: string;
  /** Detected user intent */
  userIntent?: string;
  /** Continue from previous session */
  previousSessionId?: string;
  /** Agent ID for multi-agent */
  agentId?: string;
  /** Custom session ID (default: auto-generated) */
  sessionId?: string;
}

/**
 * Options for querying session history.
 */
export interface SessionHistoryOptions {
  /** Filter by status */
  status?: SessionStatus;
  /** Filter by task type */
  taskType?: string;
  /** Filter by agent ID */
  agentId?: string;
  /** Start date filter (ISO 8601) */
  startDate?: string;
  /** End date filter (ISO 8601) */
  endDate?: string;
  /** Maximum results */
  limit?: number;
  /** Offset for pagination */
  offset?: number;
}

/**
 * Result of ending a session.
 */
export interface EndSessionResult {
  /** Updated session entity */
  session: SessionEntity;
  /** Number of memories cleaned up */
  memoriesCleaned: number;
  /** Number of memories promoted */
  memoriesPromoted: number;
  /** Episodic summary created (if enabled) */
  summary?: AgentEntity;
}

/**
 * Manages session lifecycle for conversations and tasks.
 *
 * SessionManager is the primary interface for conversation/task session
 * management. It coordinates with WorkingMemoryManager for memory scoping
 * and provides lifecycle management including creation, ending, and linking.
 *
 * @example
 * ```typescript
 * const sm = new SessionManager(storage, workingMemory);
 *
 * // Start a new session
 * const session = await sm.startSession({
 *   goalDescription: 'Plan a trip to Tokyo',
 *   taskType: 'trip_planning',
 * });
 *
 * // Create memories during session
 * await workingMemory.createWorkingMemory(
 *   session.sessionId,
 *   'User prefers budget hotels'
 * );
 *
 * // End session with promotion
 * const result = await sm.endSession(session.sessionId, 'completed');
 * console.log(`Promoted ${result.memoriesPromoted} memories`);
 * ```
 */
export class SessionManager {
  private readonly storage: IGraphStorage;
  private readonly workingMemory: WorkingMemoryManager;
  private readonly episodicMemory?: EpisodicMemoryManager;
  private readonly config: Required<SessionConfig>;

  // Active sessions: sessionId -> SessionEntity
  private activeSessions: Map<string, SessionEntity>;

  constructor(
    storage: IGraphStorage,
    workingMemory: WorkingMemoryManager,
    config: SessionConfig = {},
    episodicMemory?: EpisodicMemoryManager
  ) {
    this.storage = storage;
    this.workingMemory = workingMemory;
    this.episodicMemory = episodicMemory;
    const defaults: Required<SessionConfig> = {
      consolidateOnEnd: false,
      cleanupOnEnd: false,
      promoteOnEnd: true,
      createSummaryOnEnd: episodicMemory !== undefined,
      defaultAgentId: 'default',
    };
    this.config = fillDefaults<Required<SessionConfig>>(config, defaults);
    this.activeSessions = new Map();
  }

  // ==================== Session ID Generation ====================

  /**
   * Generate a unique session ID.
   * @internal
   */
  private generateSessionId(): string {
    const timestamp = Date.now();
    const random = randomBytes(4).toString('hex');
    return `session_${timestamp}_${random}`;
  }

  // ==================== Session Creation ====================

  /**
   * Start a new session.
   *
   * Creates a SessionEntity with active status and stores it in both
   * storage and the active sessions map. Supports continuation from
   * a previous session via previousSessionId.
   *
   * @param options - Session configuration options
   * @returns Created SessionEntity. This object is a snapshot: a later storage
   *   update of the session does not change it. `getActiveSession` returns the
   *   stored session.
   * @throws Error if custom sessionId already exists
   *
   * @example
   * ```typescript
   * // Start a new session
   * const session = await sm.startSession({
   *   goalDescription: 'Help with coding task',
   *   taskType: 'coding',
   * });
   *
   * // Continue from a previous session
   * const continued = await sm.startSession({
   *   previousSessionId: 'session_123_abc',
   *   goalDescription: 'Continue trip planning',
   * });
   * ```
   */
  async startSession(options?: StartSessionOptions): Promise<SessionEntity> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const now = new Date().toISOString();
    const sessionId = options?.sessionId ?? this.generateSessionId();

    // Check if session already exists
    if (this.activeSessions.has(sessionId)) {
      throw new Error(`Session already exists: ${sessionId}`);
    }

    // A caller session id is the entity name: refuse a reserved namespace, as EntityManager does.
    assertNameNotReserved({ name: sessionId, entityType: 'session' });

    // Also check storage for existing session
    const existing = this.storage.getEntityByName(sessionId);
    if (existing) {
      throw new Error(`Session already exists in storage: ${sessionId}`);
    }

    // Build observations array
    const observations: string[] = [];
    if (options?.goalDescription) {
      observations.push(`Session goal: ${options.goalDescription}`);
    }

    const session: SessionEntity = {
      // Base Entity fields
      name: sessionId,
      entityType: 'session',
      observations,
      createdAt: now,
      lastModified: now,
      importance: 5,

      // AgentEntity fields
      memoryType: 'episodic',
      sessionId: sessionId,
      accessCount: 0,
      lastAccessedAt: now,
      confidence: 1.0,
      confirmationCount: 0,
      visibility: 'private',
      agentId: options?.agentId ?? this.config.defaultAgentId,

      // SessionEntity fields
      startedAt: now,
      status: 'active',
      goalDescription: options?.goalDescription,
      taskType: options?.taskType,
      userIntent: options?.userIntent,
      memoryCount: 0,
      consolidatedCount: 0,
      previousSessionId: options?.previousSessionId,
      relatedSessionIds: options?.previousSessionId ? [options.previousSessionId] : [],
    };

    // If continuing from previous, link back
    const previousId = options?.previousSessionId;
    const prevSession = previousId ? this.storage.getEntityByName(previousId) : undefined;
    const relatedIds = prevSession && isSessionEntity(prevSession) ? prevSession.relatedSessionIds ?? [] : undefined;
    const backLink = previousId && relatedIds && !relatedIds.includes(sessionId)
      ? { relatedSessionIds: [...relatedIds, sessionId], lastModified: now } as Record<string, unknown>
      : undefined;

    await withGovernanceActor(options?.agentId, async () => {
      // Check both writes first, so a denial leaves no back-link without its session.
      const checks = preflightGovernedWrites(this.storage, {
        create: [session as Entity],
        update: previousId && backLink ? [{ name: previousId, updates: backLink }] : [],
      });
      if (checks) await checks;
      if (previousId && backLink) {
        // eslint-disable-next-line memoryjs/no-unused-updateentity-return -- best-effort back-link to the previous session; the new session is still created if this races a delete
        await this.storage.updateEntity(previousId, backLink);
      }
      await this.storage.appendEntity(session as Entity);
    });

    // Track the stored session as active. The storage keeps a copy of
    // `session`, so a later storage update of the session (for example the
    // back-link of a continued session) shows only in the stored object.
    const stored = this.storage.getEntityByName(sessionId);
    this.activeSessions.set(sessionId, stored && isSessionEntity(stored) ? stored : session);

    return session;
  }

  // ==================== Session Ending ====================

  /**
   * End a session.
   *
   * Updates the session with end timestamp and status, optionally
   * promotes high-confidence memories and cleans up working memories
   * based on configuration.
   *
   * @param sessionId - Session to end
   * @param status - Ending status ('completed' or 'abandoned')
   * @returns End session result with statistics
   * @throws Error if session not found or not active
   *
   * @example
   * ```typescript
   * // End a completed session
   * const result = await sm.endSession('session_123', 'completed');
   * console.log(`Promoted ${result.memoriesPromoted} memories`);
   * console.log(`Cleaned ${result.memoriesCleaned} memories`);
   *
   * // Abandon a session
   * await sm.endSession('session_456', 'abandoned');
   * ```
   */
  async endSession(
    sessionId: string,
    status: 'completed' | 'abandoned' = 'completed',
    outcome?: SessionOutcome
  ): Promise<EndSessionResult> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    // Try to get from active sessions first, then storage
    let session = this.activeSessions.get(sessionId);
    if (!session) {
      const stored = this.storage.getEntityByName(sessionId);
      if (stored && isSessionEntity(stored)) {
        session = stored;
      }
    }

    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    if (session.status !== 'active') {
      throw new Error(`Session is not active: ${sessionId}`);
    }

    const now = new Date().toISOString();
    let memoriesCleaned = 0;
    let memoriesPromoted = 0;

    // Get session memories for statistics
    const sessionMemories = await this.workingMemory.getSessionMemories(sessionId);
    const memoryCount = sessionMemories.length;

    // Promote candidates if configured
    if (this.config.promoteOnEnd) {
      const candidates = await this.workingMemory.getPromotionCandidates(sessionId);
      for (const candidate of candidates) {
        try {
          await this.workingMemory.promoteMemory(candidate.name, 'episodic');
          memoriesPromoted++;
        } catch {
          // Continue on promotion failure
        }
      }
    }

    // Cleanup working memories if configured
    if (this.config.cleanupOnEnd) {
      const remainingMemories = await this.workingMemory.getSessionMemories(sessionId);
      if (remainingMemories.length > 0) {
        const namesToDelete = new Set(remainingMemories.map((m) => m.name));
        const graph = await this.storage.getGraphForMutation();
        graph.entities = graph.entities.filter((e) => !namesToDelete.has(e.name));
        graph.relations = graph.relations.filter(
          (r) => !namesToDelete.has(r.from) && !namesToDelete.has(r.to)
        );
        await this.storage.saveGraph(graph);
        memoriesCleaned = remainingMemories.length;
      }
    }

    // Update session
    const currentObs = session.observations ?? [];
    const updates: Record<string, unknown> = {
      endedAt: now,
      status,
      memoryCount,
      consolidatedCount: memoriesPromoted,
      lastModified: now,
      observations: [...currentObs, `Session ended: ${status} at ${now}`],
    };

    if (outcome !== undefined) {
      updates.outcome = outcome;
    }

    // eslint-disable-next-line memoryjs/no-unused-updateentity-return -- session existence-checked at entry; closing this microtask-gap TOCTOU race needs storage-level atomic check-and-set (task #55)
    await this.storage.updateEntity(sessionId, updates);

    // Remove from active sessions
    this.activeSessions.delete(sessionId);

    // Build updated session
    const updatedSession: SessionEntity = {
      ...session,
      endedAt: now,
      status,
      memoryCount,
      consolidatedCount: memoriesPromoted,
      lastModified: now,
      observations: [...currentObs, `Session ended: ${status} at ${now}`],
      ...(outcome !== undefined ? { outcome } : {}),
    };

    // Create episodic summary if configured
    let summary: AgentEntity | undefined;
    if (this.config.createSummaryOnEnd && this.episodicMemory) {
      summary = await this.createSessionSummary(updatedSession);
    }

    return {
      session: updatedSession,
      memoriesCleaned,
      memoriesPromoted,
      summary,
    };
  }

  // ==================== Session Summary ====================

  /**
   * Create episodic summary of session.
   * @internal
   */
  private async createSessionSummary(
    session: SessionEntity
  ): Promise<AgentEntity | undefined> {
    if (!this.episodicMemory) return undefined;

    // Get session working memories
    const memories = await this.workingMemory.getSessionMemories(session.name);

    // Create summary content
    const summaryContent = [
      `Session: ${session.goalDescription ?? 'Conversation'}`,
      `Started: ${session.startedAt}`,
      `Ended: ${session.endedAt ?? 'N/A'}`,
      `Status: ${session.status}`,
      `Memories created: ${memories.length}`,
    ].join('\n');

    // Create episodic summary
    const summaryEntity = await this.episodicMemory.createEpisode(summaryContent, {
      sessionId: session.name,
      entityType: 'session_summary',
      importance: 7,
      confidence: 1.0,
      agentId: session.agentId,
    });

    // Link session to summary
    await this.storage.appendRelation({
      from: session.name,
      to: summaryEntity.name,
      relationType: 'has_summary',
      createdAt: new Date().toISOString(),
    } as Relation);

    return summaryEntity;
  }

  // ==================== Session Queries ====================

  /**
   * Get active session(s).
   *
   * @param sessionId - Optional specific session ID
   * @returns Active session or undefined
   *
   * @example
   * ```typescript
   * // Get specific active session
   * const session = await sm.getActiveSession('session_123');
   *
   * // Get first active session
   * const any = await sm.getActiveSession();
   * ```
   */
  async getActiveSession(sessionId?: string): Promise<SessionEntity | undefined> {
    if (sessionId) {
      return this.activeSessions.get(sessionId);
    }

    // Return first active session if no ID specified
    const [first] = this.activeSessions.values();
    return first;
  }

  /**
   * Get all active sessions.
   *
   * @returns Array of active SessionEntity objects
   */
  getActiveSessions(): SessionEntity[] {
    return Array.from(this.activeSessions.values());
  }

  /**
   * Get session history with filtering.
   *
   * Returns sessions from storage matching the provided filters,
   * sorted by most recent first with pagination support.
   *
   * @param options - Filter and pagination options
   * @returns Matching sessions
   *
   * @example
   * ```typescript
   * // Get all completed sessions
   * const completed = await sm.getSessionHistory({
   *   status: 'completed',
   * });
   *
   * // Get sessions from last week
   * const recent = await sm.getSessionHistory({
   *   startDate: '2026-01-06T00:00:00Z',
   *   limit: 20,
   * });
   *
   * // Get sessions by task type with pagination
   * const codingSessions = await sm.getSessionHistory({
   *   taskType: 'coding',
   *   limit: 10,
   *   offset: 20,
   * });
   * ```
   */
  async getSessionHistory(options?: SessionHistoryOptions): Promise<SessionEntity[]> {
    const graph = await this.storage.loadGraph();
    let sessions: SessionEntity[] = [];

    // Find all sessions
    for (const entity of graph.entities) {
      if (!isSessionEntity(entity)) continue;
      sessions.push(entity);
    }

    // Apply filters
    if (options?.status) {
      sessions = sessions.filter((s) => s.status === options.status);
    }
    if (options?.taskType) {
      sessions = sessions.filter((s) => s.taskType === options.taskType);
    }
    if (options?.agentId) {
      sessions = sessions.filter((s) => s.agentId === options.agentId);
    }
    if (options?.startDate) {
      const startTime = new Date(options.startDate).getTime();
      sessions = sessions.filter(
        (s) => new Date(s.startedAt).getTime() >= startTime
      );
    }
    if (options?.endDate) {
      const endTime = new Date(options.endDate).getTime();
      sessions = sessions.filter(
        (s) => new Date(s.startedAt).getTime() <= endTime
      );
    }

    // Sort by startedAt descending (most recent first)
    sessions.sort(
      (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
    );

    // Apply pagination
    const offset = options?.offset ?? 0;
    const limit = options?.limit ?? 100;
    return sessions.slice(offset, offset + limit);
  }

  // ==================== Session Linking ====================

  /**
   * Link multiple sessions as related.
   *
   * Updates relatedSessionIds on all specified sessions to include
   * references to each other, enabling bidirectional traversal.
   *
   * @param sessionIds - Sessions to link (minimum 2)
   * @throws Error if less than 2 sessions or any not found
   *
   * @example
   * ```typescript
   * // Link three related sessions
   * await sm.linkSessions([
   *   'session_123',
   *   'session_456',
   *   'session_789',
   * ]);
   * ```
   */
  async linkSessions(sessionIds: string[]): Promise<void> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    if (sessionIds.length < 2) {
      throw new Error('At least 2 sessions required for linking');
    }

    const now = new Date().toISOString();

    // Verify all sessions exist
    for (const id of sessionIds) {
      const session = this.storage.getEntityByName(id);
      if (!session || !isSessionEntity(session)) {
        throw new Error(`Session not found: ${id}`);
      }
    }

    // Update each session with all related IDs
    for (const id of sessionIds) {
      const session = this.storage.getEntityByName(id) as SessionEntity;
      const existingRelated = new Set(session.relatedSessionIds ?? []);

      // Add all other session IDs
      for (const otherId of sessionIds) {
        if (otherId !== id) {
          existingRelated.add(otherId);
        }
      }

      // eslint-disable-next-line memoryjs/no-unused-updateentity-return -- all sessions pre-validated above; remaining links still apply if one races a delete
      await this.storage.updateEntity(id, {
        relatedSessionIds: Array.from(existingRelated),
        lastModified: now,
      } as Record<string, unknown>);
    }
  }

  /**
   * Get chain of linked sessions starting from a session.
   *
   * Traverses previousSessionId and relatedSessionIds to build
   * a chain of connected sessions, sorted from oldest to newest.
   *
   * @param sessionId - Starting session
   * @returns Chain of sessions (oldest to newest)
   *
   * @example
   * ```typescript
   * // Get full conversation chain
   * const chain = await sm.getSessionChain('session_latest');
   * console.log(`Chain has ${chain.length} sessions`);
   * for (const s of chain) {
   *   console.log(`${s.sessionId}: ${s.goalDescription}`);
   * }
   * ```
   */
  async getSessionChain(sessionId: string): Promise<SessionEntity[]> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const visited = new Set<string>();
    const chain: SessionEntity[] = [];

    const traverse = async (id: string): Promise<void> => {
      if (visited.has(id)) return;
      visited.add(id);

      const session = this.storage.getEntityByName(id);
      if (!session || !isSessionEntity(session)) return;

      // Traverse to previous
      if (session.previousSessionId && !visited.has(session.previousSessionId)) {
        await traverse(session.previousSessionId);
      }

      // Add current
      chain.push(session);

      // Traverse to related that continue from this
      for (const relatedId of session.relatedSessionIds ?? []) {
        const related = this.storage.getEntityByName(relatedId);
        if (
          related &&
          isSessionEntity(related) &&
          related.previousSessionId === id
        ) {
          await traverse(relatedId);
        }
      }
    };

    await traverse(sessionId);

    // Sort by startedAt
    chain.sort(
      (a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime()
    );

    return chain;
  }

  // ==================== Configuration Access ====================

  /**
   * Get current configuration.
   */
  getConfig(): Readonly<Required<SessionConfig>> {
    return { ...this.config };
  }

  /**
   * Get the count of active sessions.
   */
  getActiveSessionCount(): number {
    return this.activeSessions.size;
  }
}
