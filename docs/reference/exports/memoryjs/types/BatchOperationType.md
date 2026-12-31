[MemoryJS Reference](../../index.md) / [types](index.md) / BatchOperationType

# BatchOperationType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:1915`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1915)

**Usage**

```ts
type BatchOperationType
```

Phase 10 Sprint 1: Types of operations supported in a batch transaction.

## Import

```ts
import type { BatchOperationType } from '@danielsimonjr/memoryjs';
```

## Details

- Used by BatchTransaction to categorize and execute operations atomically.

## TypeScript Signatures

```ts
type BatchOperationType =
  | 'createEntity'
  | 'updateEntity'
  | 'deleteEntity'
  | 'createRelation'
  | 'deleteRelation'
  | 'addObservations'
  | 'deleteObservations';
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1915`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1915)

<!-- END GENERATED -->
