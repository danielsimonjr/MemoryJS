[MemoryJS Reference](../../index.md) / [search](index.md) / CachedQueryEntry

# CachedQueryEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryPlanCache.ts:10`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryPlanCache.ts#L10)

**Usage**

```ts
interface CachedQueryEntry
```

A cached analysis, with its optional plan and access metadata.

## Import

```ts
import type { CachedQueryEntry } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CachedQueryEntry
```

## Public Members

<a id="member-normalizedquery"></a>
- `normalizedQuery: string` — *Unverified: no doc comment*
<a id="member-originalquery"></a>
- `originalQuery: string` — *Unverified: no doc comment*
<a id="member-analysis"></a>
- `analysis: QueryAnalysis` — *Unverified: no doc comment*
<a id="member-plan"></a>
- `plan?: QueryPlan` — *Unverified: no doc comment*
<a id="member-createdat"></a>
- `createdAt: number` — *Unverified: no doc comment*
<a id="member-lastaccessed"></a>
- `lastAccessed: number` — *Unverified: no doc comment*
<a id="member-hitcount"></a>
- `hitCount: number` — *Unverified: no doc comment*

## See Also

[`QueryPlanCache`](QueryPlanCache.md) · [`QueryPlanCacheOptions`](QueryPlanCacheOptions.md) · [`QueryPlanCacheStats`](QueryPlanCacheStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryPlanCache.ts#L10`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QueryPlanCache.ts#L10)

<!-- END GENERATED -->
