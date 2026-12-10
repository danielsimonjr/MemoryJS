/**
 * Reflection-based iterative retrieval that refines the query until the results are adequate.
 * @module search/ReflectionManager
 */

import type {
  ReadonlyKnowledgeGraph,
  QueryAnalysis,
  HybridSearchResult,
  HybridSearchOptions,
} from '../types/index.js';
import type { HybridSearchManager } from './HybridSearchManager.js';
import type { QueryAnalyzer } from './QueryAnalyzer.js';

/** Options of reflection-based retrieval; an unset field takes its default. */
export interface ReflectionOptions {
  maxIterations?: number;
  adequacyThreshold?: number;
  minResults?: number;
  searchOptions?: Partial<HybridSearchOptions>;
  limitIncreaseFactor?: number;
  initialLimit?: number;
  focusMissingTypes?: boolean;
}

/** One iteration of the refinement history. */
export interface RefinementHistoryEntry {
  iteration: number;
  query: string;
  limit: number;
  resultsFound: number;
  adequacyScore: number;
  refinementReason?: string;
  missingInfoTypes?: string[];
}

/** The outcome of reflection-based retrieval. */
export interface ReflectionResult {
  results: HybridSearchResult[];
  iterations: number;
  adequate: boolean;
  refinements: string[];
  adequacyScore: number;
  refinementHistory: RefinementHistoryEntry[];
  finalLimit: number;
}

const PERSON_TYPES = ['person', 'people', 'user', 'employee'];
const LOCATION_TYPES = ['location', 'place', 'city', 'country', 'address'];
const MISSING_TYPE_KEYWORDS = new Map([
  ['person', 'person people who'],
  ['location', 'location place where'],
  ['temporal', 'when date time'],
  ['quantity', 'count number how many'],
  ['reason', 'reason why because'],
]);

function findMissingInfoTypes(results: HybridSearchResult[], analysis: QueryAnalysis): string[] {
  const covered = new Set<string>();
  for (const { entity } of results) {
    const type = entity.entityType.toLowerCase();
    covered.add(type);
    covered.add('entity');
    if (PERSON_TYPES.includes(type)) covered.add('person');
    if (LOCATION_TYPES.includes(type)) covered.add('location');
    if (entity.createdAt || entity.lastModified) covered.add('temporal');
  }
  return analysis.requiredInfoTypes.filter(type => !covered.has(type));
}

function refineQuery(query: string, results: HybridSearchResult[], analysis: QueryAnalysis): string {
  const wantsPerson = analysis.requiredInfoTypes.includes('person');
  if (wantsPerson && !results.some(r => r.entity.entityType.toLowerCase() === 'person')) {
    return `${query} person people`;
  }
  if (analysis.temporalRange && results.length < 3) return `${query} recent history timeline`;
  const broader = query.replace(/\b(only|just|exactly|specific)\b/gi, '');
  return broader !== query ? broader.trim() : query;
}

function refineQueryFocused(
  query: string,
  results: HybridSearchResult[],
  analysis: QueryAnalysis,
  missing: string[],
): string {
  const additions = missing.flatMap(type => MISSING_TYPE_KEYWORDS.get(type) ?? []);
  return additions.length > 0
    ? `${query} ${additions.slice(0, 2).join(' ')}`
    : refineQuery(query, results, analysis);
}

function refinementReason(refined: string, missing: string[]): string {
  if (missing.length > 0) return `Added keywords for missing info types: ${missing.join(', ')}`;
  if (refined.includes('person people')) return 'Expanded query to find person-related entities';
  if (refined.includes('recent history timeline')) return 'Added temporal context to query';
  return 'Broadened query by removing constraints';
}

function adequacyOf(results: HybridSearchResult[], minResults: number): number {
  const types = new Set(results.map(r => r.entity.entityType));
  const average = results.length > 0 ? results.reduce((sum, r) => sum + r.scores.combined, 0) / results.length : 0;
  return (
    Math.min(results.length / minResults, 1) * 0.4 + Math.min(types.size / 3, 1) * 0.3 + average * 0.3
  );
}

/** Retrieves results iteratively, refining the query and raising the limit until the results are adequate. */
export class ReflectionManager {
  constructor(
    private readonly hybridSearch: HybridSearchManager,
    private readonly analyzer: QueryAnalyzer,
  ) {}

  /** Runs the search, adequacy check and refinement loop and returns the merged results with the history. */
  async retrieveWithReflection(
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: ReflectionOptions = {},
  ): Promise<ReflectionResult> {
    const {
      maxIterations = 3,
      adequacyThreshold = 0.7,
      minResults = 3,
      searchOptions = {},
      limitIncreaseFactor = 1.5,
      initialLimit = 10,
      focusMissingTypes = true,
    } = options;

    const allResults: HybridSearchResult[] = [];
    const seen = new Set<string>();
    const refinements: string[] = [];
    const refinementHistory: RefinementHistoryEntry[] = [];
    const analysis = this.analyzer.analyze(query);
    let currentQuery = query;
    let iteration = 0;
    let adequacyScore = 0;
    let limit = initialLimit;

    while (iteration < maxIterations) {
      iteration++;
      limit = Math.round(initialLimit * Math.pow(limitIncreaseFactor, iteration - 1));
      const results = await this.hybridSearch.searchWithEntities(graph, currentQuery, { ...searchOptions, limit });

      const resultsFound = results.filter(r => !seen.has(r.entity.name)).length;
      for (const result of results) {
        if (!seen.has(result.entity.name)) {
          seen.add(result.entity.name);
          allResults.push(result);
        }
      }

      // The analysis of the current query is unused, but the analyzer call stays observable.
      this.analyzer.analyze(currentQuery);
      adequacyScore = adequacyOf(allResults, minResults);
      const missing = findMissingInfoTypes(allResults, analysis);

      const entry: RefinementHistoryEntry = { iteration, query: currentQuery, limit, resultsFound, adequacyScore };
      refinementHistory.push(entry);
      if (adequacyScore >= adequacyThreshold) break;

      const refined =
        focusMissingTypes && missing.length > 0
          ? refineQueryFocused(currentQuery, allResults, analysis, missing)
          : refineQuery(currentQuery, allResults, analysis);
      if (refined === currentQuery) {
        entry.refinementReason = 'No further refinement possible';
        break;
      }

      entry.refinementReason = refinementReason(refined, missing);
      entry.missingInfoTypes = missing;
      refinements.push(refined);
      currentQuery = refined;
    }

    return {
      results: allResults.sort((a, b) => b.scores.combined - a.scores.combined),
      iterations: iteration,
      adequate: adequacyScore >= adequacyThreshold,
      refinements,
      adequacyScore,
      refinementHistory,
      finalLimit: limit,
    };
  }
}
