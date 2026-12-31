[MemoryJS Reference](../../index.md) / [search](index.md) / LayerRecommendationOptions

# LayerRecommendationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryCostEstimator.ts:32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryCostEstimator.ts#L32)

**Usage**

```ts
interface LayerRecommendationOptions
```

Layer recommendation options.

## Import

```ts
import type { LayerRecommendationOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LayerRecommendationOptions
```

## Public Members

<a id="member-analysis"></a>
- `analysis?: QueryAnalysis` — Query analysis from QueryAnalyzer
<a id="member-semanticavailable"></a>
- `semanticAvailable?: boolean` — Whether semantic search is available
<a id="member-maxlayers"></a>
- `maxLayers?: number` — Maximum layers to recommend (default: 3)

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`ExtendedQueryCostEstimate`](ExtendedQueryCostEstimate.md) · [`QueryCostEstimator`](QueryCostEstimator.md) · [`SearchLayer`](SearchLayer.md) · [`TokenEstimationOptions`](TokenEstimationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryCostEstimator.ts#L32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryCostEstimator.ts#L32)

<!-- END GENERATED -->
