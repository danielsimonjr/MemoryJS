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
    if (entities.length === 0 || node.terms.length === 0) {
      return [];
    }

    const results: ProximityMatch[] = [];
    for (let i = 0; i < entities.length; i++) {
      const match = this.matchEntity(entities[i], node);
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
    const terms = node.terms;
    const maxDistance = node.distance;

    const nameMatch = this.findProximity(entity.name, terms);
    if (nameMatch && nameMatch.distance <= maxDistance) {
      locations.push({ field: 'name', ...nameMatch });
      if (nameMatch.distance < minDistance) minDistance = nameMatch.distance;
    }

    const observations = entity.observations;
    if (observations) {
      for (let i = 0; i < observations.length; i++) {
        const obsMatch = this.findProximity(observations[i], terms);
        if (obsMatch && obsMatch.distance <= maxDistance) {
          locations.push({ field: 'observation', ...obsMatch });
          if (obsMatch.distance < minDistance) minDistance = obsMatch.distance;
        }
      }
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
    const termCount = terms.length;
    if (termCount === 0) return null;

    const lower = text.toLowerCase();

    // Fast pre-check for multi-term queries: stop at the first absent term
    // (preserving exact term evaluation order) before splitting into words.
    // Single-term queries retain empty position lists at distance 0.
    if (termCount > 1) {
      for (let i = 0; i < termCount; i++) {
        if (!lower.includes(terms[i])) return null;
      }
    }

    const words = lower.split(/\s+/);
    const positions = new Map<string, number[]>();
    const lists: number[][] = [];
    for (let t = 0; t < termCount; t++) {
      const term = terms[t];
      if (positions.has(term)) continue;
      const hits: number[] = [];
      for (let i = 0; i < words.length; i++) {
        if (words[i].includes(term)) hits.push(i);
      }
      // Single-term searches retain even empty position lists at distance zero.
      if (hits.length === 0 && termCount > 1) return null;
      positions.set(term, hits);
      lists.push(hits);
    }

    let distance: number;
    if (lists.length === 1) {
      distance = 0;
    } else if (lists.length === 2) {
      distance = this.findMinSpanPair(lists[0], lists[1]);
    } else {
      distance = this.findMinSpan(lists);
    }
    return { positions, distance };
  }

  /** Two-pointer minimum distance for the common 2-term case (zero allocations). */
  private findMinSpanPair(a: number[], b: number[]): number {
    let i = 0;
    let j = 0;
    let best = Infinity;
    while (i < a.length && j < b.length && best > 0) {
      const diff = a[i] - b[j];
      const absDiff = diff < 0 ? -diff : diff;
      if (absDiff < best) best = absDiff;
      if (diff < 0) i++;
      else j++;
    }
    return best;
  }

  /** Each list is nonempty and ordered by word index. */
  private findMinSpan(lists: number[][]): number {
    const cursors = new Array<number>(lists.length).fill(0);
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
        if (position > right) {
          right = position;
        }
      }
      const span = right - left;
      if (span < best) best = span;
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
    const lower = text.toLowerCase();
    const first = term1.toLowerCase();
    if (!lower.includes(first)) return null;
    const second = term2.toLowerCase();
    if (!lower.includes(second)) return null;

    const words = lower.split(/\s+/);
    let lastFirst = -Infinity;
    let lastSecond = -Infinity;
    let minDist = Infinity;
    // For each right endpoint only the latest opposite hit can improve the score.
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w.includes(first)) {
        lastFirst = i;
        const d = i - lastSecond;
        if (d < minDist) minDist = d;
      }
      if (w.includes(second)) {
        lastSecond = i;
        const d = i - lastFirst;
        if (d < minDist) minDist = d;
      }
    }

    if (minDist === Infinity || minDist > maxDistance) return null;
    return 1 / (1 + minDist);
  }
}
