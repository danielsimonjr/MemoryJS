/**
 * Symbolic Search Layer - metadata-based filtering using structured predicates.
 * @module search/SymbolicSearch
 */

import type { Entity, SymbolicFilters } from '../types/index.js';

/**
 * Result from symbolic search with match score.
 */
export interface SymbolicResult {
  entity: Entity;
  score: number;
  matchedFilters: string[];
}

/** Filters entities using structured metadata predicates (tags, types, dates, importance, hierarchy). */
export class SymbolicSearch {
  /** Filter entities using AND-combined metadata predicates. */
  search(entities: readonly Entity[], filters: SymbolicFilters): SymbolicResult[] {
    const hasTagFilter = Boolean(filters.tags && filters.tags.length > 0);
    const hasTypeFilter = Boolean(filters.entityTypes && filters.entityTypes.length > 0);
    const hasDateFilter = Boolean(filters.dateRange);
    const hasImportanceFilter = Boolean(filters.importance);
    const hasParentFilter = filters.parentId !== undefined;
    const hasObsFilter = filters.hasObservations !== undefined;

    const totalFilters =
      (hasTagFilter ? 1 : 0) +
      (hasTypeFilter ? 1 : 0) +
      (hasDateFilter ? 1 : 0) +
      (hasImportanceFilter ? 1 : 0) +
      (hasParentFilter ? 1 : 0) +
      (hasObsFilter ? 1 : 0);

    // Fast path: no filters specified — every entity matches with base score 0.5.
    if (totalFilters === 0) {
      const results = new Array<SymbolicResult>(entities.length);
      for (let i = 0; i < entities.length; i++) {
        results[i] = { entity: entities[i], score: 0.5, matchedFilters: [] };
      }
      return results;
    }

    // Hoist case-folding and date-bound parsing once outside the entity loop.
    const filterTags = hasTagFilter ? filters.tags! : undefined;
    const filterTagsLower = filterTags ? filterTags.map(t => t.toLowerCase()) : undefined;
    const typeSet = hasTypeFilter
      ? new Set(filters.entityTypes!.map(t => t.toLowerCase()))
      : undefined;
    const dateStartMs = filters.dateRange?.start ? Date.parse(filters.dateRange.start) : null;
    const dateEndMs = filters.dateRange?.end ? Date.parse(filters.dateRange.end) : null;
    const impMin = filters.importance?.min;
    const impMax = filters.importance?.max;
    const targetParent = filters.parentId;
    const wantObs = filters.hasObservations;

    const results: SymbolicResult[] = [];

    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];

      // Check cheap scalar predicates first to short-circuit before date parsing or tag scans.
      if (hasParentFilter && entity.parentId !== targetParent) continue;
      if (hasObsFilter && (entity.observations.length > 0) !== wantObs) continue;

      let importance = 5;
      if (hasImportanceFilter) {
        importance = entity.importance ?? 5;
        if ((impMin !== undefined && importance < impMin) || (impMax !== undefined && importance > impMax)) {
          continue;
        }
      }

      if (typeSet && !typeSet.has(entity.entityType.toLowerCase())) continue;

      if (hasDateFilter) {
        const entityDate = entity.createdAt || entity.lastModified;
        if (!entityDate) continue;
        const ms = Date.parse(entityDate);
        if ((dateStartMs !== null && !(ms >= dateStartMs)) || (dateEndMs !== null && !(ms <= dateEndMs))) {
          continue;
        }
      }

      let tagMatchLabel: string | undefined;
      if (filterTags && filterTagsLower) {
        const entityTags = entity.tags;
        if (!entityTags || entityTags.length === 0) continue;
        let matchingTags: string[] | undefined;
        for (let t = 0; t < filterTagsLower.length; t++) {
          const target = filterTagsLower[t];
          for (let j = 0; j < entityTags.length; j++) {
            if (entityTags[j].toLowerCase() === target) {
              if (!matchingTags) matchingTags = [];
              matchingTags.push(filterTags[t]);
              break;
            }
          }
        }
        if (!matchingTags) continue;
        tagMatchLabel = `tags:${matchingTags.join(',')}`;
      }

      // Preserve exact matchedFilters ordering: tags, type, dateRange, importance, parent, hasObservations.
      const matchedFilters: string[] = [];
      if (tagMatchLabel !== undefined) matchedFilters.push(tagMatchLabel);
      if (hasTypeFilter) matchedFilters.push(`type:${entity.entityType}`);
      if (hasDateFilter) matchedFilters.push('dateRange');
      if (hasImportanceFilter) matchedFilters.push(`importance:${importance}`);
      if (hasParentFilter) matchedFilters.push(`parent:${targetParent}`);
      if (hasObsFilter) matchedFilters.push('hasObservations');

      // Under strict AND semantics, every passing entity matched all `totalFilters` filters (score = 1.0).
      results.push({ entity, score: 1, matchedFilters });
    }

    return results;
  }

  /** Get entities matching a specific tag. */
  byTag(entities: readonly Entity[], tag: string): Entity[] {
    const tagLower = tag.toLowerCase();
    const out: Entity[] = [];
    for (let i = 0; i < entities.length; i++) {
      const tags = entities[i].tags;
      if (!tags) continue;
      for (let j = 0; j < tags.length; j++) {
        if (tags[j].toLowerCase() === tagLower) {
          out.push(entities[i]);
          break;
        }
      }
    }
    return out;
  }

  /** Get entities of a specific type. */
  byType(entities: readonly Entity[], entityType: string): Entity[] {
    const typeLower = entityType.toLowerCase();
    const out: Entity[] = [];
    for (let i = 0; i < entities.length; i++) {
      if (entities[i].entityType.toLowerCase() === typeLower) {
        out.push(entities[i]);
      }
    }
    return out;
  }

  /** Get entities within importance range. */
  byImportance(entities: readonly Entity[], min: number, max: number): Entity[] {
    const out: Entity[] = [];
    for (let i = 0; i < entities.length; i++) {
      const imp = entities[i].importance ?? 5;
      if (imp >= min && imp <= max) {
        out.push(entities[i]);
      }
    }
    return out;
  }
}
