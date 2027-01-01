[MemoryJS Reference](../../index.md) / [search](index.md) / CachedQueryEntry

# CachedQueryEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QueryPlanCache.ts:10`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryPlanCache.ts#L10)

**Usage**

```ts
interface CachedQueryEntry
```

A cached analysis, with its optional plan and access metadata.

## Import

```ts
import type { CachedQueryEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/search/QueryPlanCache.ts#L10`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryPlanCache.ts#L10)

<!-- END GENERATED -->
