[MemoryJS Reference](../../index.md) / [utils](index.md) / SearchCache

# SearchCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/searchCache.ts:144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L144)

**Usage**

```ts
new SearchCache(maxSize?, ttlMs?, options?)
```

Simple LRU cache implementation for search results.

## Import

```ts
import { SearchCache } from '@danielsimonjr/memoryjs';
```

## Details

- Features:
- Maximum size limit (LRU eviction when full)
- TTL-based expiration
- Cache statistics tracking
- Hash-based key generation from query parameters

### TypeScript signatures

```ts
class SearchCache<T = SearchResult[] | KnowledgeGraph>
new SearchCache<T = SearchResult[] | KnowledgeGraph>(maxSize?: number, ttlMs?: number, options?: { generationDeps?: GraphGenerationDependency[]; }): SearchCache<T>
```

## Public Members

<a id="member-get"></a>
- `get(params: Record<string, unknown>): T | undefined` — Get value from cache. The value is a deep copy, so callers can mutate it without poisoning later hits.
<a id="member-set"></a>
- `set(params: Record<string, unknown>, value: T, owner?: object): void` — Set value in cache.
<a id="member-clear"></a>
- `clear(): void` — Invalidate all cached entries.
<a id="member-getstats"></a>
- `getStats(): CacheStats` — Get cache statistics.
<a id="member-resetstats"></a>
- `resetStats(): void` — Reset cache statistics.
<a id="member-cleanupexpired"></a>
- `cleanupExpired(): void` — Clean up expired entries. Should be called periodically to prevent memory buildup.
<a id="member-size"></a>
- `size: number` — Get current cache size.
<a id="member-currententries"></a>
- `currentEntries(): number` — Entry count adapter for coordinated cache-pressure eviction.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Evict least-recently-used entries until `targetEntries` is reached. Map insertion order is already maintained as LRU order by get.
<a id="member-has"></a>
- `has(params: Record<string, unknown>): boolean` — Check if cache has entry for params.

## See Also

[`CacheStats`](CacheStats.md) · [`cleanupAllCaches`](cleanupAllCaches.md) · [`clearAllSearchCaches`](clearAllSearchCaches.md) · [`forEachSearchCache`](forEachSearchCache.md) · [`getAllCacheStats`](getAllCacheStats.md) · [`pruneExpiredEntries`](pruneExpiredEntries.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchCache.ts#L144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L144)

<!-- END GENERATED -->
