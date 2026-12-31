[MemoryJS Reference](../../index.md) / [types](index.md) / OperationResult

# OperationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2008`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2008)

**Usage**

```ts
interface OperationResult
```

Result of a single operation within a batch transaction.

## Import

```ts
import type { OperationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface OperationResult
```

## Public Members

<a id="member-index"></a>
- `index: number` — Operation index in the batch
<a id="member-success"></a>
- `success: boolean` — Whether this operation succeeded
<a id="member-error"></a>
- `error?: string` — Error message if this operation failed

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2008`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2008)

<!-- END GENERATED -->
