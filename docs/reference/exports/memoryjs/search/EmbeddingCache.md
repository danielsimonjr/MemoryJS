[MemoryJS Reference](../../index.md) / [search](index.md) / EmbeddingCache

# EmbeddingCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingCache.ts:99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingCache.ts#L99)

**Usage**

```ts
new EmbeddingCache(options)
```

LRU cache for embedding vectors with hit/miss tracking.

## Import

```ts
import { EmbeddingCache } from '@danielsimonjr/memoryjs';
```

## Details

- Features: - LRU eviction when max size is reached - Text hash-based invalidation (detects stale entries) - TTL support for automatic expiration - Hit/miss statistics tracking
- Implements `PressureAwareCache` — once constructed, callers should register the instance with `ctx.cachePressure` so coordinated eviction can shrink it under memory pressure:
- ```typescript const cache = new EmbeddingCache({ maxSize: 500 }); ctx.cachePressure.register(cache); ```

## TypeScript Signatures

```ts
class EmbeddingCache
new EmbeddingCache(options?: EmbeddingCacheOptions): EmbeddingCache
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — Stable name — implements `PressureAwareCache` for `CachePressureCoordinator`.
<a id="member-get"></a>
- `get(key: string, text: string): number[] | null` — Get an embedding from the cache.  Returns null if: - Key not found - Entry is expired (TTL) - Text hash doesn't match (content changed)
<a id="member-set"></a>
- `set(key: string, text: string, vector: number[]): void` — Set an embedding in the cache.  Automatically evicts LRU entries if max size is reached.
<a id="member-has"></a>
- `has(key: string): boolean` — Check if a key exists in the cache (without affecting hit/miss stats).
<a id="member-delete"></a>
- `delete(key: string): boolean` — Delete an entry from the cache.
<a id="member-clear"></a>
- `clear(): void` — Clear all entries from the cache.
<a id="member-getstats"></a>
- `getStats(): EmbeddingCacheStats` — Get cache statistics.
<a id="member-resetstats"></a>
- `resetStats(): void` — Reset hit/miss statistics (useful for benchmarks).
<a id="member-pruneexpired"></a>
- `pruneExpired(): number` — Remove expired entries from the cache.  Called automatically during get operations, but can be manually triggered for maintenance.
<a id="member-size"></a>
- `size(): number` — Get the current cache size.
<a id="member-currententries"></a>
- `currentEntries(): number` — `PressureAwareCache` interface — entry count.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — `PressureAwareCache` interface — drop LRU entries until the cache is at or below `targetEntries`. Single sort + bulk delete (O(n log n)) — calling `evictLRU()` in a loop would be O(n²) on bulk evictions because each call re-scans the full map for the oldest entry.
<a id="member-keys"></a>
- `keys(): string[]` — Get all cached keys.
<a id="member-updateoptions"></a>
- `updateOptions(options: Partial<EmbeddingCacheOptions>): void` — Update options dynamically.  Note: Reducing maxSize will not immediately evict entries.

## Examples

**In[1]:=**
```ts
const cache = new EmbeddingCache({ maxSize: 500, ttlMs: 60000 });

// Cache an embedding
cache.set('entity1', 'Original text content', [0.1, 0.2, ...]);

// Retrieve from cache
const result = cache.get('entity1', 'Original text content');
if (result) {
  console.log('Cache hit!', result);
}

// Check stats
console.log(cache.getStats()); // { size, memoryBytes, hitRate, hits, misses }
```
*Not executed during generation.*

## See Also

[`DEFAULT_EMBEDDING_CACHE_OPTIONS`](DEFAULT_EMBEDDING_CACHE_OPTIONS.md) · [`EmbeddingCacheOptions`](EmbeddingCacheOptions.md) · [`EmbeddingCacheStats`](EmbeddingCacheStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingCache.ts#L99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingCache.ts#L99)

<!-- END GENERATED -->
