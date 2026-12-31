[MemoryJS Reference](../../index.md) / [types](index.md) / BackupInfoExtended

# BackupInfoExtended

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:998`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L998)

**Usage**

```ts
interface BackupInfoExtended
```

Extended backup info with compression details.

## Import

```ts
import type { BackupInfoExtended } from '@danielsimonjr/memoryjs';
```

## Details

- Used when listing backups to show compression statistics.

### TypeScript signatures

```ts
interface BackupInfoExtended
```

## Public Members

<a id="member-filename"></a>
- `fileName: string` — Backup file name
<a id="member-filepath"></a>
- `filePath: string` — Full path to backup file
<a id="member-compressed"></a>
- `compressed: boolean` — Whether the backup is compressed
<a id="member-size"></a>
- `size: number` — File size in bytes
<a id="member-originalsize"></a>
- `originalSize?: number` — Original size before compression (if available)
<a id="member-compressionratio"></a>
- `compressionRatio?: number` — Compression ratio (if available)
<a id="member-metadata"></a>
- `metadata: BackupMetadataExtended` — Backup metadata

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L998`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L998)

<!-- END GENERATED -->
