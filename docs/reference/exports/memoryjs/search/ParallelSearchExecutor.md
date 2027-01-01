[MemoryJS Reference](../../index.md) / [search](index.md) / ParallelSearchExecutor

# ParallelSearchExecutor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/ParallelSearchExecutor.ts:81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L81)

**Usage**

```ts
new ParallelSearchExecutor(semanticSearch, rankedSearch)
```

Executes search layers concurrently; a failing layer never fails the others.

## Import

```ts
import { ParallelSearchExecutor } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ParallelSearchExecutor
new ParallelSearchExecutor(semanticSearch: SemanticSearch | null, rankedSearch: RankedSearch): ParallelSearchExecutor
```

## Public Members

<a id="member-static-formattimingsummary"></a>
- `static formatTimingSummary(timings: LayerTiming[]): string` — Formats the timings; an empty list or a zero maximum prints NaN as the speedup.
<a id="member-static-calculatespeedup"></a>
- `static calculateSpeedup(timings: LayerTiming[]): { sequentialTime: number; parallelTime: number; speedup: number; }` — Returns the summed and the longest duration and their ratio; an empty list gives -Infinity as the longest.
<a id="member-execute"></a>
- `execute(graph: ReadonlyKnowledgeGraph, query: string, options?: ParallelSearchOptions): Promise<ParallelSearchResult>` — Executes all three layers at once and returns their results in the fixed order semantic, lexical, symbolic.
<a id="member-executelayer"></a>
- `executeLayer(layer: LayerName, graph: ReadonlyKnowledgeGraph, query: string, options?: ParallelSearchOptions): Promise<LayerOutcome>` — Executes one layer; unlike `execute`, it takes no abort signal into account.
<a id="member-executeselectedlayers"></a>
- `executeSelectedLayers(layers: LayerName[], graph: ReadonlyKnowledgeGraph, query: string, options?: ParallelSearchOptions): Promise<{ results: Map<LayerName, Map<string, number>>; timings: LayerTiming[]; totalTimeMs: number; }>` — Executes the given layers at once and returns their results and timings in the order requested.

## See Also

[`LayerTiming`](LayerTiming.md) · [`ParallelSearchOptions`](ParallelSearchOptions.md) · [`ParallelSearchResult`](ParallelSearchResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ParallelSearchExecutor.ts#L81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ParallelSearchExecutor.ts#L81)

<!-- END GENERATED -->
