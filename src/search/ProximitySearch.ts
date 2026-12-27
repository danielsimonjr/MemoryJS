/**
 * Proximity Search
 *
 * Finds entities where terms appear within a specified distance.
 * Phase 1 Sprint 8: Full-Text Search Operators.
 *
 * @module search/ProximitySearch
 */

import type { Entity } from '../types/types.js';
import type { ProximityNode } from '../types/search.js';

/**
 * Result of a proximity match.
 */
export interface ProximityMatch {
  /** The matched entity */
  entity: Entity;
  /** Score based on proximity (closer = higher) */
  score: number;
  /** Minimum distance found between terms */
  minDistance: number;
  /** Detailed match locations */
  matches: ProximityMatchLocation[];
}

/**
 * Location where proximity match was found.
 */
export interface ProximityMatchLocation {
  /** Field where match was found */
  field: string;
  /** Term positions in the text */
  positions: Map<string, number[]>;
  /** Distance between terms */
  distance: number;
}

/**
 * Proximity search implementation.
 *
 * @example
 * ```typescript
 * const search = new ProximitySearch();
 *
 * // Find entities where "machine" and "learning" appear within 3 words
 * const results = search.search(entities, {
 *   type: 'proximity',
 *   terms: ['machine', 'learning'],
 *   distance: 3
 * });
 * ```
 */
export class ProximitySearch {
  /**
   * Search for entities where terms appear within distance.
   */
  search(entities: Entity[], node: ProximityNode): ProximityMatch[] {
    const results: ProximityMatch[] = [];

    for (const entity of entities) {
      const match = this.matchEntity(entity, node);
      if (match) {
        results.push(match);
      }
    }

    // Sort by score (closer = higher)
    return results.sort((a, b) => b.score - a.score);
  }

  /**
   * Check if entity matches the proximity query.
   */
  private matchEntity(entity: Entity, node: ProximityNode): ProximityMatch | null {
    const locations: ProximityMatchLocation[] = [];
    let minDistance = Infinity;

    const checkField = (field: string, text: string): void => {
      const match = this.findProximity(text, node.terms);
      if (match && match.distance <= node.distance) {
        locations.push({ field, ...match });
        minDistance = Math.min(minDistance, match.distance);
      }
    };

    checkField('name', entity.name);
    for (const obs of entity.observations || []) {
      checkField('observation', obs);
    }

    if (locations.length === 0) return null;

    // Score: higher for closer matches
    const score = 1 / (1 + minDistance);

    return {
      entity,
      score,
      minDistance,
      matches: locations,
    };
  }

  /** Keep the positions used to score the field for the match details. */
  private findProximity(text: string, terms: string[]): Omit<ProximityMatchLocation, 'field'> | null {
    if (terms.length === 0) return null;
    const words = text.toLowerCase().split(/\s+/);
    const positions = new Map<string, number[]>();
    for (const term of terms) {
      if (positions.has(term)) continue;
      const hits: number[] = [];
      for (let i = 0; i < words.length; i++) {
        if (words[i].includes(term)) hits.push(i);
      }
      // Single-term searches retain even empty position lists at distance zero.
      if (hits.length === 0 && terms.length > 1) return null;
      positions.set(term, hits);
    }
    const distance = positions.size === 1 ? 0 : this.findMinSpan([...positions.values()]);
    return { positions, distance };
  }

  /** Each list is nonempty and ordered by word index. */
  private findMinSpan(lists: number[][]): number {
    const cursors = lists.map(() => 0);
    let best = Infinity;
    let right = 0;
    while (best > 0) {
      let first = 0;
      let left = Infinity;
      for (let i = 0; i < lists.length; i++) {
        const position = lists[i][cursors[i]];
        if (position < left) {
          left = position;
          first = i;
        }
        right = Math.max(right, position);
      }
      best = Math.min(best, right - left);
      // Advancing any other list can only leave the span unchanged or widen it.
      cursors[first]++;
      if (cursors[first] === lists[first].length) break;
    }
    return best;
  }

  /**
   * Calculate proximity score between two specific terms.
   */
  static calculateProximityScore(
    text: string,
    term1: string,
    term2: string,
    maxDistance: number
  ): number | null {
    const words = text.toLowerCase().split(/\s+/);
    const first = term1.toLowerCase();
    const second = term2.toLowerCase();
    let lastFirst = -Infinity;
    let lastSecond = -Infinity;
    let minDist = Infinity;
    // For each right endpoint only the latest opposite hit can improve the score.
    for (let i = 0; i < words.length; i++) {
      if (words[i].includes(first)) {
        lastFirst = i;
        minDist = Math.min(minDist, i - lastSecond);
      }
      if (words[i].includes(second)) {
        lastSecond = i;
        minDist = Math.min(minDist, i - lastFirst);
      }
    }

    if (minDist === Infinity || minDist > maxDistance) return null;
    return 1 / (1 + minDist);
  }
}
