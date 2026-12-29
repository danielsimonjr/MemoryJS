/**
 * Context Window Manager
 *
 * Manages memory retrieval within LLM token budget constraints.
 * Uses salience scoring to prioritize the most relevant memories.
 *
 * @module agent/ContextWindowManager
 */

import { logger } from '../utils/logger.js';
import type { IGraphStorage, Entity, ReadonlyKnowledgeGraph } from '../types/types.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import type {
  AgentEntity,
  SalienceContext,
  ContextRetrievalOptions,
  ContextPackage,
  TokenBreakdown,
  ExcludedEntity,
  ScoredEntity,
  ProspectiveTrigger,
  TriggerCondition,
} from '../types/agent-memory.js';
import { isAgentEntity } from '../types/agent-memory.js';
import { SalienceEngine } from './SalienceEngine.js';
import type { IDistillationPolicy } from './DistillationPolicy.js';
import { ContextProfileManager, type ProfileConfig } from './ContextProfileManager.js';
import type { HybridSearchManager } from '../search/HybridSearchManager.js';
import type { SummarizationService } from './SummarizationService.js';

// S10: `ContextWindowManagerConfig` moved to src/types/agent-memory.ts (the
// types layer references it via `RoleProfile` and must stay a leaf).
// Re-exported here for backwards compatibility.
import type { ContextWindowManagerConfig } from '../types/agent-memory.js';
import { fillDefaults } from '../utils/fillDefaults.js';
import { estimateTokensFromText } from '../utils/tokenEstimate.js';
import { formatEvictionLine, type EvictionIndex } from './harness/EvictionIndex.js';
import { knowledgeLayersForWakeUp, type KnowledgeRepositoryLike } from './knowledgeContext.js';
import { needsLoad } from '../core/storageCapabilities.js';
export type { ContextWindowManagerConfig };

/** Compression intensity level for compressForContext. */
export type CompressionLevel = 'light' | 'medium' | 'aggressive';

/** Result from compressForContext. */
export interface ContextCompressionResult {
  compressed: string;
  legend: Record<string, string>;
  stats: {
    originalTokens: number;
    compressedTokens: number;
    savedTokens: number;
    savedPercent: number;
  };
}

/**
 * Options for the wakeUp method.
 */
export interface WakeUpOptions {
  projectId?: string;
  /** Shared knowledge (RS-27): instructions extend L0, matched skills extend L1. */
  knowledge?: KnowledgeRepositoryLike;
  /** Task description used to match skills for `knowledge`. Default ''. */
  taskHint?: string;
  maxL0Tokens?: number;
  maxL1Tokens?: number;
  /** Token budget for L1.5 pending-intentions block. Default 200. */
  maxL1_5Tokens?: number;
  /**
   * Token budget for the Phase PC B `projectContext` block (facts /
   * conventions / commands / glossary from the active project's
   * `ProjectContextRecord`). Default 300. Only consulted when `projectId`
   * is set and a record exists. The block is rendered ABOVE L0 in the
   * conceptual layer stack — consumers concatenate fields in their
   * preferred order; `WakeUpResult` is flat.
   */
  maxProjectContextTokens?: number;
  includeL1?: boolean;
  /** Whether to surface pending prospective intentions in L1.5. Default true. */
  includeL1_5?: boolean;
  /** Filter L1.5 to a specific session. Omit to include all sessions. */
  sessionId?: string;
  /** Apply compression to L1 content. Pass a CompressionLevel or true for 'medium'. */
  compress?: boolean | CompressionLevel;
}

/**
 * Result from the wakeUp method.
 */
export interface WakeUpResult {
  /**
   * Phase PC B (v2.0.x): structured project knowledge (facts /
   * conventions / commands / glossary) from the active
   * `ProjectContextRecord`, when `options.projectId` is supplied AND a
   * record exists. Empty string otherwise. Rendered prose; consumers
   * concatenate ABOVE `l0` for system-prompt assembly.
   */
  projectContext: string;
  l0: string;
  /** Pending prospective intentions, sorted by next-fire-time, capped by `maxL1_5Tokens`. */
  l1_5: string;
  l1: string;
  totalTokens: number;
  entityCount: number;
  /** Count of pending prospective intentions surfaced in `l1_5`. */
  pendingIntentionCount: number;
}

/**
 * Spillover tracking result.
 */
export interface SpilloverResult {
  /** Entities that didn't fit in context */
  spilledEntities: ExcludedEntity[];
  /** Suggestions for pagination/follow-up */
  suggestions: string[];
  /** Token count of spilled content */
  spilledTokens: number;
  /** Next page cursor for pagination */
  nextPageCursor?: string;
}

/** Options for {@link ContextWindowManager.prioritize}. */
export interface PrioritizeOptions {
  /** Maximum number of selected entities, must-include entities included. Unset = no cap. */
  maxSlots?: number;
  /** Keep the input order of optional entities instead of the efficiency order. */
  preserveOrder?: boolean;
  /**
   * Token estimator used for each candidate. Defaults to `estimateTokens`.
   * Callers that estimate the same entity more than once can pass a memoised
   * function; it is per-call and never cached at class level.
   */
  tokenEstimator?: (entity: AgentEntity) => number;
}

/** Fully-populated default context-window config, hoisted out of the constructor. */
const DEFAULT_CONTEXT_WINDOW_CONFIG: Required<ContextWindowManagerConfig> = {
  defaultMaxTokens: 4000,
  tokenMultiplier: 1.3,
  reserveBuffer: 100,
  maxEntitiesToConsider: 1000,
  workingBudgetPct: 0.3,
  episodicBudgetPct: 0.3,
  semanticBudgetPct: 0.4,
  recentSessionCount: 3,
  diversityThreshold: 0.8,
  enforceDiversity: true,
  maxEvictionLines: 5,
};

/**
 * Manages memory retrieval within LLM token budget constraints.
 *
 * The ContextWindowManager combines salience scoring with token estimation
 * to select the most relevant memories that fit within a given token budget.
 * It uses a greedy algorithm that maximizes total salience while respecting
 * the budget constraint.
 *
 * @example
 * ```typescript
 * const manager = new ContextWindowManager(storage, salienceEngine);
 * const result = await manager.retrieveForContext({
 *   maxTokens: 4000,
 *   context: { currentTask: 'booking' },
 *   includeWorkingMemory: true,
 *   mustInclude: ['user_preferences'],
 * });
 * console.log(`Retrieved ${result.memories.length} memories using ${result.totalTokens} tokens`);
 * ```
 */
export class ContextWindowManager {
  private readonly storage: IGraphStorage;
  private readonly salienceEngine: SalienceEngine;
  private readonly config: Required<ContextWindowManagerConfig>;
  /** Optional distillation policy applied before salience scoring */
  private distillationPolicy?: IDistillationPolicy;
  /** Optional hybrid search used to order candidates when `context.queryText` is set */
  private hybridSearch?: Pick<HybridSearchManager, 'search'>;
  private summarizer?: Pick<SummarizationService, 'summarize'>;
  private readonly contextProfileManager: ContextProfileManager;
  private evictionIndex?: EvictionIndex;

  constructor(
    storage: IGraphStorage,
    salienceEngine: SalienceEngine,
    config: ContextWindowManagerConfig = {}
  ) {
    this.storage = storage;
    this.salienceEngine = salienceEngine;
    this.contextProfileManager = new ContextProfileManager();
    this.config = fillDefaults(config, DEFAULT_CONTEXT_WINDOW_CONFIG);
  }

  // ==================== Distillation ====================

  /**
   * Set an optional distillation policy.
   *
   * When set, `retrieveForContext` will apply the policy to the raw candidate
   * entities (converted to synthetic HybridSearchResult objects) before
   * salience scoring.  Only memories that survive distillation are scored and
   * considered for the context window.
   *
   * @param policy - A policy implementing IDistillationPolicy, or undefined to disable.
   */
  setDistillationPolicy(policy: IDistillationPolicy | undefined): void {
    this.distillationPolicy = policy;
  }

  /** Set (or clear, with undefined) the eviction index that spillover records into. */
  setEvictionIndex(index?: EvictionIndex): void {
    this.evictionIndex = index;
  }

  /** Newest `[evicted]` lines fitting `remaining` tokens (each costs its words plus 1 for its '\n' joiner), oldest first. */
  private evictionLinesWithinBudget(remaining: number): { text: string; tokens: number } {
    const kept: string[] = [];
    let used = 0;
    for (const range of this.evictionIndex?.latest(this.config.maxEvictionLines).reverse() ?? []) {
      const line = formatEvictionLine(range);
      const cost = this.estimateStringTokens(line) + 1;
      if (used + cost > remaining) break;
      used += cost;
      kept.unshift(line);
    }
    return { text: kept.join('\n'), tokens: used };
  }

  /**
   * Get the currently configured distillation policy.
   */
  getDistillationPolicy(): IDistillationPolicy | undefined {
    return this.distillationPolicy;
  }

  /**
   * Set an optional hybrid search for query-ranked retrieval.
   *
   * When set and `context.queryText` is non-blank, `retrieveForContext` orders the
   * candidates by hybrid rank before the salience cut. Only entities that hybrid
   * search returns enter the result, plus must-include entities. An entity with no
   * lexical or semantic match drops out. If the search throws, retrieval logs a warning and
   * uses the salience order. Without a set search, retrieval is unchanged.
   *
   * @param search - A hybrid search manager, or undefined to disable query ranking.
   */
  setHybridSearch(search: Pick<HybridSearchManager, 'search'> | undefined): void {
    this.hybridSearch = search;
  }

  /**
   * Set an optional summarizer for the excluded memories.
   *
   * When set and a retrieval passes `summarizeExcluded: true`, `retrieveForContext`
   * summarizes the entities the budget or slot cut excluded. A failing summarizer
   * logs a warning and leaves `excludedSummary` unset.
   *
   * @param summarizer - A summarization service, or undefined to disable the summary.
   */
  setSummarizer(summarizer: Pick<SummarizationService, 'summarize'> | undefined): void {
    this.summarizer = summarizer;
  }

  // ==================== Token Estimation ====================

  /**
   * Estimate token count for an entity.
   *
   * Uses a simple heuristic: word count * multiplier (default 1.3).
   * Includes name, entityType, and all observations.
   *
   * @param entity - Entity to estimate tokens for
   * @returns Estimated token count
   */
  estimateTokens(entity: AgentEntity): number {
    const parts: string[] = [
      entity.name,
      entity.entityType,
      ...(entity.observations ?? []),
    ];

    // Add metadata fields if present
    if (entity.memoryType) parts.push(entity.memoryType);
    if (entity.sessionId) parts.push(entity.sessionId);
    if (entity.taskId) parts.push(entity.taskId);

    return estimateTokensFromText(parts.join(' '), this.config.tokenMultiplier);
  }

  /**
   * Estimate total tokens for multiple entities.
   *
   * @param entities - Entities to estimate
   * @returns Total estimated tokens
   */
  estimateTotalTokens(entities: AgentEntity[]): number {
    return entities.reduce((sum, e) => sum + this.estimateTokens(e), 0);
  }

  // ==================== Prioritization ====================

  /**
   * Prioritize entities to fit within token budget.
   *
   * Uses a greedy algorithm that selects entities by salience/token ratio
   * to maximize total salience within the budget constraint.
   *
   * @param entities - Candidate entities
   * @param budget - Maximum tokens allowed
   * @param context - Salience context for scoring
   * @param mustInclude - Entity names that must be included
   * @param options - Prioritization options (`maxSlots` caps the number of selected entities)
   * @returns Prioritized entities and excluded entities
   */
  async prioritize(
    entities: AgentEntity[],
    budget: number,
    context: SalienceContext = {},
    mustInclude: string[] = [],
    options: PrioritizeOptions = {}
  ): Promise<{ selected: ScoredEntity[]; excluded: ExcludedEntity[] }> {
    const mustIncludeSet = new Set(mustInclude);
    const slotCap =
      options.maxSlots !== undefined && Number.isFinite(options.maxSlots) && options.maxSlots >= 0
        ? Math.floor(options.maxSlots)
        : Infinity;

    // Score all entities
    const scored = await this.salienceEngine.rankEntitiesBySalience(entities, context);

    // Calculate tokens for each
    const estimate = options.tokenEstimator ?? ((e: AgentEntity) => this.estimateTokens(e));
    const withTokens = scored.map((s) => ({
      ...s,
      tokens: estimate(s.entity),
    }));

    // Separate must-include from optional
    const required = withTokens.filter((s) => mustIncludeSet.has(s.entity.name));
    const optional = withTokens.filter((s) => !mustIncludeSet.has(s.entity.name));

    // Calculate salience/token efficiency for optional entities
    const withEfficiency = optional.map((s) => ({
      ...s,
      efficiency: s.tokens > 0 ? s.salienceScore / s.tokens : 0,
    }));

    if (options.preserveOrder) {
      // Keep the input order (for example, hybrid rank) for greedy selection
      const inputIndex = new Map(entities.map((e, index) => [e.name, index]));
      withEfficiency.sort(
        (a, b) => (inputIndex.get(a.entity.name) ?? 0) - (inputIndex.get(b.entity.name) ?? 0)
      );
    } else {
      // Sort by efficiency (descending) for greedy selection
      withEfficiency.sort((a, b) => b.efficiency - a.efficiency);
    }

    // Start with must-include entities
    const selected: ScoredEntity[] = required.map((r) => ({
      entity: r.entity,
      salienceScore: r.salienceScore,
      components: r.components,
    }));
    let usedTokens = required.reduce((sum, r) => sum + r.tokens, 0);

    const excluded: ExcludedEntity[] = [];

    // Check if must-include already exceeds budget
    if (usedTokens > budget) {
      // Mark some must-include as excluded (but still include them)
      // This is a warning case - must-include takes priority
    }

    // Greedily add optional entities by efficiency
    for (const candidate of withEfficiency) {
      if (selected.length >= slotCap) {
        excluded.push({
          entity: candidate.entity,
          reason: 'slot_limit',
          tokens: candidate.tokens,
          salience: candidate.salienceScore,
        });
      } else if (usedTokens + candidate.tokens <= budget) {
        selected.push({
          entity: candidate.entity,
          salienceScore: candidate.salienceScore,
          components: candidate.components,
        });
        usedTokens += candidate.tokens;
      } else {
        excluded.push({
          entity: candidate.entity,
          reason: 'budget_exceeded',
          tokens: candidate.tokens,
          salience: candidate.salienceScore,
        });
      }
    }

    return { selected, excluded };
  }

  // ==================== Main Retrieval Method ====================

  /**
   * Retrieve memories for context within token budget.
   *
   * @param options - Retrieval options
   * @returns Context package with memories, token info, and suggestions
   */
  async retrieveForContext(options: ContextRetrievalOptions): Promise<ContextPackage> {
    // Apply profile settings if specified
    const resolvedOptions = options.profile
      ? this.applyProfile(options)
      : options;

    const {
      maxTokens,
      context = {},
      includeWorkingMemory = true,
      includeEpisodicRecent = true,
      includeSemanticRelevant = true,
      mustInclude = [],
      minSalience = 0,
      maxSlots,
      composeHops,
      summarizeExcluded,
    } = resolvedOptions;

    // Effective budget after reserve
    const effectiveBudget = maxTokens - this.config.reserveBuffer;

    // Load all agent entities
    const graph = await this.storage.loadGraph();
    const allEntities = graph.entities.filter(isAgentEntity) as AgentEntity[];

    // Filter by memory type based on options
    let candidates = allEntities.filter((e) => {
      if (!includeWorkingMemory && e.memoryType === 'working') return false;
      if (!includeEpisodicRecent && e.memoryType === 'episodic') return false;
      if (!includeSemanticRelevant && e.memoryType === 'semantic') return false;
      return true;
    });

    // Apply distillation policy (Feature 4) if configured.
    // Wrap candidates as synthetic HybridSearchResults (combined score = 1.0).
    if (this.distillationPolicy) {
      const hybridInput = candidates.map((e) => ({
        entity: e as import('../types/types.js').Entity,
        scores: { semantic: 0, lexical: 0, symbolic: 0, combined: 1.0 },
        matchedLayers: [] as import('../types/types.js').HybridSearchResult['matchedLayers'],
      }));
      const distilled = await this.distillationPolicy.distill(hybridInput, {
        queryKeywords: context.queryText ? context.queryText.split(/\s+/) : [],
        sessionId: context.currentSession,
        taskDescription: context.currentTask,
      });
      const keptNames = new Set(distilled.map((d) => d.entity.name));
      candidates = candidates.filter((e) => keptNames.has(e.name));
    }

    const queryText = context.queryText?.trim();
    let queryMode = !!queryText && !!this.hybridSearch;

    if (queryMode) {
      // Query mode: hybrid search orders the candidates before the salience cut.
      // A failing search must not fail retrieval: fall back to the salience path.
      try {
        candidates = await this.rankByQuery(
          candidates,
          graph,
          queryText!,
          mustInclude,
          composeHops
        );
      } catch (err) {
        logger.warn('[ContextWindowManager.retrieveForContext] hybrid search failed, using salience order:', err);
        queryMode = false;
      }
    }

    if (!queryMode && candidates.length > this.config.maxEntitiesToConsider) {
      // Limit candidates for performance
      // Cheap metadata-only prefilter before the comparatively expensive
      // context-aware salience pass. Must-includes bypass the cap.
      candidates = this.prefilterCandidates(candidates, mustInclude);
    }

    // Each candidate's token count is needed up to three times below; memoise
    // per call (keyed by entity name) so the regex pass runs once per entity.
    const tokenMemo = new Map<string, number>();
    const estimateMemo = (e: AgentEntity): number => {
      const cached = tokenMemo.get(e.name);
      if (cached !== undefined) return cached;
      const value = this.estimateTokens(e);
      tokenMemo.set(e.name, value);
      return value;
    };

    // Prioritize within budget
    const { selected, excluded } = await this.prioritize(
      candidates,
      effectiveBudget,
      context,
      mustInclude,
      { maxSlots, preserveOrder: queryMode, tokenEstimator: estimateMemo }
    );

    // Filter by minimum salience
    const filtered = selected.filter((s) => s.salienceScore >= minSalience);
    const lowSalienceExcluded = selected
      .filter((s) => s.salienceScore < minSalience)
      .map((s) => ({
        entity: s.entity,
        reason: 'low_salience' as const,
        tokens: estimateMemo(s.entity),
        salience: s.salienceScore,
      }));

    // Calculate breakdown by memory type
    const breakdown = this.calculateBreakdown(filtered, mustInclude, estimateMemo);

    // Generate suggestions for excluded high-salience entities
    const suggestions = this.generateSuggestions(excluded);

    const allExcluded = [...excluded, ...lowSalienceExcluded];
    const excludedSummary = await this.summarizeExcluded(
      allExcluded,
      summarizeExcluded,
      queryText || undefined
    );

    // Eviction lines go last, after the excluded summary, within the remaining budget.
    const memoryTokens = filtered.reduce((sum, s) => sum + estimateMemo(s.entity), 0);
    const evictions = this.evictionLinesWithinBudget(effectiveBudget - memoryTokens);

    return this.withBudgetReport({
      memories: filtered.map((s) => s.entity),
      totalTokens: memoryTokens + evictions.tokens,
      breakdown,
      excluded: allExcluded,
      suggestions,
      excludedSummary: evictions.text ? [excludedSummary, evictions.text].filter(Boolean).join('\n') : excludedSummary,
    });
  }

  /**
   * Summarize the entities that retrieval excluded.
   *
   * Runs only when the flag is set, a summarizer is attached and at least one excluded entity
   * has observation text. A failing summarizer must not fail retrieval: it logs a warning and returns
   * undefined.
   *
   * @param excluded - Every excluded entity (budget, slot and salience cuts)
   * @param enabled - The `summarizeExcluded` option after profile resolution
   * @param query - Trimmed query text, passed to the summarizer as its focus
   * @returns The summary, or undefined when no summary was made
   */
  private async summarizeExcluded(
    excluded: ExcludedEntity[],
    enabled: boolean | undefined,
    query: string | undefined
  ): Promise<string | undefined> {
    if (!enabled || !this.summarizer || excluded.length === 0) return undefined;

    // An entity without observations has no text to summarize.
    const texts = excluded
      .map((e) => (e.entity.observations ?? []).join(' '))
      .filter((text) => text.trim().length > 0);
    if (texts.length === 0) return undefined;

    try {
      return await this.summarizer.summarize(texts, query);
    } catch (err) {
      logger.warn('[ContextWindowManager.retrieveForContext] excluded summary failed, continuing without it:', err);
      return undefined;
    }
  }

  /**
   * Add the budget-cut report to a context package.
   *
   * `sourceTokens` is `totalTokens` plus the tokens of every excluded entity.
   * `compressionRatio` is `sourceTokens / totalTokens`, or 1 when nothing is excluded.
   *
   * @param pkg - Context package without the budget-cut report
   * @returns Context package with `sourceTokens` and `compressionRatio` set
   */
  private withBudgetReport(
    pkg: Omit<ContextPackage, 'sourceTokens' | 'compressionRatio'>
  ): ContextPackage {
    const sourceTokens =
      pkg.totalTokens + pkg.excluded.reduce((sum, e) => sum + e.tokens, 0);
    const compressionRatio =
      sourceTokens === pkg.totalTokens ? 1 : sourceTokens / Math.max(pkg.totalTokens, 1);
    return { ...pkg, sourceTokens, compressionRatio };
  }

  private prefilterCandidates(
    candidates: AgentEntity[],
    mustInclude: string[],
  ): AgentEntity[] {
    const requiredNames = new Set(mustInclude);
    const required: AgentEntity[] = [];
    const optional: Array<{ entity: AgentEntity; recency: number }> = [];

    for (const entity of candidates) {
      if (requiredNames.has(entity.name)) {
        required.push(entity);
        continue;
      }
      const timestamp =
        entity.lastAccessedAt ?? entity.lastModified ?? entity.createdAt;
      const recency = timestamp ? Date.parse(timestamp) : 0;
      optional.push({
        entity,
        recency: Number.isFinite(recency) ? recency : 0,
      });
    }

    optional.sort(
      (a, b) =>
        (b.entity.importance ?? 0) - (a.entity.importance ?? 0)
        || b.recency - a.recency,
    );
    const optionalLimit = Math.max(
      0,
      this.config.maxEntitiesToConsider - required.length,
    );
    return [
      ...required,
      ...optional.slice(0, optionalLimit).map(({ entity }) => entity),
    ];
  }

  /**
   * Order candidates by hybrid search rank for query mode.
   *
   * Hybrid search runs over a graph scoped to the candidates, so hits outside the
   * candidate set never enter the result. Must-include candidates come first, in
   * candidate order, even when hybrid search does not return them.
   *
   * @param candidates - Candidates after distillation
   * @param graph - Loaded graph, used for the relations between candidates
   * @param queryText - Trimmed, non-empty query text
   * @param mustInclude - Entity names that must be included
   * @param composeHops - 1 adds the one-hop neighbors of the top hybrid results
   * @returns Candidates in query order
   */
  private async rankByQuery(
    candidates: AgentEntity[],
    graph: ReadonlyKnowledgeGraph,
    queryText: string,
    mustInclude: string[],
    composeHops: 0 | 1 | undefined
  ): Promise<AgentEntity[]> {
    const byName = new Map(candidates.map((e) => [e.name, e]));
    const scopedGraph = {
      entities: candidates,
      relations: graph.relations.filter((r) => byName.has(r.from) && byName.has(r.to)),
    };
    const hits = await this.hybridSearch!.search(scopedGraph, queryText, {
      limit: this.config.maxEntitiesToConsider,
      ...(composeHops === 1 ? { expandNeighbors: { hops: 1 }, lookFor: queryText } : {}),
    });

    const requiredNames = new Set(mustInclude);
    const ranked = candidates.filter((e) => requiredNames.has(e.name));
    const seen = new Set(ranked.map((e) => e.name));
    for (const hit of hits) {
      const entity = byName.get(hit.entity.name);
      if (entity && !seen.has(entity.name)) {
        seen.add(entity.name);
        ranked.push(entity);
      }
    }
    return ranked;
  }

  // ==================== Type-Specific Retrieval ====================

  /**
   * Retrieve working memory entities for a session.
   *
   * @param sessionId - Session to retrieve working memory for
   * @param budget - Token budget for working memory
   * @param context - Salience context
   * @returns Working memory entities within budget
   */
  async retrieveWorkingMemory(
    sessionId: string | undefined,
    budget: number,
    context: SalienceContext = {},
    graph?: ReadonlyKnowledgeGraph
  ): Promise<{ entities: AgentEntity[]; tokens: number }> {
    graph ??= await this.storage.loadGraph();
    let candidates = graph.entities
      .filter(isAgentEntity)
      .filter((e) => (e as AgentEntity).memoryType === 'working') as AgentEntity[];

    // Filter by session if provided
    if (sessionId) {
      candidates = candidates.filter((e) => e.sessionId === sessionId);
    }

    // Score and select within budget
    return this.selectWithinBudget(candidates, budget, context);
  }

  /**
   * Retrieve recent episodic memories.
   *
   * @param budget - Token budget for episodic memory
   * @param context - Salience context
   * @returns Recent episodic entities within budget
   */
  async retrieveEpisodicRecent(
    budget: number,
    context: SalienceContext = {},
    graph?: ReadonlyKnowledgeGraph
  ): Promise<{ entities: AgentEntity[]; tokens: number }> {
    graph ??= await this.storage.loadGraph();
    const episodic = graph.entities
      .filter(isAgentEntity)
      .filter((e) => (e as AgentEntity).memoryType === 'episodic') as AgentEntity[];

    // Sort by creation time (most recent first)
    const sorted = episodic.sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeB - timeA;
    });

    // Get unique sessions from recent memories
    const recentSessions = new Set<string>();
    for (const e of sorted) {
      if (e.sessionId) {
        recentSessions.add(e.sessionId);
        if (recentSessions.size >= this.config.recentSessionCount) break;
      }
    }

    // Filter to recent sessions
    const candidates = recentSessions.size > 0
      ? sorted.filter((e) => !e.sessionId || recentSessions.has(e.sessionId))
      : sorted;

    // Score and select within budget
    return this.selectWithinBudget(candidates, budget, context);
  }

  /**
   * Retrieve semantically relevant memories.
   *
   * @param budget - Token budget for semantic memory
   * @param context - Salience context
   * @returns Relevant semantic entities within budget
   */
  async retrieveSemanticRelevant(
    budget: number,
    context: SalienceContext = {},
    graph?: ReadonlyKnowledgeGraph
  ): Promise<{ entities: AgentEntity[]; tokens: number }> {
    graph ??= await this.storage.loadGraph();
    const semantic = graph.entities
      .filter(isAgentEntity)
      .filter((e) => (e as AgentEntity).memoryType === 'semantic') as AgentEntity[];

    // Score by salience (which includes context relevance)
    return this.selectWithinBudget(semantic, budget, context);
  }

  /**
   * Rank candidates by salience and keep them in that order while they fit
   * the token budget. A candidate that does not fit is skipped. Selection
   * goes on with the next candidate.
   *
   * @internal
   */
  private async selectWithinBudget(
    candidates: AgentEntity[],
    budget: number,
    context: SalienceContext
  ): Promise<{ entities: AgentEntity[]; tokens: number }> {
    const scored = await this.salienceEngine.rankEntitiesBySalience(candidates, context);
    const selected: AgentEntity[] = [];
    let usedTokens = 0;

    for (const s of scored) {
      const tokens = this.estimateTokens(s.entity);
      if (usedTokens + tokens <= budget) {
        selected.push(s.entity);
        usedTokens += tokens;
      }
    }

    return { entities: selected, tokens: usedTokens };
  }

  /**
   * Retrieve must-include entities with budget warning.
   *
   * @param names - Entity names to include
   * @param budget - Available budget
   * @returns Entities, tokens used, and any warnings
   */
  async retrieveMustInclude(
    names: string[],
    budget: number
  ): Promise<{ entities: AgentEntity[]; tokens: number; warnings: string[] }> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const warnings: string[] = [];
    const entities: AgentEntity[] = [];
    let totalTokens = 0;

    for (const name of names) {
      const entity = this.storage.getEntityByName(name);
      if (entity && isAgentEntity(entity)) {
        const agentEntity = entity as AgentEntity;
        const tokens = this.estimateTokens(agentEntity);
        entities.push(agentEntity);
        totalTokens += tokens;
      } else {
        warnings.push(`Must-include entity '${name}' not found`);
      }
    }

    if (totalTokens > budget) {
      warnings.push(
        `Must-include entities (${totalTokens} tokens) exceed available budget (${budget} tokens)`
      );
    }

    return { entities, tokens: totalTokens, warnings };
  }

  /**
   * Retrieve memories with budget allocation across memory types.
   *
   * Allocates budget percentages to each memory type:
   * - Working: 30% (configurable)
   * - Episodic: 30% (configurable)
   * - Semantic: 40% (configurable)
   *
   * Must-include entities are subtracted from total first.
   *
   * `maxSlots` caps the combined result; must-include entities are never cut.
   *
   * `sourceTokens` is a lower bound. Only low-salience and slot-limit exclusions are
   * tracked here, because the per-type retrievals do not report their budget cuts.
   *
   * @param options - Retrieval options
   * @returns Context package with allocated retrieval
   */
  async retrieveWithBudgetAllocation(
    options: ContextRetrievalOptions
  ): Promise<ContextPackage> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    // Apply profile settings if specified
    const resolvedOptions = options.profile
      ? this.applyProfile(options)
      : options;

    const {
      maxTokens,
      context = {},
      includeWorkingMemory = true,
      includeEpisodicRecent = true,
      includeSemanticRelevant = true,
      mustInclude = [],
      minSalience = 0,
      maxSlots,
    } = resolvedOptions;

    const effectiveBudget = maxTokens - this.config.reserveBuffer;
    const allSuggestions: string[] = [];
    const allExcluded: ExcludedEntity[] = [];

    // Handle must-include first
    const mustIncludeResult = await this.retrieveMustInclude(mustInclude, effectiveBudget);
    allSuggestions.push(...mustIncludeResult.warnings);

    // Remaining budget after must-include
    const remainingBudget = Math.max(0, effectiveBudget - mustIncludeResult.tokens);

    // Calculate allocated budgets
    const workingBudget = includeWorkingMemory
      ? Math.floor(remainingBudget * this.config.workingBudgetPct)
      : 0;
    const episodicBudget = includeEpisodicRecent
      ? Math.floor(remainingBudget * this.config.episodicBudgetPct)
      : 0;
    const semanticBudget = includeSemanticRelevant
      ? Math.floor(remainingBudget * this.config.semanticBudgetPct)
      : 0;

    // Retrieve from each source — load the graph once and share the snapshot
    const graph = await this.storage.loadGraph();

    const workingResult = includeWorkingMemory
      ? await this.retrieveWorkingMemory(context.currentSession, workingBudget, context, graph)
      : { entities: [], tokens: 0 };

    const episodicResult = includeEpisodicRecent
      ? await this.retrieveEpisodicRecent(episodicBudget, context, graph)
      : { entities: [], tokens: 0 };

    const semanticResult = includeSemanticRelevant
      ? await this.retrieveSemanticRelevant(semanticBudget, context, graph)
      : { entities: [], tokens: 0 };

    // Combine all memories
    const allMemories = [
      ...mustIncludeResult.entities,
      ...workingResult.entities,
      ...episodicResult.entities,
      ...semanticResult.entities,
    ];

    // Deduplicate by name (must-include takes priority)
    const seen = new Set<string>();
    const deduped: AgentEntity[] = [];
    for (const e of allMemories) {
      if (!seen.has(e.name)) {
        seen.add(e.name);
        deduped.push(e);
      }
    }

    // Filter by minimum salience
    const scored = await this.salienceEngine.rankEntitiesBySalience(deduped, context);
    const mustIncludeSet = new Set(mustInclude);
    const aboveMinSalience = scored.filter(
      (s) => s.salienceScore >= minSalience || mustIncludeSet.has(s.entity.name)
    );

    // Apply the slot cap: must-include entities stay, the rest keep salience order
    const { kept: filtered, slotExcluded } = this.applySlotCap(
      aboveMinSalience,
      mustIncludeSet,
      maxSlots
    );

    // Track low salience exclusions
    const lowSalienceExcluded = scored
      .filter((s) => s.salienceScore < minSalience && !mustIncludeSet.has(s.entity.name))
      .map((s) => ({
        entity: s.entity,
        reason: 'low_salience' as const,
        tokens: this.estimateTokens(s.entity),
        salience: s.salienceScore,
      }));
    allExcluded.push(...lowSalienceExcluded, ...slotExcluded);

    // Calculate breakdown
    const breakdown: TokenBreakdown = {
      working: workingResult.tokens,
      episodic: episodicResult.tokens,
      semantic: semanticResult.tokens,
      procedural: 0,
      mustInclude: mustIncludeResult.tokens,
    };

    return this.withBudgetReport({
      memories: filtered.map((s) => s.entity),
      totalTokens: this.estimateTotalTokens(filtered.map((s) => s.entity)),
      breakdown,
      excluded: allExcluded,
      suggestions: allSuggestions,
    });
  }

  // ==================== Helper Methods ====================

  /**
   * Cap a salience-ordered list at `maxSlots` entities.
   *
   * Must-include entities count against the cap and are never cut.
   * The other entities keep their order until the cap is full.
   *
   * @param scored - Entities in descending salience order
   * @param mustIncludeSet - Names that are never cut
   * @param maxSlots - Maximum number of entities, or unset for no cap
   * @returns Kept entities in the input order, and the entities cut with reason `slot_limit`
   */
  private applySlotCap(
    scored: ScoredEntity[],
    mustIncludeSet: Set<string>,
    maxSlots: number | undefined
  ): { kept: ScoredEntity[]; slotExcluded: ExcludedEntity[] } {
    if (maxSlots === undefined || !Number.isFinite(maxSlots) || maxSlots < 0) {
      return { kept: scored, slotExcluded: [] };
    }

    let free = Math.floor(maxSlots) - scored.filter((s) => mustIncludeSet.has(s.entity.name)).length;
    const kept: ScoredEntity[] = [];
    const slotExcluded: ExcludedEntity[] = [];
    for (const s of scored) {
      if (mustIncludeSet.has(s.entity.name) || free-- > 0) {
        kept.push(s);
      } else {
        slotExcluded.push({
          entity: s.entity,
          reason: 'slot_limit',
          tokens: this.estimateTokens(s.entity),
          salience: s.salienceScore,
        });
      }
    }
    return { kept, slotExcluded };
  }

  /**
   * Calculate token breakdown by memory type.
   */
  private calculateBreakdown(
    entities: ScoredEntity[],
    mustInclude: string[],
    estimate: (entity: AgentEntity) => number = (e) => this.estimateTokens(e)
  ): TokenBreakdown {
    const mustIncludeSet = new Set(mustInclude);
    const breakdown: TokenBreakdown = {
      working: 0,
      episodic: 0,
      semantic: 0,
      procedural: 0,
      mustInclude: 0,
    };

    for (const scored of entities) {
      const tokens = estimate(scored.entity);

      if (mustIncludeSet.has(scored.entity.name)) {
        breakdown.mustInclude += tokens;
      } else {
        const memType = scored.entity.memoryType ?? 'working';
        if (memType in breakdown) {
          breakdown[memType as keyof Omit<TokenBreakdown, 'mustInclude'>] += tokens;
        }
      }
    }

    return breakdown;
  }

  /**
   * Generate suggestions for high-salience excluded entities.
   */
  private generateSuggestions(excluded: ExcludedEntity[]): string[] {
    const suggestions: string[] = [];

    // Find high-salience excluded entities
    const highSalience = excluded
      .filter((e) => (e.salience ?? 0) > 0.5)
      .sort((a, b) => (b.salience ?? 0) - (a.salience ?? 0))
      .slice(0, 3);

    for (const e of highSalience) {
      suggestions.push(
        `Consider including '${e.entity.name}' (salience: ${(e.salience ?? 0).toFixed(2)}, tokens: ${e.tokens}) if budget increases`
      );
    }

    if (excluded.length > 5) {
      suggestions.push(
        `${excluded.length} entities excluded due to budget constraints`
      );
    }

    return suggestions;
  }

  // ==================== Spillover Handling ====================

  /**
   * Handle spillover when content exceeds budget.
   * Tracks excluded entities, generates suggestions, and provides pagination cursor.
   *
   * @param excluded - Entities that were excluded
   * @param _context - Salience context. The method does not read this value.
   * @param pageSize - Number of entities per page (default: 10)
   * @returns Spillover result with pagination support
   */
  handleSpillover(
    excluded: ExcludedEntity[],
    _context: SalienceContext = {},
    pageSize: number = 10
  ): SpilloverResult {
    // Sort by salience for priority preservation
    const sorted = [...excluded].sort(
      (a, b) => (b.salience ?? 0) - (a.salience ?? 0)
    );

    // Calculate total spillover
    const spilledTokens = sorted.reduce((sum, e) => sum + e.tokens, 0);

    // Generate pagination cursor based on lowest salience entity in current context
    const nextPageCursor = sorted.length > pageSize
      ? this.createPageCursor(sorted[pageSize - 1])
      : undefined;

    // Generate suggestions for follow-up
    const suggestions = this.generateSpilloverSuggestions(sorted, spilledTokens);

    // Record the spilled span from entity addresses only; never invent one.
    this.evictionIndex?.recordSpill(sorted.map((s) => s.entity.interactionAddr), suggestions[0] ?? `${sorted.length} entities spilled`, spilledTokens);

    return {
      spilledEntities: sorted.slice(0, pageSize),
      suggestions,
      spilledTokens,
      nextPageCursor,
    };
  }

  /**
   * Retrieve next page of spillover content.
   *
   * @param cursor - Pagination cursor from previous spillover
   * @param budget - Token budget for this page
   * @param context - Salience context
   * @returns Next page of entities and updated cursor
   */
  async retrieveSpilloverPage(
    cursor: string,
    budget: number,
    context: SalienceContext = {}
  ): Promise<{ entities: AgentEntity[]; nextCursor?: string; tokens: number }> {
    const { maxSalience } = this.parsePageCursor(cursor);

    // Get all entities below the cursor salience
    const graph = await this.storage.loadGraph();
    const allEntities = graph.entities.filter(isAgentEntity) as AgentEntity[];

    // Score and filter by cursor
    const scored = await this.salienceEngine.rankEntitiesBySalience(allEntities, context);
    const belowCursor = scored.filter((s) => s.salienceScore < maxSalience);

    // Select within budget
    const selected: AgentEntity[] = [];
    let usedTokens = 0;
    let lastSalience = maxSalience;

    for (const s of belowCursor) {
      const tokens = this.estimateTokens(s.entity);
      if (usedTokens + tokens <= budget) {
        selected.push(s.entity);
        usedTokens += tokens;
        lastSalience = s.salienceScore;
      } else {
        break;
      }
    }

    // Create cursor for next page if more content remains
    const remaining = belowCursor.filter(
      (s) => !selected.some((e) => e.name === s.entity.name)
    );
    const nextCursor = remaining.length > 0
      ? this.createPageCursor({
          entity: selected[selected.length - 1] ?? belowCursor[0].entity,
          reason: 'budget_exceeded',
          tokens: 0,
          salience: lastSalience,
        })
      : undefined;

    return {
      entities: selected,
      nextCursor,
      tokens: usedTokens,
    };
  }

  /**
   * Create pagination cursor from excluded entity.
   * @internal
   */
  private createPageCursor(excluded: ExcludedEntity): string {
    return Buffer.from(
      JSON.stringify({
        maxSalience: excluded.salience ?? 0,
        lastEntity: excluded.entity.name,
      })
    ).toString('base64');
  }

  /**
   * Parse pagination cursor.
   * @internal
   */
  private parsePageCursor(cursor: string): { maxSalience: number; lastEntity: string } {
    try {
      return JSON.parse(Buffer.from(cursor, 'base64').toString('utf-8'));
    } catch {
      return { maxSalience: 1.0, lastEntity: '' };
    }
  }

  /**
   * Generate suggestions for spillover content.
   * @internal
   */
  private generateSpilloverSuggestions(
    spilledEntities: ExcludedEntity[],
    spilledTokens: number
  ): string[] {
    const suggestions: string[] = [];

    if (spilledEntities.length > 0) {
      // Suggest high-priority content
      const highPriority = spilledEntities.filter((e) => (e.salience ?? 0) > 0.7);
      if (highPriority.length > 0) {
        suggestions.push(
          `${highPriority.length} high-salience memories available for follow-up retrieval`
        );
      }

      // Token summary
      suggestions.push(
        `${spilledTokens} tokens of content available in next page(s)`
      );

      // Memory type breakdown
      const byType = new Map<string, number>();
      for (const e of spilledEntities) {
        const type = e.entity.memoryType ?? 'unknown';
        byType.set(type, (byType.get(type) ?? 0) + 1);
      }
      const typeBreakdown = Array.from(byType.entries())
        .map(([type, count]) => `${count} ${type}`)
        .join(', ');
      suggestions.push(`Spillover breakdown: ${typeBreakdown}`);
    }

    return suggestions;
  }

  // ==================== Diversity Enforcement ====================

  /**
   * Enforce diversity in selected entities by detecting and replacing duplicates.
   *
   * @param entities - Selected entities to check
   * @param candidates - Pool of candidate replacements
   * @param _context - Salience context. The method does not read this value.
   * @returns Diversified entities and replaced entities
   */
  async enforceDiversity(
    entities: ScoredEntity[],
    candidates: ScoredEntity[],
    _context: SalienceContext = {}
  ): Promise<{ diversified: ScoredEntity[]; replaced: Array<{ original: AgentEntity; replacement: AgentEntity }> }> {
    if (!this.config.enforceDiversity || entities.length <= 1) {
      return { diversified: entities, replaced: [] };
    }

    const diversified: ScoredEntity[] = [];
    const replaced: Array<{ original: AgentEntity; replacement: AgentEntity }> = [];
    const usedNames = new Set<string>();

    for (let i = 0; i < entities.length; i++) {
      const current = entities[i];
      let isDuplicate = false;

      // Check similarity against already diversified entities
      for (const included of diversified) {
        const similarity = this.salienceEngine.calculateEntitySimilarity(
          current.entity,
          included.entity
        );

        if (similarity > this.config.diversityThreshold) {
          isDuplicate = true;
          break;
        }
      }

      if (!isDuplicate) {
        diversified.push(current);
        usedNames.add(current.entity.name);
      } else {
        // Find a diverse replacement from candidates
        const replacement = this.findDiverseReplacement(
          current,
          diversified,
          candidates,
          usedNames
        );

        if (replacement) {
          diversified.push(replacement);
          usedNames.add(replacement.entity.name);
          replaced.push({
            original: current.entity,
            replacement: replacement.entity,
          });
        }
        // If no replacement found, skip this entity
      }
    }

    return { diversified, replaced };
  }

  /**
   * Find a diverse replacement for a duplicate entity.
   * @internal
   */
  private findDiverseReplacement(
    _duplicate: ScoredEntity,
    diversified: ScoredEntity[],
    candidates: ScoredEntity[],
    usedNames: Set<string>
  ): ScoredEntity | null {
    // Sort candidates by salience (descending)
    const sortedCandidates = [...candidates].sort(
      (a, b) => b.salienceScore - a.salienceScore
    );

    for (const candidate of sortedCandidates) {
      // Skip if already used
      if (usedNames.has(candidate.entity.name)) continue;

      // Check diversity against all diversified entities
      let isDiverse = true;
      for (const included of diversified) {
        const similarity = this.salienceEngine.calculateEntitySimilarity(
          candidate.entity,
          included.entity
        );

        if (similarity > this.config.diversityThreshold) {
          isDiverse = false;
          break;
        }
      }

      if (isDiverse) {
        return candidate;
      }
    }

    return null;
  }

  /**
   * Calculate diversity score for a set of entities.
   * Higher score means more diverse content.
   *
   * @param entities - Entities to evaluate
   * @returns Diversity score between 0 and 1
   */
  calculateDiversityScore(entities: AgentEntity[]): number {
    if (entities.length <= 1) return 1.0;

    let totalSimilarity = 0;
    let comparisons = 0;

    for (let i = 0; i < entities.length; i++) {
      for (let j = i + 1; j < entities.length; j++) {
        const similarity = this.salienceEngine.calculateEntitySimilarity(
          entities[i],
          entities[j]
        );
        totalSimilarity += similarity;
        comparisons++;
      }
    }

    // Invert: low similarity = high diversity
    const avgSimilarity = comparisons > 0 ? totalSimilarity / comparisons : 0;
    return 1 - avgSimilarity;
  }

  // ==================== Profile Support ====================

  /**
   * Apply profile settings to retrieval options.
   *
   * Resolves 'auto' profiles by inferring from query text, then merges
   * profile configuration (salience context, budget allocation, max tokens)
   * with the provided options. Explicit option values take precedence over
   * profile defaults.
   *
   * @param options - Original retrieval options with profile set
   * @returns Options with profile settings applied
   * @internal
   */
  private applyProfile(options: ContextRetrievalOptions): ContextRetrievalOptions {
    const profile = options.profile!;
    const profileName = profile === 'auto'
      ? this.contextProfileManager.inferProfile(options.context?.queryText ?? '')
      : profile;

    let profileConfig: ProfileConfig;
    try {
      profileConfig = this.contextProfileManager.getProfile(profileName);
    } catch {
      // Unknown profile - return options unchanged
      return options;
    }

    // Build salience context from profile
    const profileContext = this.contextProfileManager.buildSalienceContext(
      profileName,
      options.context
    );

    // Merge profile budget allocation with config defaults
    // Profile values are used unless explicitly provided in options
    const result: ContextRetrievalOptions = {
      ...options,
      context: profileContext,
      maxTokens: options.maxTokens ?? profileConfig.maxTokens ?? this.config.defaultMaxTokens,
      composeHops: options.composeHops ?? profileConfig.retrieval?.composeHops,
      summarizeExcluded:
        options.summarizeExcluded ?? profileConfig.retrieval?.summarizeExcluded,
    };

    return result;
  }

  /**
   * Get the context profile manager for registering custom profiles.
   *
   * @returns ContextProfileManager instance
   */
  getContextProfileManager(): ContextProfileManager {
    return this.contextProfileManager;
  }

  /**
   * Get current configuration.
   */
  getConfig(): Readonly<Required<ContextWindowManagerConfig>> {
    return { ...this.config };
  }

  // ==================== Wake-Up Context ====================

  /**
   * Estimate token count for a plain string.
   * Uses the same word-count heuristic as estimateTokens(entity).
   */
  private estimateStringTokens(text: string): number {
    return estimateTokensFromText(text, this.config.tokenMultiplier);
  }

  /**
   * Generate compact wake-up context for LLM system prompts.
   * L0 (~100 tokens): identity from ProfileManager static facts.
   * L1 (~500 tokens): top entities by importance, formatted compactly.
   */
  async wakeUp(options: WakeUpOptions = {}): Promise<WakeUpResult> {
    const maxL0 = options.maxL0Tokens ?? 100;
    const maxL1 = options.maxL1Tokens ?? 500;
    const maxL1_5 = options.maxL1_5Tokens ?? 200;
    const maxProjectCtx = options.maxProjectContextTokens ?? 300;
    const includeL1 = options.includeL1 ?? true;
    const includeL1_5 = options.includeL1_5 ?? true;

    // Project context (Phase PC B): structured project knowledge from
    // the active ProjectContextRecord. Empty when no projectId is set
    // or no record exists. Dynamic import mirrors the L0 / L1.5 pattern.
    let projectContext = '';
    let projectContextTokens = 0;
    if (options.projectId) {
      try {
        const { ProjectContextManager } = await import('./ProjectContextManager.js');
        const { EntityManager } = await import('../core/EntityManager.js');
        const concreteStorage = this.storage as GraphStorage;
        const pcm = new ProjectContextManager(
          concreteStorage,
          new EntityManager(concreteStorage),
        );
        // Budget converted chars≈tokens*4 (matches estimateStringTokens'
        // implicit char-per-token model); forContext truncates with an
        // ellipsis when over budget.
        projectContext = await pcm.forContext(options.projectId, {
          budgetChars: maxProjectCtx * 4,
        });
        projectContextTokens = this.estimateStringTokens(projectContext);
      } catch (err) {
        if (!(err instanceof Error && err.message.includes('Cannot find module'))) {
          logger.error('[ContextWindowManager.wakeUp] project context loading failed:', err);
        }
      }
    }

    // L0: Profile static facts
    let l0 = '';
    try {
      const { ProfileManager } = await import('./ProfileManager.js');
      const { EntityManager } = await import('../core/EntityManager.js');
      const { ObservationManager } = await import('../core/ObservationManager.js');
      // EntityManager / ObservationManager are typed for the concrete
      // GraphStorage. ContextWindowManager holds the broader IGraphStorage,
      // so the cast asserts the runtime is in fact a GraphStorage. Both
      // shipping implementations (GraphStorage, SQLiteStorage) satisfy the
      // interface — but only GraphStorage exposes the mutex/graph helpers
      // those managers reach into. Tracked under the storage-abstraction
      // refactor in the codebase-health backlog.
      const concreteStorage = this.storage as GraphStorage;
      const pm = new ProfileManager(
        concreteStorage,
        new EntityManager(concreteStorage),
        new ObservationManager(concreteStorage),
      );
      const profile = await pm.getProfile({ projectId: options.projectId });
      if (profile.static.length > 0) {
        l0 = profile.static.join('. ') + '.';
        while (this.estimateStringTokens(l0) > maxL0 && l0.length > 10) {
          const lastDot = l0.lastIndexOf('.', l0.length - 2);
          if (lastDot <= 0) break;
          l0 = l0.slice(0, lastDot + 1);
        }
      }
    } catch (err) {
      if (!(err instanceof Error && err.message.includes('Cannot find module'))) {
        logger.error('[ContextWindowManager.wakeUp] L0 profile loading failed:', err);
      }
    }

    // L1.5: Pending prospective intentions for the current session.
    // Relies on `getPending()` ordering — earliest fire-time first.
    let l1_5 = '';
    let l1_5Tokens = 0;
    let pendingIntentionCount = 0;
    if (includeL1_5) {
      try {
        const { ProspectiveMemoryManager } = await import('./ProspectiveMemoryManager.js');
        const pmm = new ProspectiveMemoryManager(this.storage);
        const pending = await pmm.getPending({ sessionId: options.sessionId });
        const lines: string[] = [];
        for (const intention of pending) {
          const content = intention.observations[0] ?? '';
          const prefix = formatTriggerPrefix(intention.trigger);
          const line = `${prefix} ${content}`;
          const lineTokens = this.estimateStringTokens(line);
          if (l1_5Tokens + lineTokens > maxL1_5) break;
          lines.push(line);
          l1_5Tokens += lineTokens;
          pendingIntentionCount++;
        }
        l1_5 = lines.join('\n');
      } catch (err) {
        // Mirror L0's guard: a missing module is an expected
        // "feature unavailable" outcome, not an error worth logging.
        if (!(err instanceof Error && err.message.includes('Cannot find module'))) {
          logger.error('[ContextWindowManager.wakeUp] L1.5 prospective loading failed:', err);
        }
      }
    }

    // L1: Top entities by importance
    let l1 = '';
    let entityCount = 0;
    if (includeL1) {
      try {
        const graph = await this.storage.loadGraph();
        let entities = graph.entities.filter(
          (e) => e.isLatest !== false && e.entityType !== 'profile' && e.entityType !== 'diary'
        );
        if (options.projectId) {
          entities = entities.filter((e) => e.projectId === options.projectId);
        }
        const sorted = [...entities].sort((a, b) => (b.importance ?? 0) - (a.importance ?? 0));

        const lines: string[] = [];
        let tokenCount = 0;
        for (const e of sorted) {
          const obs = e.observations?.slice(0, 3).join('; ') ?? '';
          const line = `[${e.entityType}] ${e.name}: ${obs}`;
          const lineTokens = this.estimateStringTokens(line);
          if (tokenCount + lineTokens > maxL1) break;
          lines.push(line);
          tokenCount += lineTokens;
          entityCount++;
        }
        l1 = lines.join('\n');
      } catch (err) {
        logger.error('[ContextWindowManager.wakeUp] L1 entity loading failed:', err);
      }
    }

    // Apply compression if requested (only if it actually saves tokens)
    if (options.compress && l1) {
      try {
        const level = typeof options.compress === 'string' ? options.compress : 'medium';
        const compressResult = this.compressForContext(l1, { level });
        if (compressResult.stats.savedTokens > 0) {
          l1 = compressResult.compressed;
        }
        // else: compression skipped — legend overhead exceeds savings
      } catch (err) {
        logger.error('[ContextWindowManager.wakeUp] Compression failed, using uncompressed:', err);
        // Fall through with uncompressed l1
      }
    }

    // RS-27: shared instructions extend L0 and matched skills extend L1, each within the budget left after existing content.
    if (options.knowledge) {
      const k = await knowledgeLayersForWakeUp(options.knowledge, options.taskHint ?? '', {
        maxL0Tokens: maxL0 - this.estimateStringTokens(l0),
        maxL1Tokens: maxL1 - this.estimateStringTokens(l1),
        multiplier: this.config.tokenMultiplier,
      });
      l0 = [l0, k.l0].filter(Boolean).join('\n\n');
      l1 = [l1, k.l1].filter(Boolean).join('\n');
    }

    // Eviction lines go last in L1, within the L1 budget.
    const evictions = this.evictionLinesWithinBudget(maxL1 - this.estimateStringTokens(l1)).text;
    if (evictions) l1 = l1 ? `${l1}\n${evictions}` : evictions;

    const totalTokens =
      projectContextTokens +
      this.estimateStringTokens(l0) +
      l1_5Tokens +
      this.estimateStringTokens(l1);
    return { projectContext, l0, l1_5, l1, totalTokens, entityCount, pendingIntentionCount };
  }

  // ==================== Context Compression ====================

  /** Unicode abbreviation map for aggressive-level compression (code keywords). */
  private static readonly COMMON_PATTERNS: Record<string, string> = {
    'function ': 'ƒ ',
    'return ': 'ʀ ',
    'const ': 'ᴄ ',
    'export ': 'ᴇ ',
    'import ': 'ɪ ',
    'interface ': 'ɪɴᴛ ',
    'class ': 'ᴄʟs ',
    'async ': 'ᴀ ',
    'await ': 'ᴀᴡ ',
    'undefined': 'ᴜɴᴅ',
    'null': 'ɴᴜʟ',
    'true': 'ᴛ',
    'false': 'ꜰ',
    '```typescript': '```ts',
    '```javascript': '```js',
    '## ': '⸫ ',
    '### ': '⸬ ',
    '#### ': '⸭ ',
    '"description"': '"desc"',
    '"dependencies"': '"deps"',
    '"devDependencies"': '"devDeps"',
    '"repository"': '"repo"',
    '"homepage"': '"home"',
    '"keywords"': '"keys"',
    '"license"': '"lic"',
    '"version"': '"ver"',
    '"required"': '"req"',
    '"optional"': '"opt"',
    '"default"': '"def"',
    '"example"': '"ex"',
    '"properties"': '"props"',
    '"additionalProperties"': '"addProps"',
    'node_modules/': 'nm/',
    'src/': 's/',
    'dist/': 'd/',
    'test/': 't/',
    'tests/': 't/',
    '.typescript': '.ts',
    '.javascript': '.js',
  };

  private static readonly COMMON_PATTERN_ENTRIES: ReadonlyArray<readonly [string, string]> =
    Object.entries(ContextWindowManager.COMMON_PATTERNS);

  /**
   * Compress text for token-efficient context loading.
   * Finds repeated substrings, replaces with paragraph-sign codes, generates a legend.
   * Inspired by the CTON compress-for-context tool.
   */
  compressForContext(
    text: string,
    options?: { level?: CompressionLevel }
  ): ContextCompressionResult {
    const level = options?.level ?? 'medium';
    let compressed = text;
    const legend: Record<string, string> = {};

    // Normalize whitespace
    if (level !== 'light') {
      compressed = compressed.replace(/[ \t]+/g, ' ');
      compressed = compressed.replace(/\n{3,}/g, '\n\n');
    }

    // Apply common keyword patterns at aggressive level
    if (level === 'aggressive') {
      const patternResult = this.applyCommonPatterns(compressed);
      compressed = patternResult.text;
      Object.assign(legend, patternResult.legend);
    }

    // Find and replace repeated substrings
    const minLength = level === 'light' ? 8 : level === 'medium' ? 6 : 5;
    const minOccurrences = level === 'light' ? 4 : 3;
    // Cap at 36 so abbreviation codes stay single-character (§0–§z in base-36)
    const maxSubstrings = level === 'light' ? 20 : level === 'medium' ? 30 : 36;

    const substrings = this.findRepeatedSubstrings(compressed, minLength, minOccurrences, maxSubstrings);

    if (substrings.length > 0) {
      const totalSavings = substrings.reduce((sum, s) => sum + s.savings, 0);
      if (totalSavings > 5) {
        const result = this.applySubstringCompression(compressed, substrings);
        Object.assign(legend, result.legend);
        compressed = result.compressed;
      }
    }

    // Prepend legend if any abbreviations were made
    const legendEntries = Object.entries(legend);
    const hasLegend = legendEntries.length > 0;
    if (hasLegend) {
      const legendStr =
        '=== Legend ===\n' +
        legendEntries
          .map(([a, f]) => `${a} = ${f}`)
          .join('\n') +
        '\n=============\n\n';
      compressed = legendStr + compressed;
    }

    const originalTokens = this.estimateStringTokens(text);
    const compressedTokens = hasLegend
      ? this.estimateStringTokens(compressed)
      : originalTokens;
    const savedTokens = Math.max(0, originalTokens - compressedTokens);

    return {
      compressed: hasLegend ? compressed : text,
      legend,
      stats: {
        originalTokens,
        compressedTokens,
        savedTokens,
        savedPercent:
          originalTokens > 0
            ? Math.round((savedTokens / originalTokens) * 100)
            : 0,
      },
    };
  }

  /**
   * Compress entities for context loading. Formats entities as compact text,
   * then applies compression. Sorted by importance descending.
   */
  compressEntitiesForContext(
    entities: Entity[],
    options?: { level?: CompressionLevel; maxTokens?: number }
  ): ContextCompressionResult & { entityCount: number } {
    const sorted = [...entities]
      .filter((e) => e.entityType !== 'profile' && e.entityType !== 'diary')
      .sort((a, b) => (b.importance ?? 0) - (a.importance ?? 0));

    const lines: string[] = [];
    let tokenCount = 0;
    let entityCount = 0;
    const maxTokens = options?.maxTokens ?? Infinity;

    for (const e of sorted) {
      const obs = e.observations?.slice(0, 3).join('; ') ?? '';
      const line = `[${e.entityType}] ${e.name}: ${obs}`;
      const lineTokens = this.estimateStringTokens(line);
      if (tokenCount + lineTokens > maxTokens) break;
      lines.push(line);
      tokenCount += lineTokens;
      entityCount++;
    }

    const raw = lines.join('\n');
    const result = this.compressForContext(raw, { level: options?.level });
    return { ...result, entityCount };
  }

  // ==================== Compression Helpers ====================

  /**
   * Find repeated substrings and calculate compression potential.
   * Returns substrings sorted by net savings (highest first).
   * @internal
   */
  private findRepeatedSubstrings(
    text: string,
    minLength: number,
    minOccurrences: number,
    maxSubstrings: number = 36
  ): Array<{ substring: string; count: number; savings: number }> {
    const len = text.length;
    // Early return for text that can't possibly have repeated substrings
    if (len < minLength * 2) return [];

    // 4-char counting filter (lossless: zero false negatives). Any substring
    // of length >= 4 occurring >= minOccurrences times must have both its
    // 4-char prefix and 4-char suffix occur >= minOccurrences times.
    const useGram4 = minLength >= 4 && len >= 4;
    let gram4: Uint32Array | null = null;
    let gram4Hash: Uint16Array | null = null;
    if (useGram4) {
      gram4 = new Uint32Array(GRAM4_BUCKETS);
      gram4Hash = new Uint16Array(len);
      let c0 = text.charCodeAt(0);
      let c1 = text.charCodeAt(1);
      let c2 = text.charCodeAt(2);
      const limit = len - 3;
      for (let i = 0; i < limit; i++) {
        const c3 = text.charCodeAt(i + 3);
        const h = (((((c0 * 31 + c1) | 0) * 31 + c2) | 0) * 31 + c3) & GRAM4_MASK;
        gram4Hash[i] = h;
        gram4[h]++;
        c0 = c1;
        c1 = c2;
        c2 = c3;
      }
    }

    // Single linear pass to record token boundaries and O(1) prefix sums for
    // whitespace and bracket counts (replaces regex split + per-ngram regexes).
    const tokEnds = new Int32Array(len + 1);
    const prefixWs = new Int32Array(len + 1);
    const prefixOpen = new Int32Array(len + 1);
    const prefixClose = new Int32Array(len + 1);

    let tokCount = 0;
    let wsAcc = 0;
    let openAcc = 0;
    let closeAcc = 0;
    let pos = 0;
    while (pos < len) {
      const cls = classifyCompressionChar(text, pos);
      if (cls === CHAR_WS) {
        let runEnd = pos + 1;
        while (runEnd < len && classifyCompressionChar(text, runEnd) === CHAR_WS) {
          runEnd++;
        }
        wsAcc += runEnd - pos;
        pos = runEnd;
      } else if (cls === CHAR_DELIM) {
        pos++;
      } else if (cls === CHAR_OPEN) {
        openAcc++;
        pos++;
      } else if (cls === CHAR_CLOSE) {
        closeAcc++;
        pos++;
      } else {
        let runEnd = pos + 1;
        while (runEnd < len && classifyCompressionChar(text, runEnd) === CHAR_WORD) {
          runEnd++;
        }
        pos = runEnd;
      }
      tokCount++;
      tokEnds[tokCount] = pos;
      prefixWs[tokCount] = wsAcc;
      prefixOpen[tokCount] = openAcc;
      prefixClose[tokCount] = closeAcc;
    }

    // Track exact non-overlapping occurrence counts directly during n-gram
    // scanning: since all tokens are non-empty maximal runs / single delimiters,
    // any identical substring always spans the exact same token count `n` and
    // is visited in strictly increasing `start` order. Map each unique string
    // once to a dense ID so repeat hits avoid Map.set() re-hashing.
    const MAX_MAP_SIZE = 10000;
    const candidateId = new Map<string, number>();
    const candStrings: string[] = [];
    const candCounts = new Int32Array(MAX_MAP_SIZE);
    const candLastEnd = new Int32Array(MAX_MAP_SIZE);
    let candLen = 0;
    let hitCap = false;

    // Build n-grams of 1..6 consecutive tokens, rejecting invalid or
    // impossible-to-repeat windows in O(1) before slicing any string.
    outer: for (let n = 1; n <= 6; n++) {
      const iLimit = tokCount - n;
      for (let i = 0; i <= iLimit; i++) {
        const start = tokEnds[i];
        const end = tokEnds[i + n];
        const subLen = end - start;
        if (subLen < minLength || subLen > 50) continue;

        const ws = prefixWs[i + n] - prefixWs[i];
        if (ws === subLen || ws * 2 > subLen) continue;

        if (prefixOpen[i + n] - prefixOpen[i] !== prefixClose[i + n] - prefixClose[i]) {
          continue;
        }

        if (
          useGram4 &&
          (gram4![gram4Hash![start]] < minOccurrences ||
            gram4![gram4Hash![end - 4]] < minOccurrences)
        ) {
          continue;
        }

        const ngram = text.slice(start, end);
        const id = candidateId.get(ngram);
        if (id === undefined) {
          if (candLen >= MAX_MAP_SIZE) {
            hitCap = true;
            break outer;
          }
          candidateId.set(ngram, candLen);
          candStrings.push(ngram);
          candCounts[candLen] = 1;
          candLastEnd[candLen] = end;
          candLen++;
        } else if (start >= candLastEnd[id]) {
          candCounts[id]++;
          candLastEnd[id] = end;
        }
      }
    }

    // Also find common path patterns (counted separately to prevent double-counting
    // paths already captured as n-grams).
    const pathCounts = new Map<string, number>();
    const pathRe = /[a-zA-Z0-9_\-./]+\/[a-zA-Z0-9_\-./]+/g;
    let pathMatch: RegExpExecArray | null;
    while ((pathMatch = pathRe.exec(text)) !== null) {
      const p = pathMatch[0];
      const pLen = p.length;
      if (pLen >= minLength) {
        if (
          !useGram4 ||
          (gram4![gram4Hash![pathMatch.index]] >= minOccurrences &&
            gram4![gram4Hash![pathMatch.index + pLen - 4]] >= minOccurrences)
        ) {
          const prev = pathCounts.get(p);
          if (prev !== undefined) {
            pathCounts.set(p, prev + 1);
          } else if (pathCounts.size < MAX_MAP_SIZE) {
            pathCounts.set(p, 1);
          }
        }
      }
    }

    // Calculate net savings for each candidate with >= minOccurrences.
    // When the n-gram scan completed without hitting MAX_MAP_SIZE, the dense
    // non-overlapping counts are already exact; only re-verify with indexOf if
    // early truncation occurred.
    const candidates: Array<{ substring: string; count: number; savings: number }> = [];

    for (let id = 0; id < candLen; id++) {
      const substring = candStrings[id];
      const ngramCount = candCounts[id];
      const pathCount = pathCounts.size > 0 ? (pathCounts.get(substring) ?? 0) : 0;
      if (pathCount > 0) pathCounts.delete(substring);

      let actualCount = ngramCount >= pathCount ? ngramCount : pathCount;
      if (hitCap && actualCount < minOccurrences) {
        actualCount = countNonOverlapping(text, substring);
      }

      if (actualCount >= minOccurrences) {
        const abbrevLength = 2; // §X
        const legendCost = abbrevLength + substring.length + 4;
        const savingsPerOccurrence = substring.length - abbrevLength;
        const netSavings = savingsPerOccurrence * actualCount - legendCost;

        if (netSavings > 5) {
          candidates.push({ substring, count: actualCount, savings: netSavings });
        }
      }
    }

    for (const [substring, pathCount] of pathCounts) {
      if (pathCount >= minOccurrences) {
        const abbrevLength = 2; // §X
        const legendCost = abbrevLength + substring.length + 4;
        const savingsPerOccurrence = substring.length - abbrevLength;
        const netSavings = savingsPerOccurrence * pathCount - legendCost;

        if (netSavings > 5) {
          candidates.push({ substring, count: pathCount, savings: netSavings });
        }
      }
    }

    candidates.sort((a, b) => b.savings - a.savings);

    // Filter out substrings that overlap significantly with higher-value ones
    const selected: Array<{ substring: string; count: number; savings: number }> = [];
    const usedEntries: Array<{ raw: string; trimmed: string; prefix70: string }> = [];

    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i];
      const candidateRaw = candidate.substring;
      const candidateTrimmed = candidateRaw.trim();
      if (candidateTrimmed.length < 3) continue;

      const candidatePrefix70 = candidateTrimmed.slice(0, Math.floor(candidateTrimmed.length * 0.7));
      let isTooSimilar = false;

      for (let j = 0; j < usedEntries.length; j++) {
        const used = usedEntries[j];
        if (used.raw.includes(candidateRaw) || candidateRaw.includes(used.raw)) {
          isTooSimilar = true;
          break;
        }

        if (
          candidateTrimmed === used.trimmed ||
          candidateTrimmed.includes(used.trimmed) ||
          used.trimmed.includes(candidateTrimmed)
        ) {
          isTooSimilar = true;
          break;
        }

        if (candidateTrimmed.length < used.trimmed.length) {
          if (used.trimmed.includes(candidatePrefix70)) {
            isTooSimilar = true;
            break;
          }
        } else if (candidateTrimmed.includes(used.prefix70)) {
          isTooSimilar = true;
          break;
        }
      }

      if (!isTooSimilar) {
        selected.push(candidate);
        usedEntries.push({
          raw: candidateRaw,
          trimmed: candidateTrimmed,
          prefix70: candidatePrefix70,
        });
        if (selected.length >= maxSubstrings) break;
      }
    }

    return selected;
  }

  /**
   * Apply substring replacements to text.
   * Applies replacements in savings-descending order (as returned by findRepeatedSubstrings).
   * @internal
   */
  private applySubstringCompression(
    text: string,
    substrings: Array<{ substring: string; count: number; savings: number }>
  ): { compressed: string; legend: Record<string, string> } {
    const legend: Record<string, string> = {};
    let compressed = text;

    // Keep savings-descending order — do NOT re-sort by length,
    // which would break priority ordering and cause cascading issues.
    for (let index = 0; index < substrings.length; index++) {
      const sub = substrings[index].substring;
      const abbrev = `\u00a7${index.toString(36)}`; // §0, §1, ... §z (capped at 36)
      legend[abbrev] = sub;
      compressed = compressed.replaceAll(sub, abbrev);
    }

    return { compressed, legend };
  }

  /**
   * Apply COMMON_PATTERNS unicode abbreviations (aggressive level only).
   * @internal
   */
  private applyCommonPatterns(text: string): { text: string; legend: Record<string, string> } {
    let result = text;
    const legend: Record<string, string> = {};
    const entries = ContextWindowManager.COMMON_PATTERN_ENTRIES;

    for (let i = 0; i < entries.length; i++) {
      const [pattern, replacement] = entries[i];
      const count = countNonOverlapping(result, pattern);
      if (count === 0) continue;
      const savings = (pattern.length - replacement.length) * count;

      if (savings > pattern.length + replacement.length + 5) {
        legend[replacement] = pattern;
        result = result.replaceAll(pattern, replacement);
      }
    }

    return { text: result, legend };
  }

}

// ==================== Helpers ====================

const GRAM4_BUCKETS = 16384;
const GRAM4_MASK = GRAM4_BUCKETS - 1;

const CHAR_WORD = 0;
const CHAR_WS = 1;
const CHAR_DELIM = 2;
const CHAR_OPEN = 3;
const CHAR_CLOSE = 4;
const UNICODE_WS_RE = /\s/;

/** ASCII classification table matching `/(\s+|[{}()[\]<>:;,."'`|=])/`. */
const COMPRESSION_CHAR_CLASS = (() => {
  const table = new Uint8Array(128);
  table[9] = CHAR_WS;  // \t
  table[10] = CHAR_WS; // \n
  table[11] = CHAR_WS; // \v
  table[12] = CHAR_WS; // \f
  table[13] = CHAR_WS; // \r
  table[32] = CHAR_WS; // ' '
  for (const ch of ':;,."\'`|=') table[ch.charCodeAt(0)] = CHAR_DELIM;
  for (const ch of '{([<') table[ch.charCodeAt(0)] = CHAR_OPEN;
  for (const ch of '})]>') table[ch.charCodeAt(0)] = CHAR_CLOSE;
  return table;
})();

function classifyCompressionChar(text: string, idx: number): number {
  const code = text.charCodeAt(idx);
  if (code < 128) return COMPRESSION_CHAR_CLASS[code];
  return UNICODE_WS_RE.test(text[idx]) ? CHAR_WS : CHAR_WORD;
}

/** Count non-overlapping occurrences of non-empty `needle` in `haystack` without allocating. */
function countNonOverlapping(haystack: string, needle: string): number {
  const step = needle.length;
  if (step === 0) return 0;
  let count = 0;
  let idx = haystack.indexOf(needle, 0);
  while (idx !== -1) {
    count++;
    idx = haystack.indexOf(needle, idx + step);
  }
  return count;
}

/**
 * Format a prospective intention's trigger as a wake-up-line prefix.
 *
 * Exhaustive switch on `trigger.kind` with a `never` fall-through —
 * adding a new trigger kind to the union becomes a compile-time
 * error here, preventing silent mislabeling.
 *
 * Event-trigger prefix lists ALL populated condition fields (not just
 * the first) so users can debug "why hasn't this fired?" with a
 * complete picture of the matching predicate.
 */
function formatTriggerPrefix(trigger: ProspectiveTrigger): string {
  switch (trigger.kind) {
    case 'time':
      return `[at ${trigger.at}]`;
    case 'time-window':
      return trigger.until
        ? `[window ${trigger.from} → ${trigger.until}]`
        : `[window from ${trigger.from}]`;
    case 'event':
      return `[event: ${formatCondition(trigger.condition)}]`;
    case 'conditional':
      return `[conditional: ${trigger.predicate}]`;
    default: {
      const _exhaustive: never = trigger;
      void _exhaustive;
      return '[?]';
    }
  }
}

/**
 * Render a TriggerCondition as a compact "k=v" pair list.
 *
 * Keep in sync with `TriggerConditionFields` in `src/types/agent-memory.ts` —
 * adding a new field there requires adding a new `if` branch here, or the
 * new field will be silently dropped from wake-up prefixes.
 */
function formatCondition(condition: TriggerCondition): string {
  const c = condition as Partial<{
    text: string;
    tags: string[];
    entityType: string;
    sessionId: string;
  }>;
  const parts: string[] = [];
  if (c.text !== undefined) parts.push(`text=${c.text}`);
  if (c.tags !== undefined && c.tags.length > 0) parts.push(`tags=${c.tags.join(',')}`);
  if (c.entityType !== undefined) parts.push(`type=${c.entityType}`);
  if (c.sessionId !== undefined) parts.push(`session=${c.sessionId}`);
  return parts.length > 0 ? parts.join(' ') : '?';
}

