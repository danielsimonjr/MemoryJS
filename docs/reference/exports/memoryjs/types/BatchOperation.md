[MemoryJS Reference](../../index.md) / [types](index.md) / BatchOperation

# BatchOperation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:1942`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1942)

**Usage**

```ts
type BatchOperation
```

Phase 10 Sprint 1: A single operation in a batch transaction.

## Import

```ts
import type { BatchOperation } from '@danielsimonjr/memoryjs';
```

## Details

- Discriminated union type for type-safe batch operations.

### TypeScript signatures

```ts
type BatchOperation =
  | { type: 'createEntity'; data: Omit<Entity, 'createdAt' | 'lastModified'> }
  | { type: 'updateEntity'; data: { name: string; updates: Partial<Entity> } }
  | { type: 'deleteEntity'; data: { name: string } }
  | { type: 'createRelation'; data: Omit<Relation, 'createdAt' | 'lastModified'> }
  | { type: 'deleteRelation'; data: { from: string; to: string; relationType: string } }
  | { type: 'addObservations'; data: { name: string; observations: string[] } }
  | { type: 'deleteObservations'; data: { name: string; observations: string[] } };
```

## Examples

**In[1]:=**
```ts
const createOp: BatchOperation = {
  type: 'createEntity',
  data: { name: 'Alice', entityType: 'person', observations: [] }
};

const updateOp: BatchOperation = {
  type: 'updateEntity',
  data: { name: 'Alice', updates: { importance: 8 } }
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1942`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1942)

<!-- END GENERATED -->
