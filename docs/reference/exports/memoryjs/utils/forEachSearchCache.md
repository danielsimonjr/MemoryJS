[MemoryJS Reference](../../index.md) / [utils](index.md) / forEachSearchCache

# forEachSearchCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchCache.ts:403`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L403)

**Usage**

```ts
forEachSearchCache(fn)
```

Calls `fn` once for each global search cache, in the order basic, ranked, boolean, fuzzy.

## Import

```ts
import { forEachSearchCache } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** fn - Receives each cache and its name

### TypeScript signatures

```ts
function forEachSearchCache(fn: (cache: (typeof searchCaches)[SearchCacheName], name: SearchCacheName) => void): void
```

## See Also

[`CacheStats`](CacheStats.md) · [`cleanupAllCaches`](cleanupAllCaches.md) · [`clearAllSearchCaches`](clearAllSearchCaches.md) · [`getAllCacheStats`](getAllCacheStats.md) · [`pruneExpiredEntries`](pruneExpiredEntries.md) · [`SearchCache`](SearchCache.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchCache.ts#L403`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L403)

<!-- END GENERATED -->
