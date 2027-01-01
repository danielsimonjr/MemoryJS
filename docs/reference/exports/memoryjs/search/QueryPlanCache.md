[MemoryJS Reference](../../index.md) / [search](index.md) / QueryPlanCache

# QueryPlanCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryPlanCache.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryPlanCache.ts#L47)

**Usage**

```ts
new QueryPlanCache(options?)
```

Query plan cache; it also satisfies the pressure-aware cache shape of CachePressureCoordinator.

## Import

```ts
import { QueryPlanCache } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryPlanCache
new QueryPlanCache(options?: QueryPlanCacheOptions): QueryPlanCache
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-getanalysis"></a>
- `getAnalysis(query: string): QueryAnalysis | undefined` — *Unverified: no doc comment*
<a id="member-getplan"></a>
- `getPlan(query: string): QueryPlan | undefined` — *Unverified: no doc comment*
<a id="member-getentry"></a>
- `getEntry(query: string): CachedQueryEntry | undefined` — Returns the live cached entry of a query and records the hit or miss.
<a id="member-setanalysis"></a>
- `setAnalysis(query: string, analysis: QueryAnalysis): void` — *Unverified: no doc comment*
<a id="member-setplan"></a>
- `setPlan(query: string, analysis: QueryAnalysis, plan: QueryPlan): void` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(query: string): boolean` — Returns true when a live entry exists, without touching statistics or access times.
<a id="member-invalidate"></a>
- `invalidate(query: string): boolean` — *Unverified: no doc comment*
<a id="member-invalidatepattern"></a>
- `invalidatePattern(pattern: RegExp): number` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*
<a id="member-getstats"></a>
- `getStats(): QueryPlanCacheStats` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size: number` — *Unverified: no doc comment*
<a id="member-normalizequery"></a>
- `normalizeQuery(query: string): string` — Returns the cache key of a query: lowercase, single spaces, no trailing punctuation, upper-case operators.
<a id="member-cleanup"></a>
- `cleanup(): number` — Removes expired entries without counting evictions and returns how many were removed.
<a id="member-keys"></a>
- `keys(): string[]` — *Unverified: no doc comment*
<a id="member-preload"></a>
- `preload(queries: Array<{ query: string; analysis: QueryAnalysis; plan?: QueryPlan; }>): void` — *Unverified: no doc comment*
<a id="member-export"></a>
- `export(): CachedQueryEntry[]` — Returns copies of the live entries.
<a id="member-import"></a>
- `import(entries: CachedQueryEntry[], preserveTimestamps?: boolean): void` — Stores the given entries, restamping them with the current time unless the timestamps are preserved.
<a id="member-currententries"></a>
- `currentEntries(): number` — *Unverified: no doc comment*
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Drops expired entries, then the least recently accessed ones, until at most `targetEntries` remain.

## See Also

[`CachedQueryEntry`](CachedQueryEntry.md) · [`QueryPlanCacheOptions`](QueryPlanCacheOptions.md) · [`QueryPlanCacheStats`](QueryPlanCacheStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryPlanCache.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryPlanCache.ts#L47)

<!-- END GENERATED -->
