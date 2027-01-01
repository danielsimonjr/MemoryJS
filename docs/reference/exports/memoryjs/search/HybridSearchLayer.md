[MemoryJS Reference](../../index.md) / [search](index.md) / HybridSearchLayer

# HybridSearchLayer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L86)

**Usage**

```ts
type HybridSearchLayer
```

Matched-layer union including the graph-connectivity channel.

## Import

```ts
import type { HybridSearchLayer } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** The canonical `HybridSearchResult['matchedLayers']` union (src/types) now includes `'graph'`. Use `HybridSearchResult['matchedLayers'][number]` instead. Kept as an alias for back-compat (exported from the search barrel).

### TypeScript signatures

```ts
type HybridSearchLayer = HybridSearchResult['matchedLayers'][number];
```

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridOptions`](GraphHybridOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L86)

<!-- END GENERATED -->
