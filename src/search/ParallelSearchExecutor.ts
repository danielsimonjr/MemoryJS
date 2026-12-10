/**
 * Runs the semantic, lexical and symbolic search layers concurrently with per-layer timing and failure isolation.
 * @module search/ParallelSearchExecutor
 */

import type { Entity, ReadonlyKnowledgeGraph, SymbolicFilters } from '../types/index.js';
import type { SemanticSearch } from './SemanticSearch.js';
import type { RankedSearch } from './RankedSearch.js';
import { SymbolicSearch } from './SymbolicSearch.js';
import { addNormalizedLexicalScores, addSimilarityScores, addSymbolicScores } from './hybridLayers.js';
import { SEMANTIC_SEARCH_LIMITS } from '../utils/constants.js';
import { createTimeout } from '../utils/timing.js';

/** Timing and outcome of one search layer. */
export interface LayerTiming {
  layer: 'semantic' | 'lexical' | 'symbolic';
  startTime: number;
  endTime: number;
  durationMs: number;
  success: boolean;
  error?: string;
  resultCount: number;
}

/** The results of all layers with their timings. */
export interface ParallelSearchResult {
  semanticResults: Map<string, number>;
  lexicalResults: Map<string, number>;
  symbolicResults: Map<string, number>;
  timings: LayerTiming[];
  totalTimeMs: number;
  allSucceeded: boolean;
  failedLayers: string[];
}

/** Options of a parallel search; `signal` stops the wait on a layer, not the layer's own work. */
export interface ParallelSearchOptions {
  semantic?: { minSimilarity?: number; topK?: number };
  lexical?: { useStopwords?: boolean; useStemming?: boolean };
  symbolic?: SymbolicFilters;
  limit?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
}

type LayerName = LayerTiming['layer'];
interface LayerOutcome {
  results: Map<string, number>;
  timing: LayerTiming;
}

interface ResolvedOptions {
  semantic: NonNullable<ParallelSearchOptions['semantic']>;
  symbolic?: SymbolicFilters;
  limit: number;
  timeoutMs: number;
}

const DEFAULT_TIMEOUT_MS = 30000;

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

// The `error` key is always present, so a successful timed layer reports `error: undefined`.
function timingOf(
  layer: LayerName,
  startTime: number,
  endTime: number,
  resultCount: number,
  success = true,
  error?: string,
): LayerTiming {
  return { layer, startTime, endTime, durationMs: endTime - startTime, success, error, resultCount };
}

function emptyOutcome(layer: LayerName, success: boolean, error?: string): LayerOutcome {
  const now = Date.now();
  return { results: new Map(), timing: timingOf(layer, now, now, 0, success, error) };
}

/** Executes search layers concurrently; a failing layer never fails the others. */
export class ParallelSearchExecutor {
  private readonly symbolicSearch = new SymbolicSearch();

  constructor(
    private readonly semanticSearch: SemanticSearch | null,
    private readonly rankedSearch: RankedSearch,
  ) {}

  /** Executes all three layers at once and returns their results in the fixed order semantic, lexical, symbolic. */
  async execute(
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: ParallelSearchOptions = {},
  ): Promise<ParallelSearchResult> {
    // Destructuring defaults, unlike `??` in `executeLayer`, keep an explicit null.
    const { semantic = {}, symbolic, limit = SEMANTIC_SEARCH_LIMITS.DEFAULT_LIMIT, timeoutMs = DEFAULT_TIMEOUT_MS, signal } = options;
    const startTime = Date.now();
    const run = (layer: LayerName): Promise<LayerOutcome> =>
      this.withCancel(signal, layer, () => this.runLayer(layer, graph, query, { semantic, symbolic, limit, timeoutMs }));
    const [semanticOutcome, lexicalOutcome, symbolicOutcome] = await Promise.all([
      run('semantic'),
      run('lexical'),
      run('symbolic'),
    ]);

    const timings = [semanticOutcome.timing, lexicalOutcome.timing, symbolicOutcome.timing];
    const failedLayers = timings.filter(timing => !timing.success).map(timing => timing.layer);
    return {
      semanticResults: semanticOutcome.results,
      lexicalResults: lexicalOutcome.results,
      symbolicResults: symbolicOutcome.results,
      timings,
      totalTimeMs: Date.now() - startTime,
      allSucceeded: failedLayers.length === 0,
      failedLayers,
    };
  }

  /** Executes one layer; unlike `execute`, it takes no abort signal into account. */
  async executeLayer(
    layer: LayerName,
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: ParallelSearchOptions = {},
  ): Promise<LayerOutcome> {
    const limit = options.limit ?? SEMANTIC_SEARCH_LIMITS.DEFAULT_LIMIT;
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    return this.runLayer(layer, graph, query, { semantic: options.semantic ?? {}, symbolic: options.symbolic, limit, timeoutMs });
  }

  /** Executes the given layers at once and returns their results and timings in the order requested. */
  async executeSelectedLayers(
    layers: LayerName[],
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: ParallelSearchOptions = {},
  ): Promise<{ results: Map<LayerName, Map<string, number>>; timings: LayerTiming[]; totalTimeMs: number }> {
    const startTime = Date.now();
    const outcomes = await Promise.all(layers.map(layer => this.executeLayer(layer, graph, query, options)));
    return {
      results: new Map(layers.map((layer, i) => [layer, outcomes[i].results])),
      timings: outcomes.map(outcome => outcome.timing),
      totalTimeMs: Date.now() - startTime,
    };
  }

  /** Formats the timings; an empty list or a zero maximum prints NaN as the speedup. */
  static formatTimingSummary(timings: LayerTiming[]): string {
    const total = timings.reduce((sum, t) => sum + t.durationMs, 0);
    const max = Math.max(0, ...timings.map(t => t.durationMs));
    return [
      'Search Layer Timings:',
      ...timings.map(
        t => `  ${t.layer}: ${t.durationMs}ms (${t.resultCount} results) [${t.success ? 'OK' : `FAILED: ${t.error}`}]`,
      ),
      `  Total (sequential): ${total}ms`,
      `  Max (parallel bottleneck): ${max}ms`,
      `  Speedup: ${(total / max).toFixed(2)}x`,
    ].join('\n');
  }

  /** Returns the summed and the longest duration and their ratio; an empty list gives -Infinity as the longest. */
  static calculateSpeedup(timings: LayerTiming[]): { sequentialTime: number; parallelTime: number; speedup: number } {
    const sequentialTime = timings.reduce((sum, t) => sum + t.durationMs, 0);
    const parallelTime = Math.max(...timings.map(t => t.durationMs));
    return { sequentialTime, parallelTime, speedup: sequentialTime / parallelTime };
  }

  private runLayer(
    layer: LayerName,
    graph: ReadonlyKnowledgeGraph,
    query: string,
    { semantic, symbolic, limit, timeoutMs }: ResolvedOptions,
  ): LayerOutcome | Promise<LayerOutcome> {
    switch (layer) {
      case 'semantic':
        return this.executeSemanticLayer(graph, query, semantic, limit * 2, timeoutMs);
      case 'lexical':
        return this.executeLexicalLayer(query, limit * 2, timeoutMs);
      case 'symbolic':
        return this.executeSymbolicLayer(graph.entities, symbolic);
    }
  }

  private async executeSemanticLayer(
    graph: ReadonlyKnowledgeGraph,
    query: string,
    options: { minSimilarity?: number; topK?: number },
    limit: number,
    timeoutMs: number,
  ): Promise<LayerOutcome> {
    if (!this.semanticSearch) {
      const outcome = emptyOutcome('semantic', true);
      delete outcome.timing.error;
      return outcome;
    }
    return this.timeLayer('semantic', timeoutMs, 'Semantic search timeout', async scratch => {
      addSimilarityScores(
        scratch,
        await this.semanticSearch!.search(graph, query, options.topK ?? limit, options.minSimilarity ?? 0),
      );
    });
  }

  private async executeLexicalLayer(query: string, limit: number, timeoutMs: number): Promise<LayerOutcome> {
    return this.timeLayer('lexical', timeoutMs, 'Lexical search timeout', async scratch => {
      addNormalizedLexicalScores(
        scratch,
        await this.rankedSearch.searchNodesRanked(query, undefined, undefined, undefined, limit),
      );
    });
  }

  private executeSymbolicLayer(entities: readonly Entity[], filters: SymbolicFilters | undefined): LayerOutcome {
    const startTime = Date.now();
    const results = new Map<string, number>();
    let success = true;
    let error: string | undefined;
    try {
      if (filters && Object.keys(filters).length > 0) {
        addSymbolicScores(results, this.symbolicSearch.search(entities, filters));
      }
    } catch (err) {
      success = false;
      error = errorMessage(err);
    }
    return { results, timing: timingOf('symbolic', startTime, Date.now(), results.size, success, error) };
  }

  // The work fills a scratch map: a timed-out race does not cancel the work, so a late result must not reach the caller.
  private async timeLayer(
    layer: 'semantic' | 'lexical',
    timeoutMs: number,
    timeoutMessage: string,
    work: (scratch: Map<string, number>) => Promise<void>,
  ): Promise<LayerOutcome> {
    const results = new Map<string, number>();
    const scratch = new Map<string, number>();
    const startTime = Date.now();
    let success = true;
    let error: string | undefined;
    const timeout = createTimeout<never>(timeoutMs, timeoutMessage);
    try {
      await Promise.race([work(scratch), timeout.promise]);
      for (const [name, score] of scratch) results.set(name, score);
    } catch (err) {
      success = false;
      error = errorMessage(err);
    } finally {
      timeout.clear();
    }
    return { results, timing: timingOf(layer, startTime, Date.now(), results.size, success, error) };
  }

  // With a signal, an abort resolves the layer at once while its work continues and its late result is dropped.
  private async withCancel(
    signal: AbortSignal | undefined,
    layer: LayerName,
    work: () => LayerOutcome | Promise<LayerOutcome>,
  ): Promise<LayerOutcome> {
    if (signal?.aborted) return emptyOutcome(layer, true, 'aborted');
    if (!signal) return work();
    return new Promise<LayerOutcome>(resolve => {
      let settled = false;
      const settle = (outcome: () => LayerOutcome): void => {
        if (settled) return;
        settled = true;
        resolve(outcome());
      };
      const onAbort = (): void => settle(() => emptyOutcome(layer, true, 'aborted'));
      signal.addEventListener('abort', onAbort, { once: true });
      Promise.resolve(work()).then(
        outcome => {
          if (!settled) signal.removeEventListener('abort', onAbort);
          settle(() => outcome);
        },
        (err: unknown) => {
          if (!settled) signal.removeEventListener('abort', onAbort);
          settle(() => emptyOutcome(layer, false, errorMessage(err)));
        },
      );
    });
  }
}
