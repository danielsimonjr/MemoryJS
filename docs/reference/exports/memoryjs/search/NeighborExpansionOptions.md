[MemoryJS Reference](../../index.md) / [search](index.md) / NeighborExpansionOptions

# NeighborExpansionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:107`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L107)

**Usage**

```ts
interface NeighborExpansionOptions
```

One-hop neighbor expansion options (only a single hop is supported).

## Import

```ts
import type { NeighborExpansionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface NeighborExpansionOptions
```

## Public Members

<a id="member-hops"></a>
- `hops: 1` — Number of hops to expand. Only 1 is supported.
<a id="member-topk"></a>
- `topK?: number` — Number of top-ranked results to expand from (default: 10).
<a id="member-damping"></a>
- `damping?: number` — Damping factor applied to the parent's combined score (default: 0.3).

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridOptions`](GraphHybridOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L107`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L107)

<!-- END GENERATED -->
