/**
 * Renders a query plan as an ASCII tree.
 * @module search/QueryPlanFormatter
 */

import type { QueryPlan } from '../types/index.js';

const truncate = (text: string, max: number): string => (text.length <= max ? text : `${text.slice(0, max - 1)}…`);

/** Renders a QueryPlan as a multi-line ASCII tree without a trailing newline. */
export function formatQueryPlanAscii(plan: QueryPlan): string {
  const query = plan.originalQuery.replace(/\s+/g, ' ').trim();
  const row = (label: string, value: string | number): string => `├─ ${label.padEnd(22)}${value}`;
  const lines = [
    `QueryPlan: ${truncate(query, 80)}`,
    row('Strategy:', plan.executionStrategy),
    row('Merge:', plan.mergeStrategy),
    row('Estimated complexity:', plan.estimatedComplexity.toFixed(2)),
  ];

  const subQueries = plan.subQueries;
  if (subQueries.length === 0) return [...lines, '└─ SubQueries: (none)'].join('\n');

  lines.push(`└─ SubQueries (${subQueries.length}):`);
  subQueries.forEach((sq, i) => {
    const last = i === subQueries.length - 1;
    const lead = last ? '      ' : '   │  ';
    lines.push(`${last ? '   └─' : '   ├─'} [${sq.id}] ${sq.targetLayer.padEnd(8)} | priority ${sq.priority}`);
    lines.push(`${lead}query: ${truncate(sq.query, 70)}`);
    if (sq.dependsOn && sq.dependsOn.length > 0) lines.push(`${lead}depends-on: ${sq.dependsOn.join(', ')}`);
    const filterKeys = sq.filters ? Object.keys(sq.filters) : [];
    if (filterKeys.length > 0) lines.push(`${lead}filters: ${filterKeys.join(', ')}`);
  });
  return lines.join('\n');
}

/** The result of `SearchManager.explainPlan`: a printable tree and the plan it renders. */
export interface ExplainPlanResult {
  ascii: string;
  json: QueryPlan;
}

export type { SubQuery } from '../types/index.js';
