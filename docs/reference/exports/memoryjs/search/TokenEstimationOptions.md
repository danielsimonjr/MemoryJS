[MemoryJS Reference](../../index.md) / [search](index.md) / TokenEstimationOptions

# TokenEstimationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryCostEstimator.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L42)

**Usage**

```ts
interface TokenEstimationOptions
```

Token estimation options.

## Import

```ts
import type { TokenEstimationOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TokenEstimationOptions
```

## Public Members

<a id="member-charspertoken"></a>
- `charsPerToken?: number` — Average characters per token (default: 4)
<a id="member-includeentitycount"></a>
- `includeEntityCount?: boolean` — Include entity count in estimate (default: true)

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`ExtendedQueryCostEstimate`](ExtendedQueryCostEstimate.md) · [`LayerRecommendationOptions`](LayerRecommendationOptions.md) · [`QueryCostEstimator`](QueryCostEstimator.md) · [`SearchLayer`](SearchLayer.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryCostEstimator.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L42)

<!-- END GENERATED -->
