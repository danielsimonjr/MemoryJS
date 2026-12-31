[MemoryJS Reference](../../index.md) / [search](index.md) / EmbeddingCacheOptions

# EmbeddingCacheOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EmbeddingCache.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingCache.ts#L46)

**Usage**

```ts
interface EmbeddingCacheOptions
```

Options for EmbeddingCache.

## Import

```ts
import type { EmbeddingCacheOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EmbeddingCacheOptions
```

## Public Members

<a id="member-maxsize"></a>
- `maxSize?: number` — Maximum number of entries in the cache (default: 1000)
<a id="member-ttlms"></a>
- `ttlMs?: number` — Time-to-live in milliseconds (default: 3600000 = 1 hour)
<a id="member-dimensions"></a>
- `dimensions?: number` — Dimensions of embedding vectors for memory estimation (default: 384)

## See Also

[`DEFAULT_EMBEDDING_CACHE_OPTIONS`](DEFAULT_EMBEDDING_CACHE_OPTIONS.md) · [`EmbeddingCache`](EmbeddingCache.md) · [`EmbeddingCacheStats`](EmbeddingCacheStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingCache.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingCache.ts#L46)

<!-- END GENERATED -->
