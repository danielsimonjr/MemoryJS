[MemoryJS Reference](../../index.md) / [search](index.md) / HybridSearchManager

# HybridSearchManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L173)

**Usage**

```ts
new HybridSearchManager(semanticSearch, rankedSearch, graphPrior?, defaults?)
```

Combines semantic, lexical, symbolic, and (optionally) graph-connectivity search layers with configurable weights.

## Import

```ts
import { HybridSearchManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class HybridSearchManager
new HybridSearchManager(semanticSearch: SemanticSearch | null, rankedSearch: RankedSearch, graphPrior?: GraphRankPrior | null, defaults?: GraphHybridOptions): HybridSearchManager
```

## Public Members

<a id="member-search"></a>
- `search(graph: ReadonlyKnowledgeGraph, query: string, options?: Partial<HybridSearchOptions> & GraphHybridOptions & ExplainHybridOptions): Promise<ExplainedHybridSearchResult[]>` — Perform hybrid search combining all layers. When the graph channel or expandNeighbors is enabled, matchedLayers may include 'graph' and results additionally conform to GraphHybridSearchResult (`scores.graph` carries the normalized graph-connectivity score).
<a id="member-searchlayer"></a>
- `searchLayer(graph: ReadonlyKnowledgeGraph, query: string, layer: HybridExecutableLayer, options?: Partial<HybridSearchOptions>): Promise<HybridSearchResult[]>` — Execute exactly one text layer and shape its scores as hybrid results. Used by EarlyTerminationManager so each cost-ordered layer runs once, without repeatedly invoking the full hybrid orchestration.
<a id="member-searchwithentities"></a>
- `searchWithEntities(graph: ReadonlyKnowledgeGraph, query: string, options?: Partial<HybridSearchOptions> & GraphHybridOptions & ExplainHybridOptions): Promise<ExplainedHybridSearchResult[]>` — Search with full entity resolution. Alias for search() since we now always resolve entities.
<a id="member-getsymbolicsearch"></a>
- `getSymbolicSearch(): SymbolicSearch` — Get the symbolic search instance for direct access.

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridOptions`](GraphHybridOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L173)

<!-- END GENERATED -->
