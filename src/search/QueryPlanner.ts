/**
 * Query planner that turns a query analysis into an execution plan.
 * @module search/QueryPlanner
 */

import type { QueryAnalysis, QueryPlan, SubQuery } from '../types/index.js';

function selectLayer(analysis: QueryAnalysis): SubQuery['targetLayer'] {
  if (analysis.temporalRange || analysis.requiredInfoTypes.includes('temporal')) return 'symbolic';
  if (analysis.complexity === 'high' || analysis.questionType === 'comparative') return 'semantic';
  return 'hybrid';
}

function createSubQueries(query: string, analysis: QueryAnalysis): SubQuery[] {
  const targetLayer = selectLayer(analysis);
  if (analysis.subQueries && analysis.subQueries.length > 1) {
    return analysis.subQueries.map((text, k) => ({
      id: `sq_${k}`,
      query: text,
      targetLayer,
      priority: k === 0 ? 1 : 2,
      dependsOn: k > 0 ? [`sq_${k - 1}`] : undefined,
    }));
  }
  const range = analysis.temporalRange;
  return [{
    id: 'sq_0',
    query,
    targetLayer,
    priority: 1,
    filters: range ? { dateRange: { start: range.start || '', end: range.end || '' } } : undefined,
  }];
}

/** Generates execution plans from query analysis by selecting layers and strategies. */
export class QueryPlanner {
  /** Creates the plan: sub-queries, execution and merge strategy, and a complexity score capped at 10. */
  createPlan(query: string, analysis: QueryAnalysis): QueryPlan {
    const subQueries = createSubQueries(query, analysis);
    const sequential = subQueries.some(sq => sq.dependsOn && sq.dependsOn.length > 0);
    const complexity = subQueries.reduce(
      (sum, sq) => sum + (sq.dependsOn ? sq.dependsOn.length * 0.5 : 0) + (sq.filters ? 0.5 : 0),
      subQueries.length,
    );
    return {
      originalQuery: query,
      subQueries,
      executionStrategy: sequential ? 'sequential' : subQueries.length > 1 ? 'parallel' : 'iterative',
      mergeStrategy:
        analysis.questionType === 'aggregation' ? 'union'
          : analysis.questionType === 'comparative' ? 'intersection'
            : 'weighted',
      estimatedComplexity: Math.min(complexity, 10),
    };
  }
}
