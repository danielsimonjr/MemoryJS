[MemoryJS Reference](../../index.md) / [search](index.md) / QueryCostEstimator

# QueryCostEstimator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryCostEstimator.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L87)

**Usage**

```ts
new QueryCostEstimator(options?, adaptiveDepthConfig?, tokenEstimationConfig?)
```

Estimates search query costs and recommends optimal methods.

## Import

```ts
import { QueryCostEstimator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryCostEstimator
new QueryCostEstimator(options?: QueryCostEstimatorOptions, adaptiveDepthConfig?: AdaptiveDepthConfig, tokenEstimationConfig?: TokenEstimationOptions): QueryCostEstimator
```

## Public Members

<a id="member-recordexecution"></a>
- `recordExecution(method: SearchMethod, entityCount: number, actualMs: number): void` — Record the actual execution time of a search so future estimates can adapt to the live workload. Updates the per-method per-entity EWMA.
<a id="member-getadaptivestats"></a>
- `getAdaptiveStats(): { baseTimes: Partial<Record<SearchMethod, number>>; sampleCounts: Partial<Record<SearchMethod, number>>; }` — Snapshot of the adaptive estimator state. Useful for diagnostics and tests that want to assert the EWMA has converged.
<a id="member-resetadaptive"></a>
- `resetAdaptive(): void` — Reset learned state. Useful in tests and after large workload shifts where prior samples are no longer representative.
<a id="member-estimatemethod"></a>
- `estimateMethod(method: SearchMethod, query: string, entityCount: number): QueryCostEstimate` — Estimate the cost of a specific search method.
<a id="member-estimateallmethods"></a>
- `estimateAllMethods(query: string, entityCount: number): QueryCostEstimate[]` — Get estimates for all available search methods.
<a id="member-recommendmethod"></a>
- `recommendMethod(query: string, entityCount: number, preferredMethods?: SearchMethod[]): { method: SearchMethod; reason: string; estimate: QueryCostEstimate; }` — Recommend the best search method for a query.
<a id="member-calculateadaptivedepth"></a>
- `calculateAdaptiveDepth(query: string, analysis?: QueryAnalysis): number` — Calculate adaptive depth: k_dyn = k_base × (1 + δ × C_q).
<a id="member-estimatetokens"></a>
- `estimateTokens(query: string, entityCount: number, expectedResults?: number): number` — Estimate tokens for query and expected results.
<a id="member-recommendlayers"></a>
- `recommendLayers(query: string, options?: LayerRecommendationOptions): SearchLayer[]` — Recommend search layers based on query characteristics.
<a id="member-estimateextended"></a>
- `estimateExtended(method: SearchMethod, query: string, entityCount: number, analysis?: QueryAnalysis): ExtendedQueryCostEstimate` — Get extended cost estimate with layer recommendations and adaptive depth.
<a id="member-getlayersbycost"></a>
- `getLayersByCost(query: string, entityCount: number, semanticAvailable?: boolean): Array<{ layer: SearchLayer; estimatedMs: number; }>` — Get layers sorted by estimated cost (fastest first).

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`ExtendedQueryCostEstimate`](ExtendedQueryCostEstimate.md) · [`LayerRecommendationOptions`](LayerRecommendationOptions.md) · [`SearchLayer`](SearchLayer.md) · [`TokenEstimationOptions`](TokenEstimationOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryCostEstimator.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryCostEstimator.ts#L87)

<!-- END GENERATED -->
