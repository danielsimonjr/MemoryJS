[MemoryJS Reference](../../index.md) / [utils](index.md) / clearAllSearchCaches

# clearAllSearchCaches

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchCache.ts:416`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L416)

**Usage**

```ts
clearAllSearchCaches()
```

Clear all search caches.

## Import

```ts
import { clearAllSearchCaches } from '@danielsimonjr/memoryjs';
```

## Details

- Should be called when graph is modified to ensure cache consistency.

### TypeScript signatures

```ts
function clearAllSearchCaches(): void
```

## See Also

[`CacheStats`](CacheStats.md) · [`cleanupAllCaches`](cleanupAllCaches.md) · [`forEachSearchCache`](forEachSearchCache.md) · [`getAllCacheStats`](getAllCacheStats.md) · [`pruneExpiredEntries`](pruneExpiredEntries.md) · [`SearchCache`](SearchCache.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchCache.ts#L416`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L416)

<!-- END GENERATED -->
