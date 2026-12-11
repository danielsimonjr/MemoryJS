/**
 * Consolidation Pipeline
 *
 * Orchestrates memory transformation from working to long-term storage.
 * Includes summarization, pattern extraction, and promotion stages.
 *
 * @module agent/ConsolidationPipeline
 */

import type { IGraphStorage, Entity, Relation } from '../types/types.js';
import type {
  AgentEntity,
  ConsolidateOptions,
  ConsolidationResult,
  SummarizationResult,
  PatternResult,
  MemoryType,
  MemoryMergeStrategy,
  MergeResult,
  DuplicatePair,
  ConsolidationTrigger,
  ConsolidationRule,
} from '../types/agent-memory.js';
import {
  isAgentEntity,
  isFailureMemory,
  isProspectiveMemory,
  isReflectionMemory,
} from '../types/agent-memory.js';
import { tokenizeStripped } from '../utils/textSimilarity.js';
import { hash31 } from '../utils/entityUtils.js';
import { uniqueTimeSuffix } from '../utils/ids.js';
import type { WorkingMemoryManager } from './WorkingMemoryManager.js';
import { requireWorkingMemoryEntity } from './workingMemoryGuard.js';
import type { DecayEngine } from './DecayEngine.js';
import { buildReinforcementUpdates } from './DecayEngine.js';
import {
  hasDeltaPrimitives,
  withStorageWriteLock,
  type DeltaCapableStorage,
  needsLoad,
} from '../core/storageCapabilities.js';
import { SummarizationService } from './SummarizationService.js';
import { PatternDetector } from './PatternDetector.js';
import { RuleEvaluator } from './RuleEvaluator.js';
import type { AgentReflectionManager } from './AgentReflectionManager.js';
import type { TrajectoryCompressor } from './TrajectoryCompressor.js';
import type {
  ExperienceExtractor,
  Trajectory,
  TrajectoryCluster,
} from './ExperienceExtractor.js';
import type { HeuristicManager } from './HeuristicManager.js';
import type { HeuristicId } from '../types/agent-memory.js';
import type {
  ObservationDedupManager,
  ObservationDedupFilter,
} from './ObservationDedupManager.js';
import { createHash } from 'crypto';
import { isDeepStrictEqual } from 'util';
import type { ReflectionScope } from '../types/agent-memory.js';
import { fillDefaults } from '../utils/fillDefaults.js';
import { asRollbackWriter, preflightGovernedWrites } from '../core/governedStorage.js';
import { assertNonEmptyString } from '../utils/validation.js';

/**
 * Configuration for ConsolidationPipeline.
 */
export interface ConsolidationPipelineConfig {
  /** Enable observation summarization (default: true) */
  summarizationEnabled?: boolean;
  /** Enable pattern extraction (default: true) */
  patternExtractionEnabled?: boolean;
  /** Minimum confidence for promotion (default: 0.7) */
  minPromotionConfidence?: number;
  /** Minimum confirmations for promotion (default: 2) */
  minPromotionConfirmations?: number;
  /** Preserve originals after promotion (default: false) */
  preserveOriginals?: boolean;
  /** Similarity threshold for observation grouping (default: 0.8) */
  similarityThreshold?: number;
  /** Hard cap on entity duplicate comparisons per run (default: 100,000). */
  maxDuplicateComparisons?: number;
}

/**
 * Interface for pluggable pipeline stages.
 */
export interface PipelineStage {
  /** Stage name for logging/debugging */
  name: string;
  /** Process entities through this stage */
  process(
    entities: AgentEntity[],
    options: ConsolidateOptions
  ): Promise<StageResult>;
}

/**
 * Result from a single pipeline stage.
 */
export interface StageResult {
  /** Number of entities processed */
  processed: number;
  /** Number of entities transformed */
  transformed: number;
  /** Error messages from this stage */
  errors: string[];
}

/**
 * Orchestrates memory consolidation from working to long-term storage.
 *
 * ConsolidationPipeline is the central coordinator for transforming
 * working memories into long-term storage. It evaluates promotion
 * criteria, runs through pluggable pipeline stages, and tracks
 * results across all operations.
 *
 * @example
 * ```typescript
 * const pipeline = new ConsolidationPipeline(storage, wmm, decay);
 *
 * // Consolidate all memories from a session
 * const result = await pipeline.consolidateSession('session_123');
 * console.log(`Promoted ${result.memoriesPromoted} memories`);
 *
 * // Promote a specific memory
 * const promoted = await pipeline.promoteMemory('memory_abc', 'semantic');
 *
 * // Register custom pipeline stage
 * pipeline.registerStage({
 *   name: 'custom_stage',
 *   async process(entities, options) {
 *     // Custom processing logic
 *     return { processed: entities.length, transformed: 0, errors: [] };
 *   }
 * });
 * ```
 */
export class ConsolidationPipeline {
  private readonly storage: IGraphStorage;
  private readonly workingMemory: WorkingMemoryManager;
  private readonly decayEngine: DecayEngine;
  private readonly summarizationService: SummarizationService;
  private readonly config: Required<ConsolidationPipelineConfig>;
  private readonly stages: PipelineStage[] = [];
  private readonly patternDetector: PatternDetector;
  private readonly ruleEvaluator: RuleEvaluator;
  private readonly rules: ConsolidationRule[] = [];

  constructor(
    storage: IGraphStorage,
    workingMemory: WorkingMemoryManager,
    decayEngine: DecayEngine,
    config: ConsolidationPipelineConfig = {}
  ) {
    this.storage = storage;
    this.workingMemory = workingMemory;
    this.decayEngine = decayEngine;
    const filled = fillDefaults(config, {
      summarizationEnabled: true,
      patternExtractionEnabled: true,
      minPromotionConfidence: 0.7,
      minPromotionConfirmations: 2,
      preserveOriginals: false,
      similarityThreshold: 0.8,
    });
    this.summarizationService = new SummarizationService({
      defaultSimilarityThreshold: filled.similarityThreshold,
    });
    this.config = {
      ...filled,
      maxDuplicateComparisons:
        Number.isSafeInteger(config.maxDuplicateComparisons)
        && (config.maxDuplicateComparisons ?? 0) > 0
          ? config.maxDuplicateComparisons!
          : 100_000,
    };
    this.patternDetector = new PatternDetector();
    this.ruleEvaluator = new RuleEvaluator();
  }

  // ==================== Stage Registration ====================

  /**
   * Register a pipeline stage.
   *
   * Stages are executed in registration order during consolidation.
   * Each stage can transform entities and report results.
   *
   * @param stage - Pipeline stage to register
   */
  registerStage(stage: PipelineStage): void {
    this.stages.push(stage);
  }

  /**
   * Get registered pipeline stages.
   */
  getStages(): readonly PipelineStage[] {
    return this.stages;
  }

  /**
   * Clear all registered stages.
   */
  clearStages(): void {
    this.stages.length = 0;
  }

  // ==================== Session Consolidation ====================

  /**
   * Consolidate all memories from a session.
   *
   * Processes all working memories for the session, evaluates them
   * against promotion criteria, runs through pipeline stages, and
   * promotes eligible memories to long-term storage.
   *
   * @param sessionId - Session to consolidate
   * @param options - Consolidation options
   * @returns Consolidation result with statistics
   *
   * @example
   * ```typescript
   * // Default consolidation
   * const result = await pipeline.consolidateSession('session_123');
   *
   * // Custom options
   * const result = await pipeline.consolidateSession('session_123', {
   *   minConfidence: 0.9,
   *   targetType: 'semantic',
   *   preserveOriginals: true,
   * });
   * ```
   */
  async consolidateSession(
    sessionId: string,
    options?: ConsolidateOptions
  ): Promise<ConsolidationResult> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const result: ConsolidationResult = {
      memoriesProcessed: 0,
      memoriesPromoted: 0,
      memoriesMerged: 0,
      patternsExtracted: 0,
      summariesCreated: 0,
      errors: [],
    };

    try {
      // Get all working memories for session
      const memories = await this.workingMemory.getSessionMemories(sessionId);
      result.memoriesProcessed = memories.length;

      if (memories.length === 0) {
        return result;
      }

      // Merge options with config defaults
      const effectiveOptions: Required<ConsolidateOptions> = {
        summarize: options?.summarize ?? this.config.summarizationEnabled,
        extractPatterns:
          options?.extractPatterns ?? this.config.patternExtractionEnabled,
        minConfidence:
          options?.minConfidence ?? this.config.minPromotionConfidence,
        minConfirmations:
          options?.minConfirmations ?? this.config.minPromotionConfirmations,
        preserveOriginals:
          options?.preserveOriginals ?? this.config.preserveOriginals,
        targetType: options?.targetType ?? 'episodic',
      };

      // Filter promotion candidates
      const candidates = memories.filter(
        (m) =>
          (m.confidence ?? 0) >= effectiveOptions.minConfidence &&
          (m.confirmationCount ?? 0) >= effectiveOptions.minConfirmations
      );

      // Run through registered pipeline stages
      for (const stage of this.stages) {
        try {
          const stageResult = await stage.process(candidates, effectiveOptions);
          // Aggregate stage results
          result.patternsExtracted += stageResult.transformed;
          result.errors.push(...stageResult.errors);
        } catch (error) {
          result.errors.push(`Stage ${stage.name} failed: ${error instanceof Error ? error.message : String(error)}`);
        }
      }

      // Promote eligible memories (per-candidate error isolation)
      const { promoted, errors } = await this.promoteMemories(
        candidates.map((c) => c.name),
        effectiveOptions.targetType
      );
      result.memoriesPromoted += promoted.length;
      result.errors.push(...errors.map((e) => `Promotion failed for ${e.entityName}: ${e.error}`));

      // Clean up originals if not preserving
      // Working memories will expire naturally via TTL,
      // but we could actively delete them here if needed
    } catch (error) {
      result.errors.push(`Session consolidation failed: ${error instanceof Error ? error.message : String(error)}`);
    }

    return result;
  }

  // ==================== Individual Memory Promotion ====================

  /**
   * Promote a working memory to long-term storage.
   *
   * Updates the memory type, clears working memory fields,
   * sets promotion metadata, and reinforces against decay.
   *
   * @param entityName - Name of entity to promote
   * @param targetType - Target memory type (episodic or semantic)
   * @returns Updated entity
   * @throws Error if entity not found or not working memory
   *
   * @example
   * ```typescript
   * // Promote to episodic (default - preserves temporal context)
   * const episodic = await pipeline.promoteMemory('memory_123', 'episodic');
   *
   * // Promote to semantic (abstracts away temporal context)
   * const semantic = await pipeline.promoteMemory('memory_456', 'semantic');
   * ```
   */
  async promoteMemory(
    entityName: string,
    targetType: MemoryType
  ): Promise<AgentEntity> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const agentEntity = requireWorkingMemoryEntity(this.storage, entityName);

    const now = new Date().toISOString();
    const updates = buildPromotionUpdates(agentEntity, targetType, now);

    // eslint-disable-next-line memoryjs/no-unused-updateentity-return -- entity existence-checked at entry; closing this microtask-gap TOCTOU race needs storage-level atomic check-and-set (task #55)
    await this.storage.updateEntity(entityName, updates as Partial<Entity>);

    // Reinforce the memory to reset decay
    await this.decayEngine.reinforceMemory(entityName);

    return { ...agentEntity, ...updates } as AgentEntity;
  }

  /**
   * Promote many working memories. Each name is validated and reported on its
   * own: one failing name never blocks the others.
   *
   * With delta-capable storage, every promotion (fields plus reinforcement) is
   * written in one `updateEntities` call, and access tracking is batched.
   * If the batch write throws, each name is re-read: those already at the
   * target type count as promoted; the rest fall back to `promoteMemory` one
   * at a time. A failure of the access-tracking step after a successful write
   * keeps the names in `promoted` and adds a "Promoted, but access tracking
   * failed" entry to `errors`. Without delta primitives every name
   * goes through `promoteMemory`.
   *
   * @param entityNames - Names of working memory entities to promote
   * @param targetType - Target memory type (episodic or semantic)
   * @returns Promoted entities and per-name errors (error text matches `promoteMemory`)
   */
  async promoteMemories(
    entityNames: readonly string[],
    targetType: MemoryType
  ): Promise<{ promoted: AgentEntity[]; errors: Array<{ entityName: string; error: string }> }> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const promoted: AgentEntity[] = [];
    const errors: Array<{ entityName: string; error: string }> = [];

    const promoteEach = async (names: readonly string[]): Promise<void> => {
      for (const name of names) {
        try {
          promoted.push(await this.promoteMemory(name, targetType));
        } catch (error) {
          errors.push({ entityName: name, error: errorText(error) });
        }
      }
    };

    if (!hasDeltaPrimitives(this.storage)) {
      await promoteEach(entityNames);
      return { promoted, errors };
    }

    // Phase A: validate each name in isolation. A repeated name fails the same
    // way a second promoteMemory call would (the first call already promoted it).
    const valid: AgentEntity[] = [];
    const seen = new Set<string>();
    for (const name of entityNames) {
      if (seen.has(name)) {
        errors.push({ entityName: name, error: `Entity is not working memory: ${name}` });
        continue;
      }
      seen.add(name);
      try {
        valid.push(requireWorkingMemoryEntity(this.storage, name));
      } catch (error) {
        errors.push({ entityName: name, error: errorText(error) });
      }
    }
    if (valid.length === 0) return { promoted, errors };

    // Phase B: one delta write for all promotions, reinforcement folded in.
    const now = new Date().toISOString();
    const batch = valid.map((agentEntity) => ({
      name: agentEntity.name,
      updates: {
        ...buildPromotionUpdates(agentEntity, targetType, now),
        ...buildReinforcementUpdates(agentEntity, now),
      } as Partial<Entity>,
    }));

    try {
      await this.storage.updateEntities(batch, { timestamp: now });
    } catch {
      // The write may have persisted before throwing (e.g. a post-write step).
      // Re-read: names already at targetType count as promoted; only the rest
      // retry on the per-entity path.
      const unpromoted: string[] = [];
      for (const candidate of valid) {
        const current = this.storage.getEntityByName(candidate.name) as AgentEntity | undefined;
        if (current && current.memoryType === targetType) {
          promoted.push(current);
        } else {
          unpromoted.push(candidate.name);
        }
      }
      await promoteEach(unpromoted);
      return { promoted, errors };
    }

    // Phase C: access tracking only; reinforcement fields were written in Phase B.
    // The promotion is already persisted, so a failure here is reported as a
    // reinforcement error without un-counting the promotion.
    const names = valid.map((e) => e.name);
    for (const agentEntity of valid) {
      promoted.push({ ...agentEntity, ...buildPromotionUpdates(agentEntity, targetType, now) } as AgentEntity);
    }
    try {
      await this.decayEngine.reinforceMemories(names, { alreadyApplied: true });
    } catch (error) {
      for (const name of names) {
        errors.push({
          entityName: name,
          error: `Promoted, but access tracking failed: ${errorText(error)}`,
        });
      }
    }
    return { promoted, errors };
  }

  // ==================== Batch Operations ====================

  /**
   * Consolidate multiple sessions.
   *
   * @param sessionIds - Sessions to consolidate
   * @param options - Shared options for all sessions
   * @returns Aggregated consolidation result
   */
  async consolidateSessions(
    sessionIds: string[],
    options?: ConsolidateOptions
  ): Promise<ConsolidationResult> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const aggregatedResult: ConsolidationResult = {
      memoriesProcessed: 0,
      memoriesPromoted: 0,
      memoriesMerged: 0,
      patternsExtracted: 0,
      summariesCreated: 0,
      errors: [],
    };

    for (const sessionId of sessionIds) {
      const result = await this.consolidateSession(sessionId, options);
      aggregatedResult.memoriesProcessed += result.memoriesProcessed;
      aggregatedResult.memoriesPromoted += result.memoriesPromoted;
      aggregatedResult.memoriesMerged += result.memoriesMerged;
      aggregatedResult.patternsExtracted += result.patternsExtracted;
      aggregatedResult.summariesCreated += result.summariesCreated;
      aggregatedResult.errors.push(...result.errors);
    }

    return aggregatedResult;
  }

  // ==================== Candidate Evaluation ====================

  /**
   * Get promotion candidates from a session without promoting them.
   *
   * @param sessionId - Session to evaluate
   * @param options - Criteria for candidate selection
   * @returns Entities eligible for promotion
   */
  async getPromotionCandidates(
    sessionId: string,
    options?: Pick<ConsolidateOptions, 'minConfidence' | 'minConfirmations'>
  ): Promise<AgentEntity[]> {
    const memories = await this.workingMemory.getSessionMemories(sessionId);

    const minConfidence =
      options?.minConfidence ?? this.config.minPromotionConfidence;
    const minConfirmations =
      options?.minConfirmations ?? this.config.minPromotionConfirmations;

    return memories.filter(
      (m) =>
        (m.confidence ?? 0) >= minConfidence &&
        (m.confirmationCount ?? 0) >= minConfirmations
    );
  }

  /**
   * Check if an entity is eligible for promotion.
   *
   *
   * On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not
   * loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
   *
   * @param entityName - Entity to check
   * @param options - Criteria for eligibility
   * @returns True if eligible
   */
  isPromotionEligible(
    entityName: string,
    options?: Pick<ConsolidateOptions, 'minConfidence' | 'minConfirmations'>
  ): boolean {
    const entity = this.storage.getEntityByName(entityName);
    if (!entity || !isAgentEntity(entity)) {
      return false;
    }

    const agentEntity = entity as AgentEntity;
    if (agentEntity.memoryType !== 'working') {
      return false;
    }

    const minConfidence =
      options?.minConfidence ?? this.config.minPromotionConfidence;
    const minConfirmations =
      options?.minConfirmations ?? this.config.minPromotionConfirmations;

    return (
      (agentEntity.confidence ?? 0) >= minConfidence &&
      (agentEntity.confirmationCount ?? 0) >= minConfirmations
    );
  }

  // ==================== Observation Summarization ====================

  /**
   * Summarize similar observations in an entity.
   *
   * Groups observations by similarity and creates summaries
   * for each group. Single-observation groups are preserved unchanged.
   *
   * @param entity - Entity whose observations to summarize
   * @param threshold - Similarity threshold (0-1, default from config)
   * @returns Summarization result with compression statistics
   *
   * @example
   * ```typescript
   * const result = await pipeline.summarizeObservations(entity);
   * console.log(`Compressed ${result.originalCount} to ${result.summaryCount}`);
   * console.log(`Compression ratio: ${result.compressionRatio.toFixed(2)}x`);
   * ```
   */
  async summarizeObservations(
    entity: AgentEntity,
    threshold?: number
  ): Promise<SummarizationResult> {
    const observations = entity.observations;
    if (!observations || observations.length < 2) {
      return {
        originalCount: observations?.length ?? 0,
        summaryCount: observations?.length ?? 0,
        compressionRatio: 1,
        summaries: observations ? [...observations] : [],
        sourceObservations: observations ? observations.map((o) => [o]) : [],
      };
    }

    const effectiveThreshold = threshold ?? this.config.similarityThreshold;

    // Group similar observations
    const groupingResult = await this.summarizationService.groupSimilarObservations(
      observations,
      effectiveThreshold
    );

    // Summarize each group
    const summaries = await this.summarizationService.summarizeGroups(
      groupingResult.groups
    );

    return {
      originalCount: observations.length,
      summaryCount: summaries.length,
      compressionRatio: observations.length / summaries.length,
      summaries,
      sourceObservations: groupingResult.groups,
    };
  }

  /**
   * Apply summarization to entity and update storage.
   *
   * @param entityName - Name of entity to summarize
   * @param threshold - Similarity threshold (optional)
   * @returns Summarization result
   */
  async applySummarizationToEntity(
    entityName: string,
    threshold?: number
  ): Promise<SummarizationResult> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    const entity = this.storage.getEntityByName(entityName);
    if (!entity || !isAgentEntity(entity)) {
      return {
        originalCount: 0,
        summaryCount: 0,
        compressionRatio: 1,
        summaries: [],
        sourceObservations: [],
      };
    }

    const agentEntity = entity as AgentEntity;
    const result = await this.summarizeObservations(agentEntity, threshold);

    // Update entity with summarized observations
    if (result.compressionRatio > 1) {
      // eslint-disable-next-line memoryjs/no-unused-updateentity-return -- summarized observations are best-effort; the SummarizationResult is still returned and the op is re-runnable
      await this.storage.updateEntity(entityName, {
        observations: result.summaries,
        lastModified: new Date().toISOString(),
      } as Partial<Entity>);
    }

    return result;
  }

  /**
   * Calculate similarity between two texts.
   *
   * @param text1 - First text
   * @param text2 - Second text
   * @returns Similarity score (0-1)
   */
  calculateSimilarity(text1: string, text2: string): number {
    return this.summarizationService.calculateSimilarity(text1, text2);
  }

  /**
   * Get the summarization service for advanced operations.
   */
  getSummarizationService(): SummarizationService {
    return this.summarizationService;
  }

  // ==================== Pattern Extraction ====================

  /**
   * Extract recurring patterns from observations across entities.
   *
   * Analyzes observations in entities of the specified type to identify
   * common templates with variable slots. Useful for discovering
   * generalizations that can be converted to semantic memory.
   *
   * @param entityType - Type of entities to analyze
   * @param minOccurrences - Minimum times pattern must appear (default: 3)
   * @returns Array of detected patterns
   *
   * @example
   * ```typescript
   * // Find patterns in preference entities
   * const patterns = await pipeline.extractPatterns('preference', 3);
   * for (const p of patterns) {
   *   console.log(`Pattern: ${p.pattern}`);
   *   console.log(`Values: ${p.variables.join(', ')}`);
   * }
   * ```
   */
  async extractPatterns(
    entityType: string,
    minOccurrences: number = 3
  ): Promise<PatternResult[]> {
    const graph = await this.storage.loadGraph();
    const observations: string[] = [];
    const entityNames: string[] = [];

    // Collect all observations from matching entities
    for (const entity of graph.entities) {
      if (entity.entityType === entityType && entity.observations) {
        observations.push(...entity.observations);
        for (let i = 0; i < entity.observations.length; i++) {
          entityNames.push(entity.name);
        }
      }
    }

    if (observations.length < minOccurrences) {
      return [];
    }

    // Detect patterns using PatternDetector
    const patterns = this.patternDetector.detectPatterns(observations, minOccurrences);

    // Associate patterns with source entities
    return patterns.map((pattern) => {
      const sourceEntities = new Set<string>();
      const regex = this.patternToRegex(pattern.pattern);

      for (let i = 0; i < observations.length; i++) {
        if (regex.test(observations[i])) {
          sourceEntities.add(entityNames[i]);
        }
      }

      return {
        ...pattern,
        sourceEntities: Array.from(sourceEntities),
      };
    });
  }

  /**
   * Create a semantic memory entity from a detected pattern.
   *
   * Converts a pattern template into a semantic memory that represents
   * the generalization, with relations to source entities.
   *
   * @param pattern - The detected pattern
   * @param sourceEntityNames - Names of entities that contributed to pattern
   * @returns Created semantic memory entity
   *
   * @example
   * ```typescript
   * const patterns = await pipeline.extractPatterns('preference', 3);
   * for (const p of patterns) {
   *   const semantic = await pipeline.createSemanticFromPattern(p, p.sourceEntities);
   *   console.log(`Created semantic memory: ${semantic.name}`);
   * }
   * ```
   */
  async createSemanticFromPattern(
    pattern: PatternResult,
    sourceEntityNames: string[]
  ): Promise<AgentEntity> {
    const now = new Date().toISOString();
    const name = `semantic_pattern_${uniqueTimeSuffix()}_${this.hashPattern(pattern.pattern)}`;

    const entity: AgentEntity = {
      name,
      entityType: 'pattern',
      observations: [
        `Pattern: ${pattern.pattern}`,
        `Known values: ${pattern.variables.join(', ')}`,
        `Observed ${pattern.occurrences} times`,
      ],
      createdAt: now,
      lastModified: now,
      importance: 7, // Patterns are generally important
      memoryType: 'semantic',
      accessCount: 0,
      confidence: pattern.confidence,
      confirmationCount: pattern.occurrences,
      visibility: 'private',
    };

    await this.storage.appendEntity(entity as Entity);

    // Create relations to source entities
    const graph = await this.storage.loadGraph();
    const existingRelations = new Set(
      graph.relations.map((r) => `${r.from}:${r.to}:${r.relationType}`)
    );

    for (const sourceName of sourceEntityNames) {
      const relationKey = `${name}:${sourceName}:derived_from`;
      if (!existingRelations.has(relationKey)) {
        await this.storage.appendRelation({
          from: name,
          to: sourceName,
          relationType: 'derived_from',
        });
      }
    }

    return entity;
  }

  /**
   * Extract patterns and create semantic memories for significant ones.
   *
   * Combines pattern extraction and semantic memory creation in one operation.
   *
   * @param entityType - Type of entities to analyze
   * @param minOccurrences - Minimum pattern frequency
   * @param minConfidence - Minimum confidence for semantic creation (default: 0.5)
   * @returns Array of created semantic memory entities
   */
  async extractAndCreateSemanticPatterns(
    entityType: string,
    minOccurrences: number = 3,
    minConfidence: number = 0.5
  ): Promise<AgentEntity[]> {
    const patterns = await this.extractPatterns(entityType, minOccurrences);
    const semanticEntities: AgentEntity[] = [];

    for (const pattern of patterns) {
      if (pattern.confidence >= minConfidence) {
        const semantic = await this.createSemanticFromPattern(
          pattern,
          pattern.sourceEntities
        );
        semanticEntities.push(semantic);
      }
    }

    return semanticEntities;
  }

  /**
   * Get the pattern detector for advanced operations.
   */
  getPatternDetector(): PatternDetector {
    return this.patternDetector;
  }

  /**
   * Convert a pattern template to a regex for matching.
   * @internal
   */
  private patternToRegex(pattern: string): RegExp {
    const escaped = pattern
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\\{X\\}/g, '.+?');
    return new RegExp(`^${escaped}$`, 'i');
  }

  /**
   * Create a simple hash of a pattern for unique naming.
   * @internal
   */
  private hashPattern(pattern: string): string {
    return Math.abs(hash31(pattern)).toString(16).slice(0, 8);
  }

  // ==================== Memory Merging ====================

  /**
   * Merge multiple entities into one using the specified strategy.
   *
   * Strategies:
   * - newest: Keep the most recently modified entity
   * - strongest: Keep entity with highest confidence * confirmations
   * - merge_observations: Combine all observations into first entity
   *
   * @param entityNames - Names of entities to merge
   * @param strategy - Merge strategy to apply
   * @returns The merge result with survivor entity
   * @throws Error if less than 2 entities or entity not found
   *
   * @example
   * ```typescript
   * const result = await pipeline.mergeMemories(
   *   ['memory_1', 'memory_2', 'memory_3'],
   *   'strongest'
   * );
   * console.log(`Survivor: ${result.survivor.name}`);
   * ```
   */
  async mergeMemories(
    entityNames: string[],
    strategy: MemoryMergeStrategy
  ): Promise<MergeResult> {
    if (needsLoad(this.storage)) await this.storage.ensureLoaded();
    if (entityNames.length < 2) {
      throw new Error('Need at least 2 entities to merge');
    }

    const storage = this.storage;

    if (hasDeltaPrimitives(storage)) {
      // DES-11: the lock is taken FIRST so the re-read of the merged entities,
      // the survivor update, relation retargeting, delete and append form one
      // critical section; a concurrent write cannot land between the snapshot
      // and the delete and be lost.
      const result = await withStorageWriteLock(storage, async () => {
        const plan = this.planMerge(entityNames, strategy);
        const mergedNames = entityNames.filter((n) => n !== plan.survivor.name);
        const survivorBefore = structuredClone(plan.survivor);
        await this.preflightMerge(storage, plan.survivor.name, plan.updates, mergedNames);
        await this.persistSurvivor(plan.survivor.name, plan.updates);
        try {
          await this.applyMergeDelta(storage, plan.survivor.name, mergedNames);
        } catch (error) {
          await this.restoreSurvivor(survivorBefore, plan.updates, error);
          throw error;
        }
        return plan;
      });
      // Audit only after the merge committed.
      await this.recordMerge(entityNames, result.survivor.name, strategy).catch(() => undefined);
      return this.buildMergeResult(entityNames, strategy, result);
    }

    // Fallback for storages without delta primitives (e.g. minimal fakes):
    // full-graph rewrite through saveGraph.
    const plan = this.planMerge(entityNames, strategy);
    const { survivor } = plan;
    await this.persistSurvivor(survivor.name, plan.updates);
    await this.recordMerge(entityNames, survivor.name, strategy);
    const mergedNames = entityNames.filter((n) => n !== survivor.name);
    {
      const graph = await storage.loadGraph();
      const filteredEntities = graph.entities.filter(
        (e) => !mergedNames.includes(e.name)
      );
      const seenRelations = new Set<string>();
      const filteredRelations = graph.relations
        .map((r) => {
          let from = r.from;
          let to = r.to;
          if (mergedNames.includes(from)) from = survivor.name;
          if (mergedNames.includes(to)) to = survivor.name;
          return { ...r, from, to };
        })
        .filter((r) => {
          if (r.from === r.to) return false;
          const key = `${r.from}|${r.to}|${r.relationType}`;
          if (seenRelations.has(key)) return false;
          seenRelations.add(key);
          return true;
        });

      await storage.saveGraph({
        entities: filteredEntities,
        relations: filteredRelations,
      });
    }

    return this.buildMergeResult(entityNames, strategy, plan);
  }

  /** Load the entities, pick the survivor and compute the merged fields. */
  private planMerge(
    entityNames: string[],
    strategy: MemoryMergeStrategy
  ): { survivor: AgentEntity; updates: Partial<AgentEntity>; mergedObservations: string[] } {
    const entities: AgentEntity[] = [];
    for (const name of entityNames) {
      const entity = this.storage.getEntityByName(name);
      if (!entity || !isAgentEntity(entity)) {
        throw new Error(`Entity not found or not AgentEntity: ${name}`);
      }
      entities.push(entity as AgentEntity);
    }

    let survivor: AgentEntity;
    switch (strategy) {
      case 'newest':
        survivor = this.selectNewest(entities);
        break;
      case 'strongest':
        survivor = this.selectStrongest(entities);
        break;
      case 'merge_observations':
      default:
        survivor = entities[0];
        break;
    }

    const allObservations = new Set<string>();
    for (const entity of entities) {
      entity.observations?.forEach((o) => allObservations.add(o));
    }
    const mergedObservations = Array.from(allObservations);

    const updates: Partial<AgentEntity> = {
      observations: mergedObservations,
      confirmationCount: entities.reduce(
        (sum, e) => sum + (e.confirmationCount ?? 0),
        0
      ),
      accessCount: entities.reduce((sum, e) => sum + (e.accessCount ?? 0), 0),
      lastModified: new Date().toISOString(),
    };
    return { survivor, updates, mergedObservations };
  }

  /**
   * Write merged fields to the survivor. If the survivor vanished, abort
   * BEFORE the destructive delete-others step: proceeding would delete the
   * merged entities with no survivor to hold their data.
   */
  private async persistSurvivor(name: string, updates: Partial<AgentEntity>): Promise<void> {
    const persisted = await this.storage.updateEntity(name, updates as Partial<Entity>);
    if (!persisted) {
      throw new Error(
        `ConsolidationPipeline.mergeMemories: survivor '${name}' vanished mid-merge; aborting before delete to prevent data loss`
      );
    }
  }

  /**
   * Ask the governance policy about every write of a delta merge before the first write. The merge updates the
   * survivor, deletes the merged entities and moves their relations, which updates each relation endpoint. A denial
   * in the middle of the merge cannot always be rolled back under the same policy, so every check runs first.
   */
  private async preflightMerge(
    storage: DeltaCapableStorage,
    survivorName: string,
    updates: Partial<AgentEntity>,
    mergedNames: readonly string[]
  ): Promise<void> {
    const merged = new Set(mergedNames);
    const endpoints = new Set<string>();
    for (const name of mergedNames) {
      for (const r of storage.getRelationsFor(name)) {
        for (const end of [r.from, r.to]) if (!merged.has(end) && end !== survivorName) endpoints.add(end);
      }
    }
    await preflightGovernedWrites(storage, {
      update: [
        { name: survivorName, updates: updates as Partial<Entity> },
        ...[...endpoints].map((name) => ({ name, updates: {} })),
      ],
      delete: mergedNames,
    });
  }

  /**
   * Put the survivor's pre-merge field values back after a failed delta merge. A field that no longer holds the
   * value that the merge wrote was changed by another writer, so the rollback keeps it.
   */
  private async restoreSurvivor(
    before: AgentEntity,
    updates: Partial<AgentEntity>,
    cause: unknown
  ): Promise<void> {
    try {
      const current = this.storage.getEntityByName(before.name) as unknown as Record<string, unknown> | undefined;
      const restore: Record<string, unknown> = {};
      for (const key of Object.keys(updates)) {
        if (key !== 'lastModified' && current && !isDeepStrictEqual(current[key], (updates as Record<string, unknown>)[key])) continue;
        restore[key] = (before as unknown as Record<string, unknown>)[key];
      }
      if (Object.keys(restore).every(key => key === 'lastModified')) return;
      const writer = asRollbackWriter(this.storage, 'ConsolidationPipeline');
      if (!(await writer.updateEntity(before.name, restore as Partial<Entity>))) {
        throw new Error(`survivor '${before.name}' no longer exists`);
      }
    } catch (restoreError) {
      const detail = restoreError instanceof Error ? restoreError.message : String(restoreError);
      throw new Error(
        `ConsolidationPipeline.mergeMemories: merge failed and survivor restore also failed (restore: ${detail})`,
        { cause }
      );
    }
  }

  private buildMergeResult(
    entityNames: string[],
    strategy: MemoryMergeStrategy,
    plan: { survivor: AgentEntity; updates: Partial<AgentEntity>; mergedObservations: string[] }
  ): MergeResult {
    const { survivor, updates, mergedObservations } = plan;
    return {
      survivor: { ...survivor, ...updates } as AgentEntity,
      mergedEntities: entityNames,
      mergedCount: entityNames.length,
      strategy,
      observationCount: mergedObservations.length,
    };
  }

  /**
   * Delta form of the merge rewrite (OPT-15 / DES-11).
   *
   * Must be called with the storage write lock already held (see
   * `mergeMemories`). Touches only the relations incident
   * to merged entities:
   * 1. Collect relations touching merged entities, retargeted to the survivor.
   *    Self-loops are dropped; a retargeted key already on the survivor (or
   *    produced earlier in this batch) is dropped, so the survivor's existing
   *    relation wins over a retargeted duplicate.
   * 2. `deleteEntities(mergedNames)` removes the merged entities and cascades
   *    their relations.
   * 3. `appendRelations(retargeted)` re-adds the rewired relations.
   *
   * Failure handling: if step 2 or 3 throws after the deletion has been
   * applied, the deleted entities and their cascaded relations are restored
   * from the delete result and any partially appended retargeted relations are
   * removed, then the original error is rethrown. If that rollback itself
   * fails, the error reports that the graph may be partially merged. A failure
   * inside `deleteEntities` is not compensated here: its atomicity is the
   * backend's guarantee.
   *
   * Unlike the saveGraph fallback, relations unrelated to the merge are not
   * rewritten, so pre-existing duplicates elsewhere in the graph are left as-is.
   */
  private async applyMergeDelta(
    storage: DeltaCapableStorage,
    survivorName: string,
    mergedNames: string[]
  ): Promise<void> {
    const mergedSet = new Set(mergedNames);
    const relKey = (r: Pick<Relation, 'from' | 'to' | 'relationType'>): string =>
      `${r.from}|${r.to}|${r.relationType}`;

    {
      const survivorKeys = new Set(
        storage.getRelationsFor(survivorName).map(relKey)
      );
      const retargeted: Relation[] = [];
      for (const name of mergedNames) {
        for (const r of storage.getRelationsFor(name)) {
          const from = mergedSet.has(r.from) ? survivorName : r.from;
          const to = mergedSet.has(r.to) ? survivorName : r.to;
          if (from === to) continue;
          const key = relKey({ from, to, relationType: r.relationType });
          if (survivorKeys.has(key)) continue;
          survivorKeys.add(key);
          retargeted.push({ ...r, from, to });
        }
      }

      let deleted: Awaited<ReturnType<DeltaCapableStorage['deleteEntities']>> | undefined;
      try {
        deleted = await storage.deleteEntities(mergedNames);
        if (retargeted.length > 0) await storage.appendRelations(retargeted);
      } catch (error) {
        if (deleted) {
          await this.rollbackMergeDelta(storage, deleted, retargeted, error);
        }
        throw error;
      }
    }
  }

  /**
   * Restore the state captured by a delete result after a failed merge delta.
   * Throws a wrapped error (with the original as `cause`) if restoration fails.
   */
  private async rollbackMergeDelta(
    storage: DeltaCapableStorage,
    deleted: { deletedEntities: Entity[]; deletedRelations: Relation[] },
    retargeted: Relation[],
    cause: unknown
  ): Promise<void> {
    // The rollback puts back what this merge removed a moment before, so a policy does not refuse it.
    storage = asRollbackWriter(storage, 'ConsolidationPipeline') as DeltaCapableStorage;
    try {
      if (retargeted.length > 0) {
        // Retargeted keys never collide with a pre-existing relation (they were
        // filtered against the survivor's keys), so deleting them is safe.
        await storage.deleteRelations(
          retargeted.map((r) => ({ from: r.from, to: r.to, relationType: r.relationType }))
        );
      }
      // A name that another writer took meanwhile is not restored: the rollback writer skips the policy, so it
      // must never overwrite an entity that it did not delete. The relations of such a name stay removed too.
      const taken = new Set(deleted.deletedEntities.filter(e => storage.getEntityByName(e.name)).map(e => e.name));
      const entities = deleted.deletedEntities.filter(e => !taken.has(e.name));
      const relations = deleted.deletedRelations.filter(r => !taken.has(r.from) && !taken.has(r.to));
      if (entities.length > 0) await storage.appendEntities(structuredClone(entities));
      if (relations.length > 0) await storage.appendRelations(structuredClone(relations));
      if (taken.size > 0) {
        throw new Error(`another writer created ${[...taken].map(n => JSON.stringify(n)).join(', ')} during the merge; not restored`);
      }
    } catch (rollbackError) {
      const detail = rollbackError instanceof Error ? rollbackError.message : String(rollbackError);
      throw new Error(
        `ConsolidationPipeline.mergeMemories: delta write failed and rollback also failed; graph may be partially merged (rollback: ${detail})`,
        { cause }
      );
    }
  }

  /**
   * Find potential duplicate entities based on similarity.
   *
   * @param threshold - Similarity threshold (0-1, default 0.9)
   * @returns Array of duplicate pairs sorted by similarity
   *
   * @example
   * ```typescript
   * const duplicates = await pipeline.findDuplicates(0.85);
   * for (const dup of duplicates) {
   *   console.log(`${dup.entity1} ~ ${dup.entity2}: ${dup.similarity}`);
   * }
   * ```
   */
  async findDuplicates(threshold: number = 0.9): Promise<DuplicatePair[]> {
    const graph = await this.storage.loadGraph();
    const duplicates: DuplicatePair[] = [];

    const agentEntities = graph.entities.filter((e) =>
      isAgentEntity(e)
    ) as AgentEntity[];

    // Cheap per-entity token fingerprint. `calculateEntitySimilarity` can
    // only score > 0 when two entities share an observation token AND have
    // the same entityType — so pairs failing that pre-check always score 0
    // and are safe to skip for any threshold > 0. Same `tokenizeStripped()` as
    // `calculateTextSimilarity`, so the check never rejects a > 0 pair.
    const fingerprints: Set<string>[] = agentEntities.map(
      (e) => new Set(tokenizeStripped((e.observations ?? []).join(' ')))
    );
    const candidatePairs = this.generateDuplicateCandidatePairs(
      agentEntities,
      fingerprints,
      threshold,
    );

    for (const [i, j] of candidatePairs) {
      const e1 = agentEntities[i];
      const e2 = agentEntities[j];

      // Skip if different sessions for working memories
      if (
        e1.memoryType === 'working' &&
        e2.memoryType === 'working' &&
        e1.sessionId !== e2.sessionId
      ) {
        continue;
      }

      // The inverted index already enforces these conditions for positive
      // thresholds; retain the checks for defensive equivalence.
      if (threshold > 0 && e1.entityType !== e2.entityType) continue;

      const similarity = this.calculateEntitySimilarity(e1, e2);
      if (similarity >= threshold) {
        duplicates.push({
          entity1: e1.name,
          entity2: e2.name,
          similarity,
        });
      }
    }

    return duplicates.sort((a, b) => b.similarity - a.similarity);
  }

  private generateDuplicateCandidatePairs(
    entities: AgentEntity[],
    fingerprints: Set<string>[],
    threshold: number,
  ): Array<[number, number]> {
    const pairs: Array<[number, number]> = [];
    const maxComparisons = this.config.maxDuplicateComparisons;

    if (threshold <= 0) {
      for (let i = 0; i < entities.length; i++) {
        for (let j = i + 1; j < entities.length; j++) {
          pairs.push([i, j]);
          if (pairs.length >= maxComparisons) return pairs;
        }
      }
      return pairs;
    }

    // Positive cosine similarity requires at least one shared token and an
    // equal entity type. Token postings generate only those candidates,
    // deduplicating pairs that share multiple tokens.
    const postings = new Map<string, number[]>();
    const seenPairs = new Set<string>();
    for (let current = 0; current < entities.length; current++) {
      for (const token of fingerprints[current]) {
        const key = `${entities[current].entityType}\0${token}`;
        const prior = postings.get(key) ?? [];
        for (const previous of prior) {
          const pairKey = `${previous}:${current}`;
          if (seenPairs.has(pairKey)) continue;
          seenPairs.add(pairKey);
          pairs.push([previous, current]);
          if (pairs.length >= maxComparisons) return pairs;
        }
        prior.push(current);
        postings.set(key, prior);
      }
    }
    return pairs;
  }

  /**
   * Auto-merge duplicates above threshold.
   *
   * @param threshold - Similarity threshold for duplicates
   * @param strategy - Merge strategy to use
   * @returns Array of merge results
   */
  async autoMergeDuplicates(
    threshold: number = 0.9,
    strategy: MemoryMergeStrategy = 'strongest'
  ): Promise<MergeResult[]> {
    const duplicates = await this.findDuplicates(threshold);
    const results: MergeResult[] = [];
    const mergedEntities = new Set<string>();

    for (const dup of duplicates) {
      // Skip if either entity was already merged
      if (mergedEntities.has(dup.entity1) || mergedEntities.has(dup.entity2)) {
        continue;
      }

      try {
        const result = await this.mergeMemories(
          [dup.entity1, dup.entity2],
          strategy
        );
        results.push(result);

        // Track merged entities
        mergedEntities.add(dup.entity1);
        mergedEntities.add(dup.entity2);
      } catch {
        // Entity may have been deleted in previous merge
        continue;
      }
    }

    return results;
  }

  /**
   * Get merge history for an entity.
   *
   * @param entityName - Name of entity to check history for
   * @returns Array of merge audit entities
   */
  async getMergeHistory(entityName: string): Promise<Entity[]> {
    const graph = await this.storage.loadGraph();
    return graph.entities.filter(
      (e) =>
        e.entityType === 'merge_audit' &&
        e.observations?.some((o) => o.includes(entityName))
    );
  }

  /**
   * Select the newest entity from a list.
   * @internal
   */
  private selectNewest(entities: AgentEntity[]): AgentEntity {
    return entities.reduce((newest, e) => {
      const newestTime = new Date(
        newest.lastModified ?? newest.createdAt ?? 0
      ).getTime();
      const eTime = new Date(e.lastModified ?? e.createdAt ?? 0).getTime();
      return eTime > newestTime ? e : newest;
    });
  }

  /**
   * Select the strongest entity from a list.
   * @internal
   */
  private selectStrongest(entities: AgentEntity[]): AgentEntity {
    return entities.reduce((strongest, e) => {
      const strongestScore =
        (strongest.confidence ?? 0) * (strongest.confirmationCount ?? 1);
      const eScore = (e.confidence ?? 0) * (e.confirmationCount ?? 1);
      return eScore > strongestScore ? e : strongest;
    });
  }

  /**
   * Calculate similarity between two entities.
   * @internal
   */
  private calculateEntitySimilarity(
    e1: AgentEntity,
    e2: AgentEntity
  ): number {
    // Must have same entity type
    if (e1.entityType !== e2.entityType) return 0;

    // Compare observations
    const obs1 = e1.observations?.join(' ') ?? '';
    const obs2 = e2.observations?.join(' ') ?? '';

    return this.calculateSimilarity(obs1, obs2);
  }

  /**
   * Record a merge operation in the audit trail.
   * @internal
   */
  private async recordMerge(
    mergedNames: string[],
    survivorName: string,
    strategy: MemoryMergeStrategy
  ): Promise<void> {
    const now = new Date().toISOString();
    const auditEntity = {
      name: `merge_audit_${uniqueTimeSuffix()}`,
      entityType: 'merge_audit',
      observations: [
        `Merged: ${mergedNames.join(', ')}`,
        `Survivor: ${survivorName}`,
        `Strategy: ${strategy}`,
        `Timestamp: ${now}`,
      ],
      createdAt: now,
      lastModified: now,
      importance: 3,
    };

    await this.storage.appendEntity(auditEntity);
  }

  // ==================== Configuration Access ====================

  /**
   * Get current configuration.
   */
  getConfig(): Readonly<Required<ConsolidationPipelineConfig>> {
    return { ...this.config };
  }

  // ==================== Rule Management ====================

  /**
   * Add a consolidation rule.
   *
   * @param rule - Rule to add
   *
   * @example
   * ```typescript
   * pipeline.addRule({
   *   name: 'Promote high-confidence memories',
   *   trigger: 'session_end',
   *   conditions: { minConfidence: 0.9, memoryType: 'working' },
   *   action: 'promote_to_episodic',
   *   enabled: true,
   * });
   * ```
   */
  addRule(rule: ConsolidationRule): void {
    this.rules.push(rule);
  }

  /**
   * Remove a rule by name.
   *
   * @param name - Name of rule to remove
   * @returns true if rule was found and removed
   */
  removeRule(name: string): boolean {
    const index = this.rules.findIndex((r) => r.name === name);
    if (index !== -1) {
      this.rules.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Get all registered rules.
   */
  getRules(): readonly ConsolidationRule[] {
    return this.rules;
  }

  /**
   * Clear all rules.
   */
  clearRules(): void {
    this.rules.length = 0;
  }

  /**
   * Get the RuleEvaluator instance.
   */
  getRuleEvaluator(): RuleEvaluator {
    return this.ruleEvaluator;
  }

  // ==================== Auto-Consolidation ====================

  /**
   * Run automatic consolidation based on configured rules.
   *
   * Processes all rules matching the given trigger and executes
   * actions for entities that meet the rule conditions.
   *
   * @param trigger - The trigger that invoked consolidation
   * @returns Aggregate result of all rule executions
   *
   * @example
   * ```typescript
   * // Run consolidation triggered by session end
   * const result = await pipeline.runAutoConsolidation('session_end');
   * console.log(`Promoted ${result.memoriesPromoted} memories`);
   *
   * // Manual trigger for testing
   * const manualResult = await pipeline.runAutoConsolidation('manual');
   * ```
   */
  async runAutoConsolidation(
    trigger: ConsolidationTrigger
  ): Promise<ConsolidationResult> {
    const result: ConsolidationResult = {
      memoriesProcessed: 0,
      memoriesPromoted: 0,
      memoriesMerged: 0,
      patternsExtracted: 0,
      summariesCreated: 0,
      errors: [],
    };

    // Get rules matching this trigger, sorted by priority
    const matchingRules = this.rules
      .filter((r) => r.enabled && r.trigger === trigger)
      .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));

    if (matchingRules.length === 0) {
      return result;
    }

    // Get all agent entities
    const graph = await this.storage.loadGraph();
    const entities = graph.entities.filter((e) =>
      isAgentEntity(e)
    ) as AgentEntity[];
    result.memoriesProcessed = entities.length;

    // Process each rule
    for (const rule of matchingRules) {
      const ruleResult = await this.executeRule(rule, entities);
      result.memoriesPromoted += ruleResult.promoted;
      result.memoriesMerged += ruleResult.merged;
      result.summariesCreated += ruleResult.summarized;
      result.errors.push(...ruleResult.errors);
    }

    // Clear evaluation cache after processing
    this.ruleEvaluator.clearCache();

    return result;
  }

  /**
   * Execute a single rule against a set of entities.
   *
   * @param rule - Rule to execute
   * @param entities - Entities to evaluate
   * @returns Execution results
   * @internal
   */
  private async executeRule(
    rule: ConsolidationRule,
    entities: AgentEntity[]
  ): Promise<{
    promoted: number;
    merged: number;
    summarized: number;
    errors: string[];
  }> {
    const result = {
      promoted: 0,
      merged: 0,
      summarized: 0,
      errors: [] as string[],
    };

    // Find matching entities
    const matches = entities.filter((e) =>
      this.ruleEvaluator.evaluate(e, rule.conditions).passed
    );

    // Execute action for matches
    for (const entity of matches) {
      try {
        switch (rule.action) {
          case 'promote_to_episodic':
            if (entity.memoryType === 'working') {
              await this.promoteMemory(entity.name, 'episodic');
              result.promoted++;
            }
            break;

          case 'promote_to_semantic':
            if (entity.memoryType === 'working') {
              await this.promoteMemory(entity.name, 'semantic');
              result.promoted++;
            }
            break;

          case 'summarize':
            const summarized = await this.applySummarizationToEntity(
              entity.name
            );
            if (summarized.compressionRatio > 0) {
              result.summarized++;
            }
            break;

          case 'merge_duplicates':
            // Skip merge_duplicates action for individual entities
            // This action is handled separately in autoMergeDuplicates
            break;

          case 'archive':
            // Archive action - mark for archival (future implementation)
            break;
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);
        result.errors.push(`Rule ${rule.name} failed for ${entity.name}: ${message}`);
      }
    }

    // Handle merge_duplicates action at rule level (not per entity)
    if (rule.action === 'merge_duplicates') {
      try {
        const mergeResults = await this.autoMergeDuplicates(0.9, 'strongest');
        result.merged = mergeResults.length;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        result.errors.push(`Rule ${rule.name} merge failed: ${message}`);
      }
    }

    return result;
  }

  /**
   * Manually trigger consolidation.
   *
   * Convenience method for triggering consolidation without a specific event.
   */
  async triggerManualConsolidation(): Promise<ConsolidationResult> {
    return this.runAutoConsolidation('manual');
  }
}

// ==================== ProspectivePromotionStage ====================

/**
 * Pipeline stage that promotes fired prospective intentions to
 * episodic memory. Closes the prospective-memory lifecycle: a fired
 * intention whose action delivered content (`'inject-context'`) becomes
 * a permanent episodic record tagged `'prospective-fulfilled'`.
 *
 * - `invoke` and `tag-related` actions are NOT promoted — they have
 *   side-effects but no payload worth archiving as episodic content.
 * - Idempotent: re-running on an already-promoted entity is a no-op
 *   (the entity's `memoryType` is now `'episodic'`, so the prospective
 *   filter excludes it).
 * - Self-sufficient: scans storage independently of the `entities`
 *   argument from the pipeline (prospective intentions aren't in the
 *   working-memory candidate set).
 *
 * Register via `ConsolidationPipeline.registerStage(new ProspectivePromotionStage(storage))`.
 */
export class ProspectivePromotionStage implements PipelineStage {
  readonly name = 'prospective-promotion';

  constructor(private readonly storage: IGraphStorage) {}

  async process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult> {
    const graph = await this.storage.loadGraph();
    const candidates = graph.entities
      .filter(isProspectiveMemory)
      .filter((e) => e.lifecycle.status === 'fired' && e.action.kind === 'inject-context');

    let transformed = 0;
    const errors: string[] = [];
    const nowIso = new Date().toISOString();

    for (const entity of candidates) {
      const ctx = `fireCount=${entity.lifecycle.fireCount}, action=${entity.action.kind}`;
      try {
        const newTags = Array.from(new Set([...(entity.tags ?? []), 'prospective-fulfilled']));
        const ok = await this.storage.updateEntity(entity.name, {
          memoryType: 'episodic',
          tags: newTags,
          lastModified: nowIso,
        } as unknown as Partial<Entity>);
        if (ok) {
          transformed++;
        } else {
          // updateEntity returns false when the entity is missing —
          // signals a vanished-mid-batch race (concurrent delete /
          // governance rollback / segment-mode flush). Surface it
          // rather than silently counting it as transformed.
          errors.push(
            `ProspectivePromotionStage: entity '${entity.name}' disappeared mid-batch (${ctx})`
          );
        }
      } catch (err) {
        errors.push(
          `ProspectivePromotionStage: failed to promote '${entity.name}' (${ctx}): ${
            err instanceof Error ? err.message : String(err)
          }`
        );
      }
    }

    return { processed: candidates.length, transformed, errors };
  }
}

/**
 * Configuration for `ReflectionStage`.
 */
export interface ReflectionStageConfig {
  /** Minimum `PatternResult.confidence` to qualify (default 0.4). */
  minConfidence?: number;
  /** `minOccurrences` argument to `PatternDetector.detectPatterns` (default 2). */
  minPatternOccurrences?: number;
  /** Reflection scope written to the new `ReflectionRecord` (default 'session'). */
  scope?: ReflectionScope;
  /** Circuit-breaker on observations per run (default 500). */
  maxObservationsPerRun?: number;
  /**
   * Optional `ExperienceExtractor` (Phase δ.3). When supplied, the stage
   * builds a `TrajectoryCluster` from the qualifying candidates and
   * passes the resulting `Experience.type` as `ReflectionInput.experienceType`
   * on the created reflection. When omitted, `experienceType` is left
   * undefined.
   */
  experienceExtractor?: ExperienceExtractor;
}

/**
 * Pipeline stage that produces `ReflectionEntity` records from
 * candidate episodic memories. Mirrors `ProspectivePromotionStage`'s
 * self-sufficient pattern (scans storage directly; ignores the
 * `entities` argument).
 *
 * Pipeline:
 * 1. Load episodic candidates from storage (filter by optional session
 *    when called via `runOnSessionEnd`)
 * 2. Collect observations up to `maxObservationsPerRun`
 * 3. Run `PatternDetector.detectPatterns` → early return if all
 *    patterns are below `minConfidence`
 * 4. Run `TrajectoryCompressor.distill` → derive
 *    `generalization_confidence = min(1 - compressionRatio, maxPatternConfidence)`
 * 5. Call `AgentReflectionManager.create` once (content-hash dedup at that
 *    layer handles repeat runs)
 *
 * **Additive semantics** (Sprint 8 user decision): evidence entities
 * are NOT mutated. The reflection sits alongside them as a derived
 * overlay. Re-running is idempotent because `AgentReflectionManager.create`
 * dedups on the evidence-set hash.
 *
 * Register on the default pipeline via
 * `ConsolidationPipeline.registerStage(reflectionStage)`, or invoke
 * `stage.runOnSessionEnd(sessionId)` directly from session-end
 * handlers.
 */
export class ReflectionStage implements PipelineStage {
  readonly name = 'reflection';
  private readonly minConfidence: number;
  private readonly minPatternOccurrences: number;
  private readonly scope: ReflectionScope;
  private readonly maxObservationsPerRun: number;
  private readonly experienceExtractor?: ExperienceExtractor;

  constructor(
    private readonly storage: IGraphStorage,
    private readonly reflectionManager: AgentReflectionManager,
    private readonly patternDetector: PatternDetector,
    private readonly trajectoryCompressor: TrajectoryCompressor,
    config: ReflectionStageConfig = {}
  ) {
    this.minConfidence = config.minConfidence ?? 0.4;
    this.minPatternOccurrences = config.minPatternOccurrences ?? 2;
    this.scope = config.scope ?? 'session';
    this.maxObservationsPerRun = config.maxObservationsPerRun ?? 500;
    this.experienceExtractor = config.experienceExtractor;
  }

  async process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult> {
    return this.runInternal(undefined);
  }

  /**
   * Convenience helper for session-end triggers. Scopes the candidate
   * set to entities whose `sessionId === sessionId`. Sets
   * `sourceSessionId` on the resulting reflection.
   */
  async runOnSessionEnd(sessionId: string): Promise<StageResult> {
    assertNonEmptyString(sessionId, 'sessionId', 'ReflectionStage.runOnSessionEnd');
    return this.runInternal(sessionId);
  }

  private async runInternal(sessionId: string | undefined): Promise<StageResult> {
    const graph = await this.storage.loadGraph();
    const candidates = graph.entities.filter(isAgentEntity).filter((e) => {
      if (e.memoryType !== 'episodic' && e.memoryType !== 'semantic') return false;
      if (sessionId !== undefined && e.sessionId !== sessionId) return false;
      return true;
    });

    if (candidates.length === 0) {
      return { processed: 0, transformed: 0, errors: [] };
    }

    const observations: string[] = [];
    const observationEntityNames: string[] = [];
    for (const entity of candidates) {
      for (const obs of entity.observations ?? []) {
        if (observations.length >= this.maxObservationsPerRun) break;
        observations.push(obs);
        observationEntityNames.push(entity.name);
      }
      if (observations.length >= this.maxObservationsPerRun) break;
    }

    const patterns = this.patternDetector.detectPatterns(
      observations,
      this.minPatternOccurrences,
      observationEntityNames
    );
    const maxPatternConfidence = patterns.reduce((m, p) => Math.max(m, p.confidence), 0);
    if (patterns.length === 0 || maxPatternConfidence < this.minConfidence) {
      // Surface a diagnostic so callers can distinguish "no candidates"
      // (transformed=0, errors=[]) from "candidates existed but didn't
      // qualify" (transformed=0, errors=['[info] ...']). The [info]
      // prefix marks this as non-fatal — pipeline aggregators that
      // gate on errors.length should filter it out.
      const reason =
        patterns.length === 0
          ? 'no patterns detected'
          : `max pattern confidence ${maxPatternConfidence.toFixed(2)} < minConfidence ${this.minConfidence}`;
      return {
        processed: candidates.length,
        transformed: 0,
        errors: [`[info] ReflectionStage: skipped reflection (${reason})`],
      };
    }

    let compression: Awaited<ReturnType<TrajectoryCompressor['distill']>>;
    const errors: string[] = [];
    try {
      compression = await this.trajectoryCompressor.distill(observations);
    } catch (err) {
      errors.push(
        `ReflectionStage: TrajectoryCompressor.distill failed: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
      return { processed: candidates.length, transformed: 0, errors };
    }

    // Narrow `evidence` to entities whose observations actually matched a
    // qualifying pattern. `detectPatterns` populates `sourceEntities` from
    // the parallel `observationEntityNames` we passed; we union those
    // across patterns above `minConfidence` and dedup+sort for determinism.
    const evidence = [
      ...new Set(
        patterns
          .filter((p) => p.confidence >= this.minConfidence)
          .flatMap((p) => p.sourceEntities)
      ),
    ].sort();

    // Clamp to `[0, 1]` defensively: `TrajectoryCompressor.compressionRatio`
    // can exceed 1.0 in edge cases (ellipsis suffix on very short totals,
    // multibyte expansion). Without the clamp, a negative input crashes
    // `validateConfidence` in `AgentReflectionManager.create`.
    const confidence = Math.max(
      0,
      Math.min(1, 1 - compression.compressionRatio, maxPatternConfidence)
    );
    const keyInsights = patterns.slice(0, 5).map((p) => p.pattern);

    // Optional Phase δ.3 wiring: when an `ExperienceExtractor` is
    // supplied, classify the cluster and tag the reflection's
    // `experienceType`. Entities expose no `actions` field, so
    // observation-heavy clusters consistently classify as 'heuristic'
    // — by design for the reflection use case.
    let experienceType: string | undefined;
    if (this.experienceExtractor) {
      const trajectories: Trajectory[] = candidates.map((e) => ({
        id: e.name,
        sessionId: e.sessionId ?? '',
        observations: e.observations ?? [],
        actions: [],
        outcome: 'unknown',
        context: {},
        timestamp: e.createdAt ?? new Date().toISOString(),
      }));
      const cluster: TrajectoryCluster = {
        id: `reflection-${Date.now()}`,
        method: 'semantic',
        trajectories,
        cohesion: maxPatternConfidence,
      };
      const experience = await this.experienceExtractor.synthesizeExperience(cluster);
      experienceType = experience.type;
    }

    try {
      await this.reflectionManager.create({
        scope: this.scope,
        evidence,
        summary: compression.summary || keyInsights[0] || 'pattern reflection',
        generalization_confidence: confidence,
        keyInsights,
        experienceType,
        sourceSessionId: sessionId,
      });
      return { processed: candidates.length, transformed: 1, errors };
    } catch (err) {
      errors.push(
        `ReflectionStage: AgentReflectionManager.create failed: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
      return { processed: candidates.length, transformed: 0, errors };
    }
  }
}

// ==================== HeuristicExtractionStage (3B.8b) ====================

/** Configuration for `HeuristicExtractionStage`. */
export interface HeuristicExtractionStageConfig {
  /**
   * Minimum `ReflectionRecord.generalization_confidence` to consider a
   * reflection as an extraction source. Default 0.4.
   */
  minConfidence?: number;
  /** Circuit-breaker on heuristics emitted per run. Default 50. */
  maxPerRun?: number;
  /**
   * Initial confidence applied to heuristics derived from resolved
   * failures. Default 0.6.
   */
  failureConfidence?: number;
  /**
   * Cap on the initial confidence applied to heuristics derived from
   * reflections (`min(generalization_confidence, cap)`). Default 0.7 —
   * reflections are aggregates so we trust them more than a single
   * resolved failure, but cap below 1.0 to leave headroom for
   * `reinforce` to keep raising it.
   */
  reflectionConfidenceCap?: number;
}

/**
 * Pipeline stage that crystallises resolved `FailureRecord`s and
 * qualifying `ReflectionRecord`s into `HeuristicEntity` records.
 *
 * Triggers:
 * - The default `ConsolidationPipeline.runAutoConsolidation()` cycle
 *   (no env gate: the stage is not wired into the default cycle by
 *   `ManagerContext`; callers add it to the pipeline explicitly).
 * - `runOnResolution(failureId)` for an explicit single-failure pass,
 *   mirroring `ReflectionStage.runOnSessionEnd`.
 *
 * Extraction rules (deliberately conservative):
 * 1. **Resolved failures** with non-empty `resolvedReason` AND
 *    `alternative_taken`:
 *    - condition = `failureRecord.applicability_hint`
 *    - action    = `"Avoid: ${attempted}. Prefer: ${alternative_taken}"`
 *    - initialConfidence = `failureConfidence` (default 0.6)
 * 2. **Reflections** with `experienceType` set AND
 *    `generalization_confidence >= minConfidence` AND non-empty
 *    `keyInsights[]`: one heuristic per insight.
 *    - condition = `reflectionRecord.summary`
 *    - action    = the `keyInsight` string
 *    - initialConfidence = `min(generalization_confidence, reflectionConfidenceCap)`
 *
 * Content-hash dedup: each candidate is content-addressed by
 * `h_${sha256(condition + '|' + action)}` and `HeuristicManager.add`
 * is called with that explicit id — repeat runs are idempotent.
 */
export class HeuristicExtractionStage implements PipelineStage {
  readonly name = 'heuristic-extraction';
  private readonly minConfidence: number;
  private readonly maxPerRun: number;
  private readonly failureConfidence: number;
  private readonly reflectionConfidenceCap: number;

  constructor(
    private readonly storage: IGraphStorage,
    private readonly heuristicManager: HeuristicManager,
    config: HeuristicExtractionStageConfig = {},
  ) {
    this.minConfidence = config.minConfidence ?? 0.4;
    this.maxPerRun = config.maxPerRun ?? 50;
    this.failureConfidence = config.failureConfidence ?? 0.6;
    this.reflectionConfidenceCap = config.reflectionConfidenceCap ?? 0.7;
  }

  async process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult> {
    return this.runInternal(undefined);
  }

  /**
   * Scope the extraction to a single failure. Useful as a session-end
   * or `markResolved`-time hook so a single resolution immediately
   * produces its heuristic without waiting on the next consolidation
   * cycle.
   */
  async runOnResolution(failureId: string): Promise<StageResult> {
    assertNonEmptyString(failureId, 'failureId', 'HeuristicExtractionStage.runOnResolution');
    return this.runInternal(failureId);
  }

  private async runInternal(scopedFailureId: string | undefined): Promise<StageResult> {
    const graph = await this.storage.loadGraph();
    const errors: string[] = [];
    let transformed = 0;
    let processed = 0;

    type Candidate = { condition: string; action: string; initialConfidence: number };
    const candidates: Candidate[] = [];

    for (const entity of graph.entities) {
      if (candidates.length >= this.maxPerRun) break;

      if (isFailureMemory(entity)) {
        if (scopedFailureId !== undefined && entity.name !== scopedFailureId) continue;
        const fr = entity.failureRecord;
        if (fr.lifecycle.status !== 'resolved') continue;
        if (!fr.lifecycle.resolvedReason || fr.lifecycle.resolvedReason.trim().length === 0) continue;
        if (!fr.alternative_taken || fr.alternative_taken.trim().length === 0) continue;
        processed++;
        candidates.push({
          condition: fr.applicability_hint,
          action: `Avoid: ${fr.attempted}. Prefer: ${fr.alternative_taken}`,
          initialConfidence: this.failureConfidence,
        });
        continue;
      }

      if (scopedFailureId !== undefined) continue; // runOnResolution: failures only

      if (isReflectionMemory(entity)) {
        const rr = entity.reflectionRecord;
        if (rr.archived === true) continue;
        if (!rr.experienceType) continue;
        if (rr.generalization_confidence < this.minConfidence) continue;
        if (!rr.keyInsights || rr.keyInsights.length === 0) continue;
        processed++;
        const conf = Math.min(rr.generalization_confidence, this.reflectionConfidenceCap);
        for (const insight of rr.keyInsights) {
          if (candidates.length >= this.maxPerRun) break;
          if (!insight || insight.trim().length === 0) continue;
          candidates.push({
            condition: rr.summary,
            action: insight,
            initialConfidence: conf,
          });
        }
      }
    }

    for (const c of candidates) {
      const id = `h_${heuristicContentHash(c.condition, c.action)}` as HeuristicId;
      try {
        const before = this.storage.getEntityByName(id);
        await this.heuristicManager.add({
          id,
          condition: c.condition,
          action: c.action,
          initialConfidence: c.initialConfidence,
        });
        if (!before) transformed++;
      } catch (err) {
        errors.push(
          `HeuristicExtractionStage: add('${id}') failed: ${
            err instanceof Error ? err.message : String(err)
          }`,
        );
      }
    }

    return { processed, transformed, errors };
  }
}

/**
 * Stable content hash for a (condition, action) pair. Pipe separator
 * is safe — neither field contains `|` in any well-formed extraction
 * source we've encountered.
 */
function heuristicContentHash(condition: string, action: string): string {
  return createHash('sha256').update(`${condition}|${action}`).digest('hex').slice(0, 16);
}

// ==================== ObservationDedupReportStage (Phase B) ====================

/** Configuration for `ObservationDedupReportStage`. */
export interface ObservationDedupReportStageConfig {
  /** Pass-through filter forwarded to `findDuplicateObservations`. */
  filter?: ObservationDedupFilter;
  /**
   * When `true`, also run `findJaccardDuplicates` and report those
   * groups. Default `false` — the exact tier is cheap; Jaccard is
   * O(o²) and opt-in.
   */
  includeJaccard?: boolean;
}

/**
 * Diagnostic `PipelineStage` that reports cross-entity duplicate
 * observations without mutating anything. Emits one `[info]`-prefixed
 * entry per duplicate group on `StageResult.errors`, mirroring
 * `ReflectionStage`'s diagnostic convention (the `[info]` prefix marks
 * the entry as non-fatal — aggregators that gate on `errors.length`
 * should filter it out). `transformed` is always 0.
 *
 * Not auto-registered on `ConsolidationPipeline` — construct and
 * `registerStage()` explicitly when you want periodic reporting.
 */
export class ObservationDedupReportStage implements PipelineStage {
  readonly name = 'observation-dedup-report';
  private readonly filter?: ObservationDedupFilter;
  private readonly includeJaccard: boolean;

  constructor(
    private readonly manager: ObservationDedupManager,
    config: ObservationDedupReportStageConfig = {},
  ) {
    this.filter = config.filter;
    this.includeJaccard = config.includeJaccard ?? false;
  }

  async process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult> {
    const errors: string[] = [];
    const exact = await this.manager.findDuplicateObservations(this.filter);
    for (const g of exact) {
      errors.push(
        `[info] ObservationDedupReportStage: ${g.occurrences.length} occurrences of "${truncate(g.observation, 80)}" (tier=exact)`,
      );
    }
    if (this.includeJaccard) {
      const jaccard = await this.manager.findJaccardDuplicates(this.filter);
      for (const g of jaccard) {
        errors.push(
          `[info] ObservationDedupReportStage: ${g.occurrences.length} occurrences ~~ "${truncate(g.observation, 80)}" (tier=jaccard)`,
        );
      }
    }
    return { processed: errors.length, transformed: 0, errors };
  }
}

/** Field updates applied to a working memory when it is promoted. */
function buildPromotionUpdates(
  agentEntity: AgentEntity,
  targetType: MemoryType,
  now: string
): Partial<AgentEntity> {
  // Semantic promotion abstracts session context and episodic keeps it; both
  // are handled by the stages and by keeping sessionId/timestamps intact.
  return {
    // Change memory type
    memoryType: targetType,

    // Clear working memory fields
    isWorkingMemory: false,
    expiresAt: undefined,

    // Set promotion metadata
    promotedAt: now,
    promotedFrom: agentEntity.sessionId,
    markedForPromotion: false,

    // Update timestamp
    lastModified: now,
  };
}

/** Message text used in promotion error reports. */
function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function truncate(s: string, n: number): string {
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
