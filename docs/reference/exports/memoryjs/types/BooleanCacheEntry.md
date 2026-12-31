[MemoryJS Reference](../../index.md) / [types](index.md) / BooleanCacheEntry

# BooleanCacheEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:404`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L404)

**Usage**

```ts
interface BooleanCacheEntry
```

Phase 4 Sprint 4: Cache entry for Boolean search results.

## Import

```ts
import type { BooleanCacheEntry } from '@danielsimonjr/memoryjs';
```

## Details

- Stores both the parsed AST and query results for caching.

### TypeScript signatures

```ts
interface BooleanCacheEntry
```

## Public Members

<a id="member-astkey"></a>
- `astKey: string` — Stringified AST for the query
<a id="member-entityhash"></a>
- `entityHash: string` — Hash of entity names in the graph (for invalidation)
<a id="member-entitynames"></a>
- `entityNames: string[]` — Cached search results
<a id="member-timestamp"></a>
- `timestamp: number` — Timestamp when cached

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L404`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L404)

<!-- END GENERATED -->
