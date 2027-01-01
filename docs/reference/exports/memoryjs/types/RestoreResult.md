[MemoryJS Reference](../../index.md) / [types](index.md) / RestoreResult

# RestoreResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:956`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L956)

**Usage**

```ts
interface RestoreResult
```

Result of a backup restoration operation.

## Import

```ts
import type { RestoreResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RestoreResult
```

## Public Members

<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities restored
<a id="member-relationcount"></a>
- `relationCount: number` — Number of relations restored
<a id="member-restoredfrom"></a>
- `restoredFrom: string` — Path of the backup file that was restored
<a id="member-wascompressed"></a>
- `wasCompressed: boolean` — Whether the backup was compressed

## Examples

**In[1]:=**
```ts
const result: RestoreResult = {
  entityCount: 150,
  relationCount: 320,
  restoredFrom: '/path/to/.backups/backup_2024-01-01.jsonl.br',
  wasCompressed: true
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L956`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L956)

<!-- END GENERATED -->
