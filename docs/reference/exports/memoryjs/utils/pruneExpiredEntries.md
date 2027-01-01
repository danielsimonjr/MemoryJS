[MemoryJS Reference](../../index.md) / [utils](index.md) / pruneExpiredEntries

# pruneExpiredEntries

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/searchCache.ts:488`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L488)

**Usage**

```ts
pruneExpiredEntries(map, isExpired)
```

Removes every entry for which `isExpired` returns true. Deletion during iteration is safe for a Map.

## Import

```ts
import { pruneExpiredEntries } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** map - Map to clean in place
- **Param:** isExpired - Returns true when an entry must be removed
- **Returns:** Number of entries removed

### TypeScript signatures

```ts
function pruneExpiredEntries<K, E>(map: Map<K, E>, isExpired: (entry: E) => boolean): number
```

## See Also

[`CacheStats`](CacheStats.md) · [`cleanupAllCaches`](cleanupAllCaches.md) · [`clearAllSearchCaches`](clearAllSearchCaches.md) · [`forEachSearchCache`](forEachSearchCache.md) · [`getAllCacheStats`](getAllCacheStats.md) · [`SearchCache`](SearchCache.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchCache.ts#L488`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L488)

<!-- END GENERATED -->
