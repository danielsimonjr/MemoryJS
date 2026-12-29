/**
 * Basic Search
 *
 * Simple text-based search with tag, importance, and date filters with result caching.
 *
 * @module search/BasicSearch
 */

import { borrowGraphView, deepCopyPlain } from '../utils/graphCopy.js';
import type { Entity, KnowledgeGraph } from '../types/index.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import type { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { SEARCH_LIMITS, searchCaches } from '../utils/index.js';
import { getCacheOwnerId } from '../utils/searchCache.js';
import { SearchFilterChain, type SearchFilters } from './SearchFilterChain.js';
import { collectInducedRelations, inducedSubgraph } from './inducedSubgraph.js';

/** Performs basic text search with optional filters and caching. */
export class BasicSearch {
  constructor(
    private storage: GraphStorage,
    private enableCache: boolean = true,
    private cachePressure?: CachePressureCoordinator,
  ) {
    this.cachePressure?.register({
      name: 'search-results-basic',
      currentEntries: () => searchCaches.basic.currentEntries(),
      evictTo: (target) => searchCaches.basic.evictTo(target),
    });
  }

  /**
   * Access the loaded entity list without triggering a full-graph deep-copy
   * and freeze on real storage backends, while falling back to `loadGraph()`
   * for minimal storage doubles that do not expose `ensureLoaded`/`cachedGraph`.
   */
  private async readEntities(): Promise<{ entities: readonly Entity[]; fromLiveCache: boolean }> {
    if (typeof this.storage.ensureLoaded === 'function') {
      await this.storage.ensureLoaded();
      const cached = this.storage.cachedGraph;
      if (cached) {
        return { entities: cached.entities, fromLiveCache: true };
      }
    }
    const graph = await this.storage.loadGraph();
    return { entities: graph.entities, fromLiveCache: false };
  }

  /**
   * Case-insensitive substring match against entity name, type, and observations.
   * Uses the storage lowercase cache without per-entity closure allocations.
   */
  private entityMatchesQuery(entity: Entity, queryLower: string): boolean {
    const lowercased = this.storage.getLowercased(entity.name);
    if (lowercased) {
      if (
        lowercased.name.includes(queryLower) ||
        lowercased.entityType.includes(queryLower)
      ) {
        return true;
      }
      const obs = lowercased.observations;
      for (let i = 0; i < obs.length; i++) {
        if (obs[i].includes(queryLower)) return true;
      }
      return false;
    }

    if (
      entity.name.toLowerCase().includes(queryLower) ||
      entity.entityType.toLowerCase().includes(queryLower)
    ) {
      return true;
    }
    const obs = entity.observations;
    for (let i = 0; i < obs.length; i++) {
      if (obs[i].toLowerCase().includes(queryLower)) return true;
    }
    return false;
  }

  /** Search nodes by text query with optional filters and pagination. */
  async searchNodes(
    query: string,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    offset: number = 0,
    limit: number = SEARCH_LIMITS.DEFAULT,
    projectId?: string,
    entityType?: string
  ): Promise<KnowledgeGraph> {
    const cacheKey = { storageId: getCacheOwnerId(this.storage), query, tags, minImportance, maxImportance, offset, limit, projectId, entityType };
    // Check cache first
    if (this.enableCache) {
      const cached = searchCaches.basic.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    const { entities, fromLiveCache } = await this.readEntities();
    const queryLower = query.toLowerCase();
    const pagination = SearchFilterChain.validatePagination(offset, limit);
    const filters: SearchFilters = { tags, minImportance, maxImportance, projectId, entityType };

    const paginatedEntities = SearchFilterChain.filterAndPaginateMatching(
      entities,
      filters,
      pagination,
      queryLower.length > 0 ? (e) => this.entityMatchesQuery(e, queryLower) : undefined,
    );

    const filteredRelations = paginatedEntities.length > 0
      ? collectInducedRelations(this.storage, new Set(paginatedEntities.map(e => e.name)))
      : [];

    // Cache the result
    if (this.enableCache) {
      const result: KnowledgeGraph = { entities: paginatedEntities, relations: filteredRelations };
      searchCaches.basic.set(cacheKey, result, this.storage);
      this.cachePressure?.evictIfOverBudget();
      // Hand the caller an independent copy so live storage entities are never exposed.
      return paginatedEntities.length === 0
        ? { entities: [], relations: [] }
        : deepCopyPlain(result);
    }

    const outputEntities = fromLiveCache
      ? paginatedEntities.map(e => borrowGraphView(e))
      : paginatedEntities;
    return { entities: outputEntities, relations: filteredRelations };
  }

  /** Open specific nodes by name. */
  async openNodes(names: string[]): Promise<KnowledgeGraph> {
    if (names.length === 0) {
      return { entities: [], relations: [] };
    }

    if (
      typeof this.storage.ensureLoaded === 'function' &&
      typeof this.storage.getEntityByName === 'function'
    ) {
      await this.storage.ensureLoaded();
      const seen = new Set<string>();
      const entities: Entity[] = [];
      for (let i = 0; i < names.length; i++) {
        const name = names[i];
        if (seen.has(name)) continue;
        seen.add(name);
        const entity = this.storage.getEntityByName(name);
        if (entity) {
          entities.push(borrowGraphView(entity));
        }
      }
      if (entities.length === 0) {
        return { entities: [], relations: [] };
      }
      const matchedNames = entities.length === seen.size
        ? seen
        : new Set(entities.map(e => e.name));
      return {
        entities,
        relations: collectInducedRelations(this.storage, matchedNames),
      };
    }

    const graph = await this.storage.loadGraph();
    const requestedNames = new Set(names);
    const filteredEntities = graph.entities.filter(e => requestedNames.has(e.name));
    return inducedSubgraph(this.storage, filteredEntities);
  }

  /** Search by date range with optional filters and pagination. */
  async searchByDateRange(
    startDate?: string,
    endDate?: string,
    entityType?: string,
    tags?: string[],
    offset: number = 0,
    limit: number = SEARCH_LIMITS.DEFAULT
  ): Promise<KnowledgeGraph> {
    const cacheKey = { storageId: getCacheOwnerId(this.storage), method: 'dateRange', startDate, endDate, entityType, tags, offset, limit };
    // Check cache first
    if (this.enableCache) {
      const cached = searchCaches.basic.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    const { entities, fromLiveCache } = await this.readEntities();
    const hasDateFilter = Boolean(startDate || endDate);
    const startMs = startDate ? Date.parse(startDate) : undefined;
    const endMs = endDate ? Date.parse(endDate) : undefined;
    const invalidDateBound =
      (startMs !== undefined && Number.isNaN(startMs)) ||
      (endMs !== undefined && Number.isNaN(endMs));

    const matchesDateRange = (dateToCheck: string | undefined): boolean => {
      if (!hasDateFilter || !dateToCheck) return true;
      if (invalidDateBound) return false;
      const ms = Date.parse(dateToCheck);
      if (Number.isNaN(ms)) return false;
      if (startMs !== undefined && ms < startMs) return false;
      if (endMs !== undefined && ms > endMs) return false;
      return true;
    };

    const filters: SearchFilters = { tags, entityType };
    const pagination = SearchFilterChain.validatePagination(offset, limit);
    const paginatedEntities = SearchFilterChain.filterAndPaginateMatching(
      entities,
      filters,
      pagination,
      hasDateFilter ? (e) => matchesDateRange(e.createdAt || e.lastModified) : undefined,
    );

    const filteredRelations = paginatedEntities.length > 0
      ? collectInducedRelations(
          this.storage,
          new Set(paginatedEntities.map(e => e.name)),
          hasDateFilter ? (r) => matchesDateRange(r.createdAt || r.lastModified) : undefined,
        )
      : [];

    // Cache the result
    if (this.enableCache) {
      const result: KnowledgeGraph = { entities: paginatedEntities, relations: filteredRelations };
      searchCaches.basic.set(cacheKey, result, this.storage);
      this.cachePressure?.evictIfOverBudget();
      // Hand the caller an independent copy so live storage entities are never exposed.
      return paginatedEntities.length === 0
        ? { entities: [], relations: [] }
        : deepCopyPlain(result);
    }

    const outputEntities = fromLiveCache
      ? paginatedEntities.map(e => borrowGraphView(e))
      : paginatedEntities;
    return { entities: outputEntities, relations: filteredRelations };
  }
}
