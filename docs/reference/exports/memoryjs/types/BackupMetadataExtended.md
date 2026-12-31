[MemoryJS Reference](../../index.md) / [types](index.md) / BackupMetadataExtended

# BackupMetadataExtended

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:972`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L972)

**Usage**

```ts
interface BackupMetadataExtended
```

Extended backup metadata with compression information.

## Import

```ts
import type { BackupMetadataExtended } from '@danielsimonjr/memoryjs';
```

## Details

- Stored alongside backups for integrity verification and restoration.

### TypeScript signatures

```ts
interface BackupMetadataExtended
```

## Public Members

<a id="member-timestamp"></a>
- `timestamp: string` — Timestamp when backup was created (ISO 8601)
<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities in the backup
<a id="member-relationcount"></a>
- `relationCount: number` — Number of relations in the backup
<a id="member-filesize"></a>
- `fileSize: number` — File size in bytes (compressed size if compressed)
<a id="member-description"></a>
- `description?: string` — Optional description/reason for backup
<a id="member-compressed"></a>
- `compressed: boolean` — Whether the backup is compressed
<a id="member-originalsize"></a>
- `originalSize?: number` — Original size before compression in bytes
<a id="member-compressionratio"></a>
- `compressionRatio?: number` — Compression ratio achieved (compressedSize / originalSize)
<a id="member-compressionformat"></a>
- `compressionFormat?: "brotli" | "none"` — Compression format used

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L972`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L972)

<!-- END GENERATED -->
