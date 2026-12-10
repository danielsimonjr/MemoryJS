/**
 * Layered hybrid search that stops once the collected results are adequate.
 * @module search/EarlyTerminationManager
 */

import type { HybridSearchResult, QueryAnalysis, ReadonlyKnowledgeGraph } from '../types/index.js';
import type { HybridSearchManager } from './HybridSearchManager.js';
import { QueryCostEstimator, type SearchLayer } from './QueryCostEstimator.js';

/** The adequacy verdict for a set of results. */
export interface AdequacyCheck {
  adequate: boolean;
  score: number;
  reasons: string[];
  contributingLayers: SearchLayer[];
}

/** Options of early termination; an unset field takes its default. */
export interface EarlyTerminationOptions {
  adequacyThreshold?: number;
  minResults?: number;
  maxResults?: number;
  semanticAvailable?: boolean;
  analysis?: QueryAnalysis;
  minDiversity?: number;
  minRelevance?: number;
}

/** The outcome of a search with early termination. */
export interface EarlyTerminationResult {
  results: HybridSearchResult[];
  executedLayers: SearchLayer[];
  adequacy: AdequacyCheck;
  earlyTerminated: boolean;
  executionTimeMs: number;
}

const DEFAULT_OPTIONS: Required<Omit<EarlyTerminationOptions, 'analysis'>> = {
  adequacyThreshold: 0.7,
  minResults: 3,
  maxResults: 20,
  semanticAvailable: true,
  minDiversity: 0.3,
  minRelevance: 0.4,
};

const ALL_LAYERS: HybridSearchResult['matchedLayers'] = ['semantic', 'lexical', 'symbolic', 'graph'];

function diversityScore(results: HybridSearchResult[]): number {
  if (results.length === 0) return 0;
  const typeDiversity = Math.min(new Set(results.map(r => r.entity.entityType)).size / 3, 1);
  const activeLayers = ALL_LAYERS.filter(layer => results.some(r => r.matchedLayers.includes(layer))).length;
  return (typeDiversity + Math.min(activeLayers / 3, 1)) / 2;
}

/** Runs search layers cheapest first and stops as soon as the results are adequate. */
export class EarlyTerminationManager {
  private readonly costEstimator: QueryCostEstimator;

  constructor(
    private readonly hybridSearch: HybridSearchManager,
    costEstimator?: QueryCostEstimator,
  ) {
    this.costEstimator = costEstimator ?? new QueryCostEstimator();
  }

  /** Executes the layers in cost order, merging results by entity name, until the results are adequate. */
  async searchWithEarlyTermination(
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: EarlyTerminationOptions = {},
  ): Promise<EarlyTerminationResult> {
    const startTime = Date.now();
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const { maxResults } = opts;
    const orderedLayers = this.costEstimator.getLayersByCost(query, graph.entities.length, opts.semanticAvailable);

    const allResults: HybridSearchResult[] = [];
    const byName = new Map<string, HybridSearchResult>();
    const executedLayers: SearchLayer[] = [];
    let earlyTerminated = false;

    for (const { layer } of orderedLayers) {
      executedLayers.push(layer);
      let found: HybridSearchResult[];
      try {
        found = await this.hybridSearch.searchLayer(graph, query, layer, { limit: maxResults * 2 });
      } catch {
        found = [];
      }

      for (const result of found) {
        const existing = byName.get(result.entity.name);
        if (existing) {
          if (result.scores.combined > existing.scores.combined) Object.assign(existing, result);
          if (!existing.matchedLayers.includes(layer)) existing.matchedLayers.push(layer);
        } else {
          if (!result.matchedLayers.includes(layer)) result.matchedLayers = [...result.matchedLayers, layer];
          byName.set(result.entity.name, result);
          allResults.push(result);
        }
      }

      if (this.checkAdequacy(allResults, opts, executedLayers).adequate) {
        earlyTerminated = executedLayers.length < orderedLayers.length;
        break;
      }
    }

    const results = allResults.sort((a, b) => b.scores.combined - a.scores.combined).slice(0, maxResults);
    return {
      results,
      executedLayers,
      adequacy: this.checkAdequacy(results, opts, executedLayers),
      earlyTerminated,
      executionTimeMs: Date.now() - startTime,
    };
  }

  /** Scores quantity, diversity, relevance, layer coverage and info-type coverage against the thresholds. */
  checkAdequacy(
    results: HybridSearchResult[],
    options: EarlyTerminationOptions,
    executedLayers: SearchLayer[],
  ): AdequacyCheck {
    const { adequacyThreshold, minResults, minDiversity, minRelevance, analysis } = { ...DEFAULT_OPTIONS, ...options };
    const reasons: string[] = [];

    const quantity = Math.min(results.length / minResults, 1);
    reasons.push(
      quantity < 1 ? `Insufficient results: ${results.length}/${minResults}` : `Sufficient results: ${results.length}`,
    );

    const diversity = diversityScore(results);
    reasons.push(
      diversity < minDiversity
        ? `Low diversity: ${diversity.toFixed(2)}/${minDiversity}`
        : `Good diversity: ${diversity.toFixed(2)}`,
    );

    const relevance = results.length > 0 ? results.reduce((sum, r) => sum + r.scores.combined, 0) / results.length : 0;
    reasons.push(
      relevance < minRelevance
        ? `Low relevance: ${relevance.toFixed(2)}/${minRelevance}`
        : `Good relevance: ${relevance.toFixed(2)}`,
    );

    const contributingLayers = [
      ...new Set(results.flatMap(r => r.matchedLayers).filter((layer): layer is SearchLayer => layer !== 'graph')),
    ];
    const coverage = contributingLayers.length / executedLayers.length;
    const coverageText = `${contributingLayers.length}/${executedLayers.length}`;
    reasons.push(coverage < 0.5 ? `Low layer coverage: ${coverageText}` : `Good layer coverage: ${coverageText}`);

    let score =
      quantity * 0.35 +
      Math.min(diversity / minDiversity, 1) * 0.25 +
      Math.min(relevance / minRelevance, 1) * 0.25 +
      coverage * 0.15;

    if (analysis && analysis.requiredInfoTypes.length > 0) {
      const required = analysis.requiredInfoTypes;
      const types = new Set(results.map(r => r.entity.entityType.toLowerCase()));
      const matched = required.filter(type => types.has(type) || (type === 'entity' && types.size > 0)).length;
      score += (matched / required.length) * 0.1;
      reasons.push(`Info type coverage: ${matched}/${required.length}`);
    }

    score = Math.min(score, 1);
    return { adequate: score >= adequacyThreshold, score, reasons, contributingLayers };
  }

  /** Returns the adequacy score of results as if all three text layers had run. */
  calculateAdequacyScore(results: HybridSearchResult[], options: EarlyTerminationOptions = {}): number {
    return this.checkAdequacy(results, options, ['semantic', 'lexical', 'symbolic']).score;
  }

  getCostEstimator(): QueryCostEstimator {
    return this.costEstimator;
  }
}
