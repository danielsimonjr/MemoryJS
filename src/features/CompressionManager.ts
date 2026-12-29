/**
 * Compression Manager
 *
 * Handles duplicate detection, entity merging, and graph compression.
 * Extracted from SearchManager (Phase 4: Consolidate God Objects).
 *
 * @module features/CompressionManager
 */

import { jaccard } from '../utils/textSimilarity.js';
import type { Entity, Relation, GraphCompressionResult, KnowledgeGraph, LongRunningOperationOptions, PreparedEntity } from '../types/index.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import {
  levenshteinDistance,
  checkCancellation,
  createProgressReporter,
  createProgress,
  fnv1aHash,
} from '../utils/index.js';
import { EntityNotFoundError, InsufficientEntitiesError, ValidationError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';
import { SIMILARITY_WEIGHTS, DEFAULT_DUPLICATE_THRESHOLD } from '../utils/constants.js';
import {
  fireGovernanceAudits,
  preflightGovernedGraphMutation,
  type GovernanceHooks,
} from '../core/EntityManager.js';

const EMPTY_STRING_SET: ReadonlySet<string> = new Set<string>();
const EMPTY_STRING_ARRAY: readonly string[] = [];

/** Lightweight prepared record stored directly inside prefix buckets during findDuplicates. */
interface DuplicateCandidate {
  readonly name: string;
  readonly nameLower: string;
  readonly obsList: readonly string[];
  readonly observationSet: ReadonlySet<string>;
  readonly tagList: readonly string[];
  readonly tagSet: ReadonlySet<string>;
  processed: boolean;
}

/**
 * Combine the four factor results of an entity comparison into one weighted score.
 *
 * Uses the weights in SIMILARITY_WEIGHTS. Each caller computes the factors
 * in its own read order, so this function only does the arithmetic.
 *
 * @param nameSimilarity - One minus the normalized Levenshtein distance of the lowercased names
 * @param typesMatch - True when the lowercased entity types are equal
 * @param observationSimilarity - Jaccard similarity of the lowercased observation sets
 * @param hasTags - True when the tag factor applies
 * @param tagSimilarity - Jaccard similarity of the lowercased tag sets, used only when hasTags is true
 * @returns Similarity score from 0 (completely different) to 1 (identical)
 */
function weightedEntitySimilarity(
  nameSimilarity: number,
  typesMatch: boolean,
  observationSimilarity: number,
  hasTags: boolean,
  tagSimilarity: number,
): number {
  let score = 0;
  let factors = 0;

  score += nameSimilarity * SIMILARITY_WEIGHTS.NAME;
  factors += SIMILARITY_WEIGHTS.NAME;

  if (typesMatch) {
    score += SIMILARITY_WEIGHTS.TYPE;
  }
  factors += SIMILARITY_WEIGHTS.TYPE;

  score += observationSimilarity * SIMILARITY_WEIGHTS.OBSERVATIONS;
  factors += SIMILARITY_WEIGHTS.OBSERVATIONS;

  if (hasTags) {
    score += tagSimilarity * SIMILARITY_WEIGHTS.TAGS;
    factors += SIMILARITY_WEIGHTS.TAGS;
  }

  return factors > 0 ? score / factors : 0;
}

/**
 * Manages compression operations for the knowledge graph.
 */
export class CompressionManager {
  constructor(
    private storage: GraphStorage,
    private readonly governanceHooks?: GovernanceHooks,
  ) {}

  /**
   * Prepare an entity for efficient similarity comparisons.
   * Pre-computes all normalized data to avoid repeated computation.
   *
   * Phase 12 Sprint 1: Added nameHash for fast bucketing.
   *
   * @param entity - The entity to prepare
   * @returns PreparedEntity with pre-computed data including hash
   */
  protected prepareEntity(entity: Entity): PreparedEntity {
    const nameLower = entity.name.toLowerCase();
    return {
      entity,
      nameLower,
      typeLower: entity.entityType.toLowerCase(),
      observationSet: new Set(entity.observations.map(o => o.toLowerCase())),
      tagSet: new Set((entity.tags ?? []).map(t => t.toLowerCase())),
      nameHash: fnv1aHash(nameLower),
    };
  }

  /**
   * Prepare a lightweight duplicate candidate stored directly in prefix buckets.
   * Keeps deduplicated lowercase arrays alongside Sets so inner-loop intersections
   * use plain indexed loops without allocating Set iterators.
   */
  private prepareCandidate(entity: Entity): DuplicateCandidate {
    const obs = entity.observations;
    let observationSet: ReadonlySet<string>;
    let obsList: readonly string[];
    if (obs.length === 0) {
      observationSet = EMPTY_STRING_SET;
      obsList = EMPTY_STRING_ARRAY;
    } else {
      const set = new Set<string>();
      const list: string[] = [];
      for (let i = 0; i < obs.length; i++) {
        const lower = obs[i].toLowerCase();
        if (!set.has(lower)) {
          set.add(lower);
          list.push(lower);
        }
      }
      observationSet = set;
      obsList = list;
    }

    const tags = entity.tags;
    let tagSet: ReadonlySet<string>;
    let tagList: readonly string[];
    if (!tags || tags.length === 0) {
      tagSet = EMPTY_STRING_SET;
      tagList = EMPTY_STRING_ARRAY;
    } else {
      const set = new Set<string>();
      const list: string[] = [];
      for (let i = 0; i < tags.length; i++) {
        const lower = tags[i].toLowerCase();
        if (!set.has(lower)) {
          set.add(lower);
          list.push(lower);
        }
      }
      tagSet = set;
      tagList = list;
    }

    return {
      name: entity.name,
      nameLower: entity.name.toLowerCase(),
      obsList,
      observationSet,
      tagList,
      tagSet,
      processed: false,
    };
  }

  /**
   * Calculate similarity between two entities using multiple heuristics.
   *
   * Uses configurable weights defined in SIMILARITY_WEIGHTS constant.
   * See SIMILARITY_WEIGHTS for the breakdown of scoring factors.
   *
   * @param e1 - First entity
   * @param e2 - Second entity
   * @returns Similarity score from 0 (completely different) to 1 (identical)
   */
  calculateEntitySimilarity(e1: Entity, e2: Entity): number {
    // Name similarity (Levenshtein-based)
    const nameDistance = levenshteinDistance(e1.name.toLowerCase(), e2.name.toLowerCase());
    const maxNameLength = Math.max(e1.name.toLowerCase().length, e2.name.toLowerCase().length);
    const nameSimilarity = 1 - nameDistance / maxNameLength;

    // Type similarity (exact match)
    const typesMatch = e1.entityType.toLowerCase() === e2.entityType.toLowerCase();

    // Observation overlap (Jaccard similarity)
    const obs1Set = new Set(e1.observations.map(o => o.toLowerCase()));
    const obs2Set = new Set(e2.observations.map(o => o.toLowerCase()));
    const observationSimilarity = jaccard(obs1Set, obs2Set);

    // Tag overlap (Jaccard similarity) - match prepared version's logic
    const hasTags = (e1.tags?.length ?? 0) > 0 || (e2.tags?.length ?? 0) > 0;
    let tagSimilarity = 0;
    if (hasTags) {
      const tags1Set = new Set((e1.tags ?? []).map(t => t.toLowerCase()));
      const tags2Set = new Set((e2.tags ?? []).map(t => t.toLowerCase()));
      tagSimilarity = jaccard(tags1Set, tags2Set);
    }

    return weightedEntitySimilarity(nameSimilarity, typesMatch, observationSimilarity, hasTags, tagSimilarity);
  }

  /**
   * Efficiently calculate intersection size of two Sets without creating a new Set.
   * Iterates over the smaller set for O(min(m,n)) complexity.
   */
  private setIntersectionSize(a: ReadonlySet<string>, b: ReadonlySet<string>): number {
    if (a.size === 0 || b.size === 0) return 0;
    const [smaller, larger] = a.size <= b.size ? [a, b] : [b, a];
    let count = 0;
    for (const item of smaller) {
      if (larger.has(item)) count++;
    }
    return count;
  }

  /**
   * Calculate similarity between two prepared entities.
   * OPTIMIZED: Uses pre-computed Sets to avoid O(n) set creation per comparison.
   *
   * @param p1 - First prepared entity
   * @param p2 - Second prepared entity
   * @returns Similarity score from 0 (completely different) to 1 (identical)
   */
  protected calculatePreparedSimilarity(p1: PreparedEntity, p2: PreparedEntity): number {
    // Name similarity (Levenshtein-based) - use pre-computed lowercase
    const nameDistance = levenshteinDistance(p1.nameLower, p2.nameLower);
    const maxNameLength = Math.max(p1.nameLower.length, p2.nameLower.length);
    const nameSimilarity = 1 - nameDistance / maxNameLength;

    // Type similarity (exact match) - use pre-computed lowercase
    const typesMatch = p1.typeLower === p2.typeLower;

    // Observation overlap (Jaccard similarity) - use pre-computed Sets
    const obsIntersectionSize = this.setIntersectionSize(p1.observationSet, p2.observationSet);
    const obsUnionSize = p1.observationSet.size + p2.observationSet.size - obsIntersectionSize;
    const observationSimilarity = obsUnionSize > 0 ? obsIntersectionSize / obsUnionSize : 0;

    // Tag overlap (Jaccard similarity) - use pre-computed Sets
    const hasTags = p1.tagSet.size > 0 || p2.tagSet.size > 0;
    let tagSimilarity = 0;
    if (hasTags) {
      const tagIntersectionSize = this.setIntersectionSize(p1.tagSet, p2.tagSet);
      const tagUnionSize = p1.tagSet.size + p2.tagSet.size - tagIntersectionSize;
      tagSimilarity = tagUnionSize > 0 ? tagIntersectionSize / tagUnionSize : 0;
    }

    return weightedEntitySimilarity(nameSimilarity, typesMatch, observationSimilarity, hasTags, tagSimilarity);
  }

  /**
   * Fast intersection size using precomputed deduplicated lists against the
   * larger Set (avoids Set iterator allocation in the O(k²) inner loop).
   */
  private listSetIntersectionSize(
    listA: readonly string[],
    setA: ReadonlySet<string>,
    listB: readonly string[],
    setB: ReadonlySet<string>,
  ): number {
    const smaller = listA.length <= listB.length ? listA : listB;
    const larger = listA.length <= listB.length ? setB : setA;
    let count = 0;
    for (let i = 0; i < smaller.length; i++) {
      if (larger.has(smaller[i])) count++;
    }
    return count;
  }

  /**
   * Test whether two same-type duplicate candidates meet `threshold`.
   * Evaluates cheap observation/tag Jaccard first to derive an exact Levenshtein
   * `maxDistance` cutoff, skipping edit distance altogether whenever the
   * threshold is unreachable or already met, and bounding DP work otherwise.
   */
  private meetsSameTypeThreshold(
    p1: DuplicateCandidate,
    p2: DuplicateCandidate,
    threshold: number
  ): boolean {
    const obsSize1 = p1.obsList.length;
    const obsSize2 = p2.obsList.length;
    let observationSimilarity = 0;
    if (obsSize1 > 0 && obsSize2 > 0) {
      const obsInter = this.listSetIntersectionSize(p1.obsList, p1.observationSet, p2.obsList, p2.observationSet);
      observationSimilarity = obsInter / (obsSize1 + obsSize2 - obsInter);
    }

    const tagSize1 = p1.tagList.length;
    const tagSize2 = p2.tagList.length;
    const hasTags = tagSize1 > 0 || tagSize2 > 0;
    let tagSimilarity = 0;
    if (tagSize1 > 0 && tagSize2 > 0) {
      const tagInter = this.listSetIntersectionSize(p1.tagList, p1.tagSet, p2.tagList, p2.tagSet);
      tagSimilarity = tagInter / (tagSize1 + tagSize2 - tagInter);
    }

    const factors = hasTags
      ? SIMILARITY_WEIGHTS.NAME + SIMILARITY_WEIGHTS.TYPE + SIMILARITY_WEIGHTS.OBSERVATIONS + SIMILARITY_WEIGHTS.TAGS
      : SIMILARITY_WEIGHTS.NAME + SIMILARITY_WEIGHTS.TYPE + SIMILARITY_WEIGHTS.OBSERVATIONS;
    const nonNameScore =
      SIMILARITY_WEIGHTS.TYPE +
      observationSimilarity * SIMILARITY_WEIGHTS.OBSERVATIONS +
      (hasTags ? tagSimilarity * SIMILARITY_WEIGHTS.TAGS : 0);

    const len1 = p1.nameLower.length;
    const len2 = p2.nameLower.length;
    const maxNameLength = len1 >= len2 ? len1 : len2;
    if (maxNameLength === 0) return false; // 1 - 0/0 is NaN -> NaN >= threshold is false

    // Upper bound check: even an identical name (nameSimilarity = 1) cannot reach threshold.
    const requiredScore = threshold * factors;
    if (nonNameScore + SIMILARITY_WEIGHTS.NAME + 1e-12 < requiredScore) {
      return false;
    }

    // Lower bound check: even a completely disjoint name (nameSimilarity = 0) meets threshold.
    if (nonNameScore >= requiredScore) {
      return true;
    }

    // Exact maximum Levenshtein edit distance that can still reach threshold.
    const minNameSim = (requiredScore - nonNameScore) / SIMILARITY_WEIGHTS.NAME;
    const maxDist = Math.floor(maxNameLength * (1 - minNameSim) + 1e-9);
    if (maxDist < 0) return false;
    if (Math.abs(len1 - len2) > maxDist) return false;

    const nameDistance = levenshteinDistance(p1.nameLower, p2.nameLower, maxDist);
    if (nameDistance > maxDist) return false;

    const nameSimilarity = 1 - nameDistance / maxNameLength;
    return weightedEntitySimilarity(nameSimilarity, true, observationSimilarity, hasTags, tagSimilarity) >= threshold;
  }

  /**
   * Find duplicate entities in the graph based on similarity threshold.
   *
   * OPTIMIZED: Uses bucketing strategies to reduce O(n²) comparisons:
   * 1. Buckets entities by entityType (only compare same types)
   * 2. Within each type, buckets by name prefix (first 2 chars normalized)
   * 3. Only compares entities within same or adjacent buckets
   * 4. Uses symmetric upper-triangle intra-bucket loops and bounded Levenshtein cutoffs
   *
   * Phase 9B: Supports progress tracking and cancellation via LongRunningOperationOptions.
   *
   * Complexity: O(n·k) where k is average bucket size (typically << n)
   *
   * @param threshold - Similarity threshold (0.0 to 1.0), default DEFAULT_DUPLICATE_THRESHOLD
   * @param options - Optional progress/cancellation options (Phase 9B)
   * @returns Array of duplicate groups (each group has similar entities)
   * @throws OperationCancelledError If operation is cancelled via signal (Phase 9B)
   */
  async findDuplicates(
    threshold: number = DEFAULT_DUPLICATE_THRESHOLD,
    options?: LongRunningOperationOptions
  ): Promise<string[][]> {
    // Check for early cancellation
    checkCancellation(options?.signal, 'findDuplicates');

    const graph = await this.storage.loadGraph();
    // Versioning guard: skip superseded entities
    const entities: Entity[] = [];
    for (let i = 0; i < graph.entities.length; i++) {
      const e = graph.entities[i];
      if (e.isLatest !== false) entities.push(e);
    }

    const duplicateGroups: string[][] = [];

    // Setup progress reporter
    const reportProgress = createProgressReporter(options?.onProgress);
    const totalEntities = entities.length;
    let processedCount = 0;
    reportProgress?.(createProgress(0, totalEntities, 'findDuplicates'));

    // Step 1: Bucket entities by type (reduces comparisons drastically)
    const typeMap = new Map<string, Entity[]>();
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      const normalizedType = entity.entityType.toLowerCase();
      const bucket = typeMap.get(normalizedType);
      if (bucket !== undefined) {
        bucket.push(entity);
      } else {
        typeMap.set(normalizedType, [entity]);
      }
    }

    // Step 2: For each type bucket, sub-bucket prepared candidates by name prefix
    for (const typeEntities of typeMap.values()) {
      // Check for cancellation between type buckets
      checkCancellation(options?.signal, 'findDuplicates');

      // Skip single-entity types (no duplicates possible; skip prepare work too)
      if (typeEntities.length < 2) {
        processedCount += typeEntities.length;
        reportProgress?.(createProgress(processedCount, totalEntities, 'findDuplicates'));
        continue;
      }

      // Create name prefix buckets (first 2 chars, normalized) holding prepared candidates directly
      const prefixMap = new Map<string, DuplicateCandidate[]>();
      for (let i = 0; i < typeEntities.length; i++) {
        const candidate = this.prepareCandidate(typeEntities[i]);
        const prefix = candidate.nameLower.slice(0, 2);
        const bucket = prefixMap.get(prefix);
        if (bucket !== undefined) {
          bucket.push(candidate);
        } else {
          prefixMap.set(prefix, [candidate]);
        }
      }

      // Step 3: Compare only within buckets (upper-triangle) and adjacent next bucket
      const prefixKeys = Array.from(prefixMap.keys()).sort();

      for (let bucketIdx = 0; bucketIdx < prefixKeys.length; bucketIdx++) {
        // Check for cancellation between prefix buckets
        checkCancellation(options?.signal, 'findDuplicates');

        const currentBucket = prefixMap.get(prefixKeys[bucketIdx])!;
        const nextBucket = bucketIdx + 1 < prefixKeys.length
          ? prefixMap.get(prefixKeys[bucketIdx + 1])!
          : undefined;
        const currLen = currentBucket.length;

        for (let i = 0; i < currLen; i++) {
          const p1 = currentBucket[i];
          if (p1.processed) continue;

          let group: string[] | null = null;

          // Symmetric intra-bucket scan: pairs (j, i) with j < i were already tested.
          for (let j = i + 1; j < currLen; j++) {
            const p2 = currentBucket[j];
            if (p2.processed || p1.name === p2.name) continue;
            if (this.meetsSameTypeThreshold(p1, p2, threshold)) {
              if (group === null) group = [p1.name];
              group.push(p2.name);
              p2.processed = true;
            }
          }

          // Adjacent next-bucket scan (fuzzy prefix boundary)
          if (nextBucket !== undefined) {
            const nextLen = nextBucket.length;
            for (let j = 0; j < nextLen; j++) {
              const p2 = nextBucket[j];
              if (p2.processed || p1.name === p2.name) continue;
              if (this.meetsSameTypeThreshold(p1, p2, threshold)) {
                if (group === null) group = [p1.name];
                group.push(p2.name);
                p2.processed = true;
              }
            }
          }

          if (group !== null) {
            duplicateGroups.push(group);
            p1.processed = true;
          }

          processedCount++;
          reportProgress?.(createProgress(processedCount, totalEntities, 'findDuplicates'));
        }
      }
    }

    // Report completion
    reportProgress?.(createProgress(totalEntities, totalEntities, 'findDuplicates'));

    return duplicateGroups;
  }

  /**
   * Merge a group of entities into a single entity.
   *
   * Merging strategy:
   * - First entity is kept (or renamed to targetName)
   * - Observations: Union of all observations
   * - Tags: Union of all tags
   * - Importance: Maximum importance value
   * - createdAt: Earliest date
   * - lastModified: Current timestamp
   * - Relations: Redirected to kept entity, duplicates removed
   *
   * @param entityNames - Names of entities to merge (first one is kept)
   * @param targetName - Optional new name for merged entity (default: first entity name)
   * @param options - Optional configuration
   * @param options.graph - Pre-loaded graph to use (avoids reload)
   * @param options.skipSave - If true, don't save (caller will save)
   * @returns The merged entity
   * @throws InsufficientEntitiesError If less than 2 entities provided
   * @throws EntityNotFoundError If any entity not found
   */
  async mergeEntities(
    entityNames: string[],
    targetName?: string,
    options: {
      graph?: KnowledgeGraph;
      skipSave?: boolean;
    } = {}
  ): Promise<Entity> {
    if (entityNames.length < 2) {
      throw new InsufficientEntitiesError('merging', 2, entityNames.length);
    }

    // Preserve the pre-mutation graph for governance checks and audit
    // snapshots when this call owns the save.
    const beforeGraph = !options.graph && !options.skipSave
      ? this.storage.cachedGraph ?? await this.storage.loadGraph()
      : undefined;

    // Use provided graph or load fresh
    const graph = options.graph ?? await this.storage.getGraphForMutation();

    // Create an O(1) lookup map for requested entities
    const namesSet = new Set(entityNames);
    const lookupMap = new Map<string, Entity>();
    for (const entity of graph.entities) {
      if (namesSet.has(entity.name)) {
        lookupMap.set(entity.name, entity);
      }
    }

    // Versioning guard: prevent merging superseded entities
    for (const name of entityNames) {
      const e = lookupMap.get(name);
      if (e && e.isLatest === false) {
        throw new ValidationError(
          `Cannot merge superseded entity '${name}'. Use the latest version.`,
          []
        );
      }
    }

    const entitiesToMerge = entityNames.map(name => {
      const entity = lookupMap.get(name);
      if (!entity) {
        throw new EntityNotFoundError(name);
      }
      return entity;
    });

    const keepEntity = entitiesToMerge[0];
    const mergeEntities = entitiesToMerge.slice(1);

    // Merge observations (unique)
    const allObservations = new Set<string>();
    for (const entity of entitiesToMerge) {
      entity.observations.forEach(obs => allObservations.add(obs));
    }
    keepEntity.observations = Array.from(allObservations);

    // Merge tags (unique)
    const allTags = new Set<string>();
    for (const entity of entitiesToMerge) {
      if (entity.tags) {
        entity.tags.forEach(tag => allTags.add(tag));
      }
    }
    if (allTags.size > 0) {
      keepEntity.tags = Array.from(allTags);
    }

    // Use highest importance
    const importances = entitiesToMerge
      .map(e => e.importance)
      .filter(imp => imp !== undefined) as number[];
    if (importances.length > 0) {
      keepEntity.importance = Math.max(...importances);
    }

    // Use earliest createdAt
    const createdDates = entitiesToMerge
      .map(e => e.createdAt)
      .filter(date => date !== undefined) as string[];
    if (createdDates.length > 0) {
      keepEntity.createdAt = createdDates.sort()[0];
    }

    // Update lastModified
    keepEntity.lastModified = new Date().toISOString();

    // Rename if requested
    if (targetName && targetName !== keepEntity.name) {
      // Update all relations pointing to old name
      graph.relations.forEach(rel => {
        if (rel.from === keepEntity.name) rel.from = targetName;
        if (rel.to === keepEntity.name) rel.to = targetName;
      });
      keepEntity.name = targetName;
    }

    // Update relations from merged entities to point to kept entity
    for (const mergeEntity of mergeEntities) {
      graph.relations.forEach(rel => {
        if (rel.from === mergeEntity.name) rel.from = keepEntity.name;
        if (rel.to === mergeEntity.name) rel.to = keepEntity.name;
      });
    }

    // Remove duplicate relations
    const uniqueRelations = new Map<string, Relation>();
    for (const relation of graph.relations) {
      const key = `${relation.from}|${relation.to}|${relation.relationType}`;
      if (!uniqueRelations.has(key)) {
        uniqueRelations.set(key, relation);
      }
    }
    graph.relations = Array.from(uniqueRelations.values());

    // Remove merged entities
    const mergeNames = new Set(mergeEntities.map(e => e.name));
    graph.entities = graph.entities.filter(e => !mergeNames.has(e.name));

    // Save unless caller said to skip
    if (!options.skipSave) {
      const auditEvents = preflightGovernedGraphMutation(
        this.governanceHooks,
        beforeGraph ?? await this.storage.loadGraph(),
        graph,
      );
      await this.storage.saveGraph(graph);
      fireGovernanceAudits(this.governanceHooks, auditEvents, 'CompressionManager');
    }
    return keepEntity;
  }

  /**
   * Priority-based deduplication. When duplicates are found, keeps the
   * entity with the highest priority score. Priority is computed from:
   * importance (weight 0.4) > recency (0.3) > observation count (0.2) > tag count (0.1)
   *
   * @param options.threshold - Similarity threshold, default 0.7
   * @param options.dryRun - Preview without merging
   * @returns Summary of groups kept/removed and total removal count
   */
  async priorityDedup(options?: {
    threshold?: number;
    dryRun?: boolean;
  }): Promise<{
    groups: Array<{ kept: string; removed: string[]; score: number }>;
    totalRemoved: number;
  }> {
    const threshold = options?.threshold ?? DEFAULT_DUPLICATE_THRESHOLD;
    const dryRun = options?.dryRun ?? false;

    // Step 1: Find duplicate groups using existing method
    const duplicateGroups = await this.findDuplicates(threshold);

    if (duplicateGroups.length === 0) {
      return { groups: [], totalRemoved: 0 };
    }

    // Load graph once for entity data
    const graph = await this.storage.loadGraph();
    const entityMap = new Map<string, Entity>();
    for (const entity of graph.entities) {
      entityMap.set(entity.name, entity);
    }

    const now = Date.now();
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;
    const ONE_WEEK_MS = 7 * ONE_DAY_MS;

    const scoreEntity = (entity: Entity): number => {
      const importance = (entity.importance ?? 0) / 10; // normalize 0-10 → 0-1

      const lastModifiedStr = entity.lastModified ?? entity.createdAt;
      let recencyScore = 0.1;
      if (lastModifiedStr) {
        const age = now - new Date(lastModifiedStr).getTime();
        if (age <= ONE_DAY_MS) recencyScore = 1.0;
        else if (age <= ONE_WEEK_MS) recencyScore = 0.5;
        else recencyScore = 0.1;
      }

      const obsScore = (entity.observations.length / 10) * 0.2;
      const tagScore = ((entity.tags?.length ?? 0) / 5) * 0.1;

      return importance * 0.4 + recencyScore * 0.3 + obsScore + tagScore;
    };

    const resultGroups: Array<{ kept: string; removed: string[]; score: number }> = [];
    let totalRemoved = 0;

    for (const group of duplicateGroups) {
      // Score each entity in the group
      const scored = group
        .map(name => {
          const entity = entityMap.get(name);
          return { name, score: entity ? scoreEntity(entity) : 0 };
        })
        .sort((a, b) => b.score - a.score);

      const kept = scored[0];
      const removed = scored.slice(1).map(s => s.name);

      resultGroups.push({ kept: kept.name, removed, score: kept.score });
      totalRemoved += removed.length;

      if (!dryRun) {
        // Merge: put highest-priority entity first so mergeEntities() keeps it
        const mergeOrder = [kept.name, ...removed];
        await this.mergeEntities(mergeOrder);
      }
    }

    return { groups: resultGroups, totalRemoved };
  }

  /**
   * Compress the knowledge graph by finding and merging duplicates.
   * OPTIMIZED: Loads graph once, performs all merges, saves once.
   *
   * Phase 9B: Supports progress tracking and cancellation via LongRunningOperationOptions.
   *
   * @param threshold - Similarity threshold for duplicate detection (0.0 to 1.0), default DEFAULT_DUPLICATE_THRESHOLD
   * @param dryRun - If true, only report what would be compressed without applying changes
   * @param options - Optional progress/cancellation options (Phase 9B)
   * @returns Compression result with statistics
   * @throws OperationCancelledError If operation is cancelled via signal (Phase 9B)
   */
  async compressGraph(
    threshold: number = DEFAULT_DUPLICATE_THRESHOLD,
    dryRun: boolean = false,
    options?: LongRunningOperationOptions
  ): Promise<GraphCompressionResult> {
    // Check for early cancellation
    checkCancellation(options?.signal, 'compressGraph');

    // Setup progress reporter (we'll use phases: 50% finding duplicates, 50% merging)
    const reportProgress = createProgressReporter(options?.onProgress);
    reportProgress?.(createProgress(0, 100, 'compressGraph'));

    // Phase 1: Find duplicates (0-50% progress)
    const duplicateGroups = await this.findDuplicates(threshold, {
      signal: options?.signal,
      onProgress: (p) => {
        // Map findDuplicates progress (0-100%) to compressGraph progress (0-50%)
        const compressProgress = Math.round(p.percentage * 0.5);
        reportProgress?.(createProgress(compressProgress, 100, 'finding duplicates'));
      },
    });

    // Check for cancellation after finding duplicates
    checkCancellation(options?.signal, 'compressGraph');
    reportProgress?.(createProgress(50, 100, 'compressGraph'));

    // OPTIMIZATION: Load graph once for all operations. Keep the pre-merge
    // cache graph for the final all-or-nothing governance preflight. It is
    // the live cache, not a frozen snapshot: it stays valid because the
    // full save below replaces the cache object instead of editing it.
    const beforeGraph = this.storage.cachedGraph ?? await this.storage.loadGraph();
    const graph = await this.storage.getGraphForMutation();
    const initialSize = JSON.stringify(graph).length;
    const result: GraphCompressionResult = {
      duplicatesFound: duplicateGroups.reduce((sum, group) => sum + group.length, 0),
      entitiesMerged: 0,
      observationsCompressed: 0,
      relationsConsolidated: 0,
      spaceFreed: 0,
      mergedEntities: [],
    };

    if (dryRun) {
      // Just report what would happen
      for (const group of duplicateGroups) {
        result.mergedEntities.push({
          kept: group[0],
          merged: group.slice(1),
        });
        result.entitiesMerged += group.length - 1;
      }
      reportProgress?.(createProgress(100, 100, 'compressGraph'));
      return result;
    }

    // Phase 2: Merge duplicates (50-100% progress)
    const totalGroups = duplicateGroups.length;
    let mergedGroups = 0;

    // OPTIMIZATION: Build entity lookup map for O(1) access during merges
    const entityMap = new Map<string, Entity>();
    for (const entity of graph.entities) {
      entityMap.set(entity.name, entity);
    }

    // Merge all duplicates using the same graph instance
    for (const group of duplicateGroups) {
      // Check for cancellation between merges
      checkCancellation(options?.signal, 'compressGraph');

      try {
        // Count observations before merge using O(1) lookup
        let totalObservationsBefore = 0;
        for (const name of group) {
          const entity = entityMap.get(name);
          if (entity) {
            totalObservationsBefore += entity.observations.length;
          }
        }

        // OPTIMIZATION: Pass graph and skip individual saves
        const mergedEntity = await this.mergeEntities(group, undefined, {
          graph,
          skipSave: true,
        });

        const observationsAfter = mergedEntity.observations.length;
        result.observationsCompressed += totalObservationsBefore - observationsAfter;

        result.mergedEntities.push({
          kept: group[0],
          merged: group.slice(1),
        });
        result.entitiesMerged += group.length - 1;
      } catch (error) {
        // Skip groups that fail to merge
        logger.error(`Failed to merge group ${JSON.stringify(group)}:`, error);
      }

      mergedGroups++;
      // Map merge progress (0-100%) to compressGraph progress (50-100%)
      const mergeProgress = totalGroups > 0 ? Math.round(50 + (mergedGroups / totalGroups) * 50) : 100;
      reportProgress?.(createProgress(mergeProgress, 100, 'merging entities'));
    }

    // Check for cancellation before final save
    checkCancellation(options?.signal, 'compressGraph');

    // OPTIMIZATION: Save once after all merges complete
    const auditEvents = preflightGovernedGraphMutation(
      this.governanceHooks,
      beforeGraph,
      graph,
    );
    await this.storage.saveGraph(graph);
    fireGovernanceAudits(this.governanceHooks, auditEvents, 'CompressionManager');

    const finalSize = JSON.stringify(graph).length;
    result.spaceFreed = initialSize - finalSize;
    result.relationsConsolidated = result.entitiesMerged;

    // Report completion
    reportProgress?.(createProgress(100, 100, 'compressGraph'));

    return result;
  }
}
