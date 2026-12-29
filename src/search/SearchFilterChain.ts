/**
 * Search Filter Chain
 *
 * Centralizes filter logic for all search implementations to eliminate
 * duplicate filtering code across BasicSearch, BooleanSearch, FuzzySearch,
 * and RankedSearch.
 *
 * @module search/SearchFilterChain
 */

import type { Entity, EntityStatus } from '../types/index.js';
import { DEFAULT_ENTITY_STATUS } from '../core/EntityStateMachine.js';
import {
  normalizeTags,
  hasMatchingTag,
  filterByImportance as filterEntitiesByImportance,
  validatePagination,
  applyPagination,
  type ValidatedPagination,
} from '../utils/index.js';

/**
 * Parse a date bound string to epoch milliseconds once per search.
 * Returns undefined for an empty or unparseable bound so that the bound does not filter.
 */
function parseableBoundMs(bound: string | undefined): number | undefined {
  if (!bound) return undefined;
  const ms = Date.parse(bound);
  return Number.isNaN(ms) ? undefined : ms;
}

/** Shared empty result for {@link SearchFilterChain.publishedAncestorsOfDraftHeads}. Read-only. */
const NO_VISIBLE_SUPERSEDED: ReadonlySet<string> = new Set<string>();

/** Shared default allowed-status list to avoid allocating `[DEFAULT_ENTITY_STATUS]` per search. */
const DEFAULT_ALLOWED_STATUSES: ReadonlyArray<EntityStatus> = [DEFAULT_ENTITY_STATUS];

/**
 * Per-search filter state that does not depend on the entity being tested.
 * Built once per `applyFilters` / `filterAndPaginateMatching` call so the
 * per-entity loop performs zero date-bound parsing and zero object allocations.
 */
interface ResolvedFilters {
  filters: SearchFilters;
  normalizedSearchTags: string[] | undefined;
  /** Set lookup used when filtering against more than 3 tags. */
  normalizedSearchTagSet: Set<string> | undefined;
  /** Raw truthiness of the created bounds, as the entity-level date check uses it. */
  hasCreatedBound: boolean;
  /** Raw truthiness of the modified bounds. */
  hasModifiedBound: boolean;
  createdAfterMs: number | undefined;
  createdBeforeMs: number | undefined;
  modifiedAfterMs: number | undefined;
  modifiedBeforeMs: number | undefined;
  /** Single allowed lifecycle status fast path (e.g., default `['published']`). */
  singleAllowedStatus: EntityStatus | undefined;
  allowedStatuses: ReadonlyArray<EntityStatus>;
}

/**
 * Search filter configuration options.
 * All filters are optional - entities pass if filter is not specified.
 */
export interface SearchFilters {
  /** Tags to filter by (any match) */
  tags?: string[];
  /** Minimum importance (0-10, inclusive) */
  minImportance?: number;
  /** Maximum importance (0-10, inclusive) */
  maxImportance?: number;
  /** Entity type to filter by (exact match) */
  entityType?: string;
  /** Created after date (ISO 8601, inclusive) */
  createdAfter?: string;
  /** Created before date (ISO 8601, inclusive) */
  createdBefore?: string;
  /** Modified after date (ISO 8601, inclusive) */
  modifiedAfter?: string;
  /** Modified before date (ISO 8601, inclusive) */
  modifiedBefore?: string;
  /** Project scope (exact match). Undefined = match all projects. */
  projectId?: string;
  /** Include superseded entity versions (isLatest=false). Default false. */
  includeSuperseded?: boolean;
  /**
   * Allowed entity lifecycle statuses. When omitted, defaults to
   * `['published']` — drafts and archived entities are excluded from
   * search results unless the caller opts in. Pass
   * `['draft', 'published', 'archived']` to include everything.
   */
  lifecycleStatus?: ReadonlyArray<EntityStatus>;
}

/** Optional versioning context for {@link SearchFilterChain.applyFilters}. */
export interface SearchFilterVersionContext {
  visibleSupersededNames?: ReadonlySet<string>;
}

/**
 * Centralized filter chain for all search implementations.
 * Ensures consistent filtering behavior across search types.
 *
 * @example
 * ```typescript
 * const filters: SearchFilters = { tags: ['important'], minImportance: 5 };
 * const filtered = SearchFilterChain.applyFilters(entities, filters);
 * const pagination = SearchFilterChain.validatePagination(0, 50);
 * const result = SearchFilterChain.paginate(filtered, pagination);
 * ```
 */
export class SearchFilterChain {
  /**
   * Names of the nearest published ancestor of a head whose effective
   * status is `draft`. Undefined `lifecycleStatus` counts as published.
   * An archived or draft ancestor is skipped. The walk follows
   * `parentEntityName`. A head that is not a draft adds nothing.
   */
  static publishedAncestorsOfDraftHeads(entities: readonly Entity[]): ReadonlySet<string> {
    // Fast path: a walk starts only at a live draft head that has a parent.
    // Most graphs have none, so skip building the name map entirely.
    let hasWalkStart = false;
    for (const head of entities) {
      if (
        head.isLatest !== false &&
        (head.lifecycleStatus ?? DEFAULT_ENTITY_STATUS) === 'draft' &&
        head.parentEntityName !== undefined
      ) {
        hasWalkStart = true;
        break;
      }
    }
    if (!hasWalkStart) return NO_VISIBLE_SUPERSEDED;

    const byName = new Map<string, Entity>();
    for (const entity of entities) {
      byName.set(entity.name, entity);
    }

    const visible = new Set<string>();

    for (const head of entities) {
      if (head.isLatest === false) continue;
      const headEffective = head.lifecycleStatus ?? DEFAULT_ENTITY_STATUS;
      if (headEffective !== 'draft') continue;

      const seen = new Set<string>();
      let parentName = head.parentEntityName;
      while (parentName !== undefined && !seen.has(parentName)) {
        seen.add(parentName);
        const parent = byName.get(parentName);
        if (parent === undefined) break;
        const parentEffective = parent.lifecycleStatus ?? DEFAULT_ENTITY_STATUS;
        if (parentEffective === 'published') {
          visible.add(parent.name);
          break;
        }
        parentName = parent.parentEntityName;
      }
    }

    return visible;
  }

  /**
   * Applies all filters to an array of entities.
   * Entities must pass ALL specified filters to be included.
   *
   * @param entities - Entities to filter
   * @param filters - Filter criteria to apply
   * @param versionContext - Optional superseded-name visibility set
   * @returns Filtered entities array
   */
  static applyFilters(
    entities: readonly Entity[],
    filters: SearchFilters,
    versionContext?: SearchFilterVersionContext,
  ): Entity[] {
    const resolved = this.resolveFilters(
      filters,
      filters.tags?.length ? normalizeTags(filters.tags) : undefined,
    );
    let visibleSupersededNames = versionContext?.visibleSupersededNames;
    const includeSuperseded = filters.includeSuperseded;
    const out: Entity[] = [];
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      if (!this.entityPassesNonVersionFilters(entity, resolved)) continue;
      if (!includeSuperseded && entity.isLatest === false) {
        if (visibleSupersededNames === undefined) {
          visibleSupersededNames = this.publishedAncestorsOfDraftHeads(entities);
        }
        if (!visibleSupersededNames.has(entity.name)) continue;
      }
      out.push(entity);
    }
    return out;
  }

  /**
   * Create a reusable per-entity predicate with pre-resolved filter state and
   * lazy draft-head ancestor resolution. Ideal when scoring a selective subset
   * of candidate entities (e.g., from an inverted posting list) without
   * pre-filtering the entire corpus.
   *
   * @param filters - Metadata filter criteria to pre-resolve
   * @param corpusEntities - Full corpus used lazily if a superseded entity is tested
   * @param versionContext - Optional precomputed superseded-name visibility set
   * @returns Predicate returning true if an entity passes all filters
   */
  static createMatcher(
    filters: SearchFilters,
    corpusEntities?: readonly Entity[],
    versionContext?: SearchFilterVersionContext,
  ): (entity: Entity) => boolean {
    const resolved = this.resolveFilters(
      filters,
      filters.tags?.length ? normalizeTags(filters.tags) : undefined,
    );
    let visibleSupersededNames = versionContext?.visibleSupersededNames;
    const includeSuperseded = filters.includeSuperseded;

    return (entity: Entity): boolean => {
      if (!this.entityPassesNonVersionFilters(entity, resolved)) {
        return false;
      }
      if (!includeSuperseded && entity.isLatest === false) {
        if (visibleSupersededNames === undefined) {
          visibleSupersededNames = corpusEntities
            ? this.publishedAncestorsOfDraftHeads(corpusEntities)
            : NO_VISIBLE_SUPERSEDED;
        }
        if (!visibleSupersededNames.has(entity.name)) {
          return false;
        }
      }
      return true;
    };
  }

  /**
   * Filter and paginate entities in a single pass with an optional extra
   * predicate and early termination once the requested page window is filled.
   *
   * Evaluates cheap metadata filters before `extraPredicate`, and computes
   * draft-head published ancestors lazily only when a matching superseded
   * entity is encountered.
   *
   * @param entities - Full corpus of entities to scan in order
   * @param filters - Metadata filter criteria to apply
   * @param pagination - Validated pagination window
   * @param extraPredicate - Optional search-specific predicate (e.g., text or date match)
   * @param versionContext - Optional precomputed superseded-name visibility set
   * @returns Paginated matching entities in corpus order
   */
  static filterAndPaginateMatching(
    entities: readonly Entity[],
    filters: SearchFilters,
    pagination: ValidatedPagination,
    extraPredicate?: (entity: Entity) => boolean,
    versionContext?: SearchFilterVersionContext,
  ): Entity[] {
    const start = Math.trunc(pagination.offset);
    const end = Math.trunc(pagination.offset + pagination.limit);
    if (!(end > start) || entities.length === 0) {
      return [];
    }

    const resolved = this.resolveFilters(
      filters,
      filters.tags?.length ? normalizeTags(filters.tags) : undefined,
    );
    let visibleSupersededNames = versionContext?.visibleSupersededNames;
    const includeSuperseded = filters.includeSuperseded;
    const page: Entity[] = [];
    let matched = 0;

    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      if (!this.entityPassesNonVersionFilters(entity, resolved)) continue;
      if (extraPredicate && !extraPredicate(entity)) continue;
      if (!includeSuperseded && entity.isLatest === false) {
        if (visibleSupersededNames === undefined) {
          visibleSupersededNames = this.publishedAncestorsOfDraftHeads(entities);
        }
        if (!visibleSupersededNames.has(entity.name)) continue;
      }
      if (matched >= start) {
        page.push(entity);
      }
      matched++;
      if (matched >= end) {
        break;
      }
    }

    return page;
  }

  /**
   * Computes the entity-independent parts of a filter set once: normalized
   * tags, parsed date bounds in epoch ms, and the allowed lifecycle statuses.
   */
  private static resolveFilters(
    filters: SearchFilters,
    normalizedSearchTags: string[] | undefined,
  ): ResolvedFilters {
    const allowedStatuses = filters.lifecycleStatus ?? DEFAULT_ALLOWED_STATUSES;
    return {
      filters,
      normalizedSearchTags,
      normalizedSearchTagSet:
        normalizedSearchTags && normalizedSearchTags.length > 3
          ? new Set(normalizedSearchTags)
          : undefined,
      hasCreatedBound: !!(filters.createdAfter || filters.createdBefore),
      hasModifiedBound: !!(filters.modifiedAfter || filters.modifiedBefore),
      createdAfterMs: parseableBoundMs(filters.createdAfter),
      createdBeforeMs: parseableBoundMs(filters.createdBefore),
      modifiedAfterMs: parseableBoundMs(filters.modifiedAfter),
      modifiedBeforeMs: parseableBoundMs(filters.modifiedBefore),
      singleAllowedStatus: allowedStatuses.length === 1 ? allowedStatuses[0] : undefined,
      allowedStatuses,
    };
  }

  /**
   * Checks if an entity passes all active filters.
   * Short-circuits on first failing filter for performance.
   *
   * @param entity - Entity to check
   * @param filters - Filter criteria
   * @param normalizedSearchTags - Pre-normalized search tags (for efficiency)
   * @param visibleSupersededNames - Optional set of superseded entity names still visible
   * @returns true if entity passes all filters
   */
  static entityPassesFilters(
    entity: Entity,
    filters: SearchFilters,
    normalizedSearchTags?: string[],
    visibleSupersededNames?: ReadonlySet<string>,
  ): boolean {
    return this.entityPassesResolved(
      entity,
      this.resolveFilters(filters, normalizedSearchTags),
      visibleSupersededNames,
    );
  }

  /**
   * Per-entity predicate for all filters except superseded-version visibility.
   * Performs zero per-entity heap allocations on the hot path.
   */
  private static entityPassesNonVersionFilters(
    entity: Entity,
    resolved: ResolvedFilters,
  ): boolean {
    const { filters, normalizedSearchTags } = resolved;

    // Lifecycle-status filter (cheap scalar check; defaults to 'published').
    const effective = entity.lifecycleStatus ?? DEFAULT_ENTITY_STATUS;
    if (resolved.singleAllowedStatus !== undefined) {
      if (effective !== resolved.singleAllowedStatus) {
        return false;
      }
    } else if (!resolved.allowedStatuses.includes(effective)) {
      return false;
    }

    // Entity type filter (exact match).
    if (filters.entityType && entity.entityType !== filters.entityType) {
      return false;
    }

    // Project scope filter.
    if (filters.projectId !== undefined && entity.projectId !== filters.projectId) {
      return false;
    }

    // Importance range filter.
    if (filters.minImportance !== undefined) {
      if (entity.importance === undefined || entity.importance < filters.minImportance) {
        return false;
      }
    }
    if (filters.maxImportance !== undefined) {
      if (entity.importance === undefined || entity.importance > filters.maxImportance) {
        return false;
      }
    }

    // Tag filter - check if entity has any matching tag without allocating an array.
    if (normalizedSearchTags && normalizedSearchTags.length > 0) {
      const entityTags = entity.tags;
      if (!entityTags || entityTags.length === 0) {
        return false;
      }
      let hasMatch = false;
      const tagSet = resolved.normalizedSearchTagSet;
      if (tagSet) {
        for (let i = 0; i < entityTags.length; i++) {
          if (tagSet.has(entityTags[i].toLowerCase())) {
            hasMatch = true;
            break;
          }
        }
      } else {
        outer: for (let i = 0; i < entityTags.length; i++) {
          const lower = entityTags[i].toLowerCase();
          for (let j = 0; j < normalizedSearchTags.length; j++) {
            if (lower === normalizedSearchTags[j]) {
              hasMatch = true;
              break outer;
            }
          }
        }
      }
      if (!hasMatch) {
        return false;
      }
    }

    // A date bound that is set but unparseable is ignored. An entity with no
    // date, or with an unparseable date, fails when any bound is set.
    if (resolved.hasCreatedBound) {
      if (!entity.createdAt) {
        return false;
      }
      const createdMs = Date.parse(entity.createdAt);
      if (Number.isNaN(createdMs)) {
        return false;
      }
      if (resolved.createdAfterMs !== undefined && createdMs < resolved.createdAfterMs) {
        return false;
      }
      if (resolved.createdBeforeMs !== undefined && createdMs > resolved.createdBeforeMs) {
        return false;
      }
    }

    if (resolved.hasModifiedBound) {
      if (!entity.lastModified) {
        return false;
      }
      const modifiedMs = Date.parse(entity.lastModified);
      if (Number.isNaN(modifiedMs)) {
        return false;
      }
      if (resolved.modifiedAfterMs !== undefined && modifiedMs < resolved.modifiedAfterMs) {
        return false;
      }
      if (resolved.modifiedBeforeMs !== undefined && modifiedMs > resolved.modifiedBeforeMs) {
        return false;
      }
    }

    return true;
  }

  /**
   * Per-entity predicate over pre-resolved filter state. Same checks as the
   * public {@link SearchFilterChain.entityPassesFilters}.
   */
  private static entityPassesResolved(
    entity: Entity,
    resolved: ResolvedFilters,
    visibleSupersededNames?: ReadonlySet<string>,
  ): boolean {
    if (!this.entityPassesNonVersionFilters(entity, resolved)) {
      return false;
    }

    // Versioning filter: exclude superseded entities by default
    if (!resolved.filters.includeSuperseded && entity.isLatest === false) {
      if (!visibleSupersededNames?.has(entity.name)) {
        return false;
      }
    }

    return true;
  }

  /**
   * Checks if any filters are actually specified.
   * Used for early return optimization.
   *
   * @param filters - Filter criteria to check
   * @returns true if at least one filter is active
   */
  static hasActiveFilters(filters: SearchFilters): boolean {
    return !!(
      (filters.tags && filters.tags.length > 0) ||
      filters.minImportance !== undefined ||
      filters.maxImportance !== undefined ||
      filters.entityType ||
      filters.createdAfter ||
      filters.createdBefore ||
      filters.modifiedAfter ||
      filters.modifiedBefore ||
      filters.projectId !== undefined ||
      // The lifecycle-status filter is always implicitly active (defaults
      // to ['published']); only count an explicit caller-supplied value.
      filters.lifecycleStatus !== undefined
    );
  }

  /**
   * Validates and returns pagination parameters.
   * Delegates to paginationUtils.validatePagination.
   *
   * @param offset - Starting position
   * @param limit - Maximum results
   * @returns Validated pagination object
   */
  static validatePagination(offset: number = 0, limit?: number): ValidatedPagination {
    return validatePagination(offset, limit);
  }

  /**
   * Applies pagination to a filtered result set.
   *
   * @param entities - Entities to paginate
   * @param pagination - Validated pagination parameters
   * @returns Paginated slice of entities
   */
  static paginate(entities: Entity[], pagination: ValidatedPagination): Entity[] {
    return applyPagination(entities, pagination);
  }

  /**
   * Convenience method to apply both filters and pagination in one call.
   *
   * @param entities - Entities to process
   * @param filters - Filter criteria
   * @param offset - Pagination offset
   * @param limit - Pagination limit
   * @returns Filtered and paginated entities
   */
  static filterAndPaginate(
    entities: Entity[],
    filters: SearchFilters,
    offset: number = 0,
    limit?: number
  ): Entity[] {
    const pagination = this.validatePagination(offset, limit);
    return this.filterAndPaginateMatching(entities, filters, pagination);
  }

  /**
   * Applies tag filter only. Useful when other filters are handled separately.
   *
   * @param entities - Entities to filter
   * @param tags - Tags to filter by
   * @returns Filtered entities
   */
  static filterByTags(entities: Entity[], tags?: string[]): Entity[] {
    if (!tags || tags.length === 0) {
      return entities;
    }

    const normalizedTags = normalizeTags(tags);
    return entities.filter(entity => {
      if (!entity.tags || entity.tags.length === 0) {
        return false;
      }
      return hasMatchingTag(entity.tags, normalizedTags);
    });
  }

  /**
   * Applies importance filter only. Useful when other filters are handled separately.
   *
   * @param entities - Entities to filter
   * @param minImportance - Minimum importance
   * @param maxImportance - Maximum importance
   * @returns Filtered entities
   */
  static filterByImportance(
    entities: Entity[],
    minImportance?: number,
    maxImportance?: number
  ): Entity[] {
    return filterEntitiesByImportance(entities, minImportance, maxImportance);
  }
}

// Re-export types for convenience
export type { ValidatedPagination };
