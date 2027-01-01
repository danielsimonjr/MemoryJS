[MemoryJS Reference](../../index.md) / [search](index.md) / ExtendedQueryCostEstimate

# ExtendedQueryCostEstimate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryCostEstimator.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L20)

**Usage**

```ts
interface ExtendedQueryCostEstimate
```

Extended cost estimate with layer recommendations.

## Import

```ts
import type { ExtendedQueryCostEstimate } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExtendedQueryCostEstimate
```

## Public Members

<a id="member-recommendedlayers"></a>
- `recommendedLayers: SearchLayer[]` — Recommended layers in priority order
<a id="member-estimatedtokens"></a>
- `estimatedTokens: number` — Estimated tokens for this query
<a id="member-adaptivedepth"></a>
- `adaptiveDepth: number` — Adaptive depth (k_dyn) for search results
<a id="member-layercosts"></a>
- `layerCosts: Record<SearchLayer, number>` — Layer-specific cost estimates
<a id="member-method"></a>
- `method: SearchMethod` — The search method being estimated
<a id="member-estimatedtimems"></a>
- `estimatedTimeMs: number` — Estimated execution time in milliseconds
<a id="member-complexity"></a>
- `complexity: "high" | "low" | "medium"` — Query complexity level
<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities in the graph
<a id="member-recommendation"></a>
- `recommendation: string` — Human-readable recommendation
<a id="member-isrecommended"></a>
- `isRecommended: boolean` — Whether this method is recommended for the query

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`LayerRecommendationOptions`](LayerRecommendationOptions.md) · [`QueryCostEstimator`](QueryCostEstimator.md) · [`SearchLayer`](SearchLayer.md) · [`TokenEstimationOptions`](TokenEstimationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryCostEstimator.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L20)

<!-- END GENERATED -->
