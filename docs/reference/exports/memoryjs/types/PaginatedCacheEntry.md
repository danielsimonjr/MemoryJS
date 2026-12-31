[MemoryJS Reference](../../index.md) / [types](index.md) / PaginatedCacheEntry

# PaginatedCacheEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:420`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L420)

**Usage**

```ts
interface PaginatedCacheEntry
```

Phase 4 Sprint 5: Cache entry for paginated search results.

## Import

```ts
import type { PaginatedCacheEntry } from '@danielsimonjr/memoryjs';
```

## Details

- Stores paginated results with their query parameters.

### TypeScript signatures

```ts
interface PaginatedCacheEntry
```

## Public Members

<a id="member-querykey"></a>
- `queryKey: string` — The query key (search query + filters)
<a id="member-totalcount"></a>
- `totalCount: number` — Total count of matching entities (before pagination)
<a id="member-entitynames"></a>
- `entityNames: string[]` — Cached paginated entity names
<a id="member-offset"></a>
- `offset: number` — Offset used for this cache entry
<a id="member-limit"></a>
- `limit: number` — Limit used for this cache entry
<a id="member-timestamp"></a>
- `timestamp: number` — Timestamp when cached

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L420`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L420)

<!-- END GENERATED -->
