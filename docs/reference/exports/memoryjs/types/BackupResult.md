[MemoryJS Reference](../../index.md) / [types](index.md) / BackupResult

# BackupResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:922`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L922)

**Usage**

```ts
interface BackupResult
```

Result of a backup creation operation.

## Import

```ts
import type { BackupResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides details about the created backup including compression statistics.

### TypeScript signatures

```ts
interface BackupResult
```

## Public Members

<a id="member-path"></a>
- `path: string` — Full path to the backup file
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when backup was created
<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities in the backup
<a id="member-relationcount"></a>
- `relationCount: number` — Number of relations in the backup
<a id="member-compressed"></a>
- `compressed: boolean` — Whether the backup is compressed
<a id="member-originalsize"></a>
- `originalSize: number` — Original size in bytes (before compression)
<a id="member-compressedsize"></a>
- `compressedSize: number` — Size after compression in bytes (same as original if not compressed)
<a id="member-compressionratio"></a>
- `compressionRatio: number` — Compression ratio (compressedSize / originalSize). Lower is better.
<a id="member-description"></a>
- `description?: string` — Optional description for the backup

## Examples

**In[1]:=**
```ts
const result: BackupResult = {
  path: '/path/to/.backups/backup_2024-01-01.jsonl.br',
  timestamp: '2024-01-01T00:00:00.000Z',
  entityCount: 150,
  relationCount: 320,
  compressed: true,
  originalSize: 125000,
  compressedSize: 37500,
  compressionRatio: 0.3
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L922`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L922)

<!-- END GENERATED -->
