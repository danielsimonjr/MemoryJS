[MemoryJS Reference](../../index.md) / [search](index.md) / AdaptiveDepthConfig

# AdaptiveDepthConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryCostEstimator.ts:50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L50)

**Usage**

```ts
interface AdaptiveDepthConfig
```

Adaptive depth calculation parameters.

## Import

```ts
import type { AdaptiveDepthConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AdaptiveDepthConfig
```

## Public Members

<a id="member-kbase"></a>
- `kBase?: number` — Base number of results (k_base, default: 10)
<a id="member-delta"></a>
- `delta?: number` — Complexity scaling factor (δ, delta, default: 0.5)
<a id="member-maxdepth"></a>
- `maxDepth?: number` — Maximum depth cap (default: 100)

## See Also

[`ExtendedQueryCostEstimate`](ExtendedQueryCostEstimate.md) · [`LayerRecommendationOptions`](LayerRecommendationOptions.md) · [`QueryCostEstimator`](QueryCostEstimator.md) · [`SearchLayer`](SearchLayer.md) · [`TokenEstimationOptions`](TokenEstimationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryCostEstimator.ts#L50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L50)

<!-- END GENERATED -->
