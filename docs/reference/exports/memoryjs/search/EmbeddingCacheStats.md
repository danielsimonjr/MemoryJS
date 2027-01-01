[MemoryJS Reference](../../index.md) / [search](index.md) / EmbeddingCacheStats

# EmbeddingCacheStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EmbeddingCache.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingCache.ts#L30)

**Usage**

```ts
interface EmbeddingCacheStats
```

Statistics for the embedding cache.

## Import

```ts
import type { EmbeddingCacheStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EmbeddingCacheStats
```

## Public Members

<a id="member-size"></a>
- `size: number` — Number of entries in the cache
<a id="member-memorybytes"></a>
- `memoryBytes: number` — Estimated memory usage in bytes
<a id="member-hitrate"></a>
- `hitRate: number` — Cache hit rate (0-1)
<a id="member-hits"></a>
- `hits: number` — Total cache hits
<a id="member-misses"></a>
- `misses: number` — Total cache misses

## See Also

[`DEFAULT_EMBEDDING_CACHE_OPTIONS`](DEFAULT_EMBEDDING_CACHE_OPTIONS.md) · [`EmbeddingCache`](EmbeddingCache.md) · [`EmbeddingCacheOptions`](EmbeddingCacheOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingCache.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingCache.ts#L30)

<!-- END GENERATED -->
