[MemoryJS Reference](../../index.md) / [search](index.md) / EarlyTerminationManager

# EarlyTerminationManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EarlyTerminationManager.ts:57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EarlyTerminationManager.ts#L57)

**Usage**

```ts
new EarlyTerminationManager(hybridSearch, costEstimator)
```

Runs search layers cheapest first and stops as soon as the results are adequate.

## Import

```ts
import { EarlyTerminationManager } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class EarlyTerminationManager
new EarlyTerminationManager(hybridSearch: HybridSearchManager, costEstimator?: QueryCostEstimator): EarlyTerminationManager
```

## Public Members

<a id="member-searchwithearlytermination"></a>
- `searchWithEarlyTermination(graph: ReadonlyKnowledgeGraph, query: string, options?: EarlyTerminationOptions): Promise<EarlyTerminationResult>` — Executes the layers in cost order, merging results by entity name, until the results are adequate.
<a id="member-checkadequacy"></a>
- `checkAdequacy(results: HybridSearchResult[], options: EarlyTerminationOptions, executedLayers: SearchLayer[]): AdequacyCheck` — Scores quantity, diversity, relevance, layer coverage and info-type coverage against the thresholds.
<a id="member-calculateadequacyscore"></a>
- `calculateAdequacyScore(results: HybridSearchResult[], options?: EarlyTerminationOptions): number` — Returns the adequacy score of results as if all three text layers had run.
<a id="member-getcostestimator"></a>
- `getCostEstimator(): QueryCostEstimator` — *Unverified: no doc comment*

## See Also

[`AdequacyCheck`](AdequacyCheck.md) · [`EarlyTerminationOptions`](EarlyTerminationOptions.md) · [`EarlyTerminationResult`](EarlyTerminationResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EarlyTerminationManager.ts#L57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EarlyTerminationManager.ts#L57)

<!-- END GENERATED -->
