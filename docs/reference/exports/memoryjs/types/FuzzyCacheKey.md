[MemoryJS Reference](../../index.md) / [types](index.md) / FuzzyCacheKey

# FuzzyCacheKey

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:386`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L386)

**Usage**

```ts
interface FuzzyCacheKey
```

Phase 4 Sprint 3: Cache key for fuzzy search results.

## Import

```ts
import type { FuzzyCacheKey } from '@danielsimonjr/memoryjs';
```

## Details

- Used to uniquely identify a fuzzy search query for caching purposes.

### TypeScript signatures

```ts
interface FuzzyCacheKey
```

## Public Members

<a id="member-query"></a>
- `query: string` — The search query
<a id="member-threshold"></a>
- `threshold: number` — Similarity threshold
<a id="member-tagskey"></a>
- `tagsKey: string` — Stringified tags filter (or empty if no tags)
<a id="member-minimportance"></a>
- `minImportance?: number` — Min importance filter
<a id="member-maximportance"></a>
- `maxImportance?: number` — Max importance filter

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L386`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L386)

<!-- END GENERATED -->
