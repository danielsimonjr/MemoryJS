/**
 * Executes a StructuredQuery against the search manager, merging results by entity name.
 * @module search/LLMSearchExecutor
 */

import type { Entity, ReadonlyKnowledgeGraph } from '../types/index.js';
import type { EvidencePath, EvidencePathOptions } from '../types/search.js';
import type { SearchManager } from './SearchManager.js';
import type { StructuredQuery } from './LLMQueryPlanner.js';
import { EvidencePathBuilder, type EvidenceAnchor } from './EvidencePathBuilder.js';

/** A source of the graph snapshot that evidence paths are traced over. */
export interface ExecutorGraphSource {
  loadGraph(): Promise<ReadonlyKnowledgeGraph>;
}

/** Options of the executor. */
export interface LLMSearchExecutorOptions {
  defaultLimit?: number;
  graphSource?: ExecutorGraphSource;
}

/** Per-call options; with `explain`, each result carries its evidence paths. */
export interface LLMExecuteOptions {
  explain?: boolean;
  explainOptions?: EvidencePathOptions;
  graph?: ReadonlyKnowledgeGraph;
}

/** An entity result with the evidence paths that lead to it. */
export interface ExplainedEntityResult {
  entity: Entity;
  evidencePaths: EvidencePath[];
  evidenceTruncated: boolean;
}

/** Runs a StructuredQuery: date range, ranked keyword search with a basic-search fallback, then post-filters. */
export class LLMSearchExecutor {
  private readonly defaultLimit: number;
  private readonly graphSource?: ExecutorGraphSource;

  constructor(
    private readonly searchManager: SearchManager,
    options: LLMSearchExecutorOptions = {},
  ) {
    this.defaultLimit = options.defaultLimit ?? 20;
    this.graphSource = options.graphSource;
  }

  /** Returns the matching entities, or with `explain: true` the entities annotated with evidence paths. */
  async execute(query: StructuredQuery): Promise<Entity[]>;
  async execute(query: StructuredQuery, options: LLMExecuteOptions & { explain: true }): Promise<ExplainedEntityResult[]>;
  async execute(query: StructuredQuery, options?: LLMExecuteOptions): Promise<Entity[]>;
  async execute(
    query: StructuredQuery,
    options: LLMExecuteOptions = {},
  ): Promise<Entity[] | ExplainedEntityResult[]> {
    const limit = query.limit ?? this.defaultLimit;
    const collected = new Map<string, Entity>();
    const anchors = new Map<string, EvidenceAnchor>();
    const collect = (entity: Entity, match: Omit<EvidenceAnchor, 'name'>): void => {
      collected.set(entity.name, entity);
      anchors.set(entity.name, { name: entity.name, ...match });
    };

    if (query.timeRange) {
      const { start, end } = query.timeRange;
      const dated = await this.searchManager.searchByDateRange(start.toISOString(), end.toISOString(), undefined, query.tags);
      for (const entity of dated.entities) collect(entity, { viaLayer: 'symbolic' });
    }

    if (query.keywords.length > 0) {
      const text = query.keywords.join(' ');
      const min = query.importance?.min;
      const max = query.importance?.max;
      try {
        const ranked = await this.searchManager.searchNodesRanked(text, query.tags, min, max, limit * 2);
        for (const { entity, score } of ranked) collect(entity, { viaLayer: 'lexical', score });
      } catch {
        const basic = await this.searchManager.searchNodes(text, query.tags, min, max);
        for (const entity of basic.entities) collect(entity, { viaLayer: 'lexical' });
      }
    }

    let results = [...collected.values()];
    if (query.entityTypes && query.entityTypes.length > 0) {
      const allowed = new Set(query.entityTypes.map(type => type.toLowerCase()));
      results = results.filter(entity => allowed.has(entity.entityType.toLowerCase()));
    }
    if (query.importance) {
      const { min, max } = query.importance;
      results = results.filter(entity => (entity.importance ?? 0) >= min && (entity.importance ?? 0) <= max);
    }
    const limited = results.slice(0, limit);
    if (options.explain !== true) return limited;

    const graph = options.graph ?? (this.graphSource ? await this.graphSource.loadGraph() : undefined);
    const builder = graph && new EvidencePathBuilder(graph, options.explainOptions);
    const anchorList = [...anchors.values()];
    return limited.map(entity => {
      const { paths, truncated } = builder ? builder.buildForResult(entity.name, anchorList) : { paths: [], truncated: false };
      return { entity, evidencePaths: paths, evidenceTruncated: truncated };
    });
  }
}
