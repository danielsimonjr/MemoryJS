[MemoryJS Reference](../../index.md) / [search](index.md) / QueryPlanner

# QueryPlanner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryPlanner.ts:36`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryPlanner.ts#L36)

**Usage**

```ts
new QueryPlanner()
```

Generates execution plans from query analysis by selecting layers and strategies.

## Import

```ts
import { QueryPlanner } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class QueryPlanner
new QueryPlanner(): QueryPlanner
```

## Public Members

<a id="member-createplan"></a>
- `createPlan(query: string, analysis: QueryAnalysis): QueryPlan` — Creates the plan: sub-queries, execution and merge strategy, and a complexity score capped at 10.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryPlanner.ts#L36`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryPlanner.ts#L36)

<!-- END GENERATED -->
