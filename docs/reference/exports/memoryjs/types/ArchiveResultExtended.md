[MemoryJS Reference](../../index.md) / [types](index.md) / ArchiveResultExtended

# ArchiveResultExtended

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1107`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1107)

**Usage**

```ts
interface ArchiveResultExtended
```

Extended archive result with compression information.

## Import

```ts
import type { ArchiveResultExtended } from '@danielsimonjr/memoryjs';
```

## Details

- Used when archiving entities to compressed storage.

### TypeScript signatures

```ts
interface ArchiveResultExtended
```

## Public Members

<a id="member-archived"></a>
- `archived: number` — Number of entities archived
<a id="member-entitynames"></a>
- `entityNames: string[]` — Names of archived entities
<a id="member-archivepath"></a>
- `archivePath?: string` — Path to the archive file (if created)
<a id="member-originalsize"></a>
- `originalSize?: number` — Original size of archive data in bytes
<a id="member-compressedsize"></a>
- `compressedSize?: number` — Compressed size in bytes
<a id="member-compressionratio"></a>
- `compressionRatio?: number` — Compression ratio (compressedSize / originalSize). Lower is better.

## Examples

**In[1]:=**
```ts
const result: ArchiveResultExtended = {
  archived: 50,
  entityNames: ['Entity1', 'Entity2', ...],
  archivePath: '/path/to/.archives/archive_2024-01-01.jsonl.br',
  originalSize: 125000,
  compressedSize: 37500,
  compressionRatio: 0.3
};
```
*Not executed during generation.*

## See Also

[`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1107`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1107)

<!-- END GENERATED -->
