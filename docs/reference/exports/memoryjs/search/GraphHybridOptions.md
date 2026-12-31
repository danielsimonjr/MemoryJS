[MemoryJS Reference](../../index.md) / [search](index.md) / GraphHybridOptions

# GraphHybridOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:154`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/HybridSearchManager.ts#L154)

**Usage**

```ts
interface GraphHybridOptions
```

Additive graph-channel options for hybrid search. All default off.

## Import

```ts
import type { GraphHybridOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GraphHybridOptions
```

## Public Members

<a id="member-graphweight"></a>
- `graphWeight?: number` — Weight for the graph-connectivity channel (normalized PageRank via GraphRankPrior). Default 0 = channel disabled. Requires a GraphRankPrior to have been passed to the constructor.
<a id="member-expandneighbors"></a>
- `expandNeighbors?: NeighborExpansionOptions` — One-hop neighbor expansion: after scoring, neighbors of the top-K results are appended with a damped combined score and re-sorted. Requires a GraphRankPrior. Off unless provided.

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridSearchResult`](GraphHybridSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L154`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/HybridSearchManager.ts#L154)

<!-- END GENERATED -->
