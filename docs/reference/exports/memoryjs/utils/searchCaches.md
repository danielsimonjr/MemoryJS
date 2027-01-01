[MemoryJS Reference](../../index.md) / [utils](index.md) / searchCaches

# searchCaches

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/searchCache.ts:388`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L388)

**Usage**

```ts
searchCaches
```

Global search caches for different search types.

## Import

```ts
import { searchCaches } from '@danielsimonjr/memoryjs';
```

## Details

- Generation dependencies (S6):
- `basic` / `boolean` / `fuzzy` return `KnowledgeGraph` slices that embed both entities and relations → invalidated by either generation moving.
- `ranked` returns `SearchResult[]` scored purely from entity text (TF-IDF/BM25) → relation-only writes leave it valid.

### TypeScript signatures

```ts
const searchCaches: { basic: SearchCache<KnowledgeGraph>; ranked: SearchCache<SearchResult[]>; boolean: SearchCache<KnowledgeGraph>; fuzzy: SearchCache<KnowledgeGraph>; }
```

## See Also

[`CacheStats`](CacheStats.md) · [`cleanupAllCaches`](cleanupAllCaches.md) · [`clearAllSearchCaches`](clearAllSearchCaches.md) · [`forEachSearchCache`](forEachSearchCache.md) · [`getAllCacheStats`](getAllCacheStats.md) · [`pruneExpiredEntries`](pruneExpiredEntries.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/searchCache.ts#L388`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/searchCache.ts#L388)

<!-- END GENERATED -->
