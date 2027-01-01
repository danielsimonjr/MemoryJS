[MemoryJS Reference](../../index.md) / [types](index.md) / CacheCompressionStats

# CacheCompressionStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1127)

**Usage**

```ts
interface CacheCompressionStats
```

Cache compression statistics.

## Import

```ts
import type { CacheCompressionStats } from '@danielsimonjr/memoryjs';
```

## Details

- Provides information about the compressed cache state for memory optimization.

### TypeScript signatures

```ts
interface CacheCompressionStats
```

## Public Members

<a id="member-totalentries"></a>
- `totalEntries: number` — Total number of entries in the cache
<a id="member-compressedentries"></a>
- `compressedEntries: number` — Number of compressed entries
<a id="member-uncompressedentries"></a>
- `uncompressedEntries: number` — Number of uncompressed (hot) entries
<a id="member-estimatedmemorysaved"></a>
- `estimatedMemorySaved: number` — Estimated memory saved by compression in bytes

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1127)

<!-- END GENERATED -->
