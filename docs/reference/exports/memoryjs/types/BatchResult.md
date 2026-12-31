[MemoryJS Reference](../../index.md) / [types](index.md) / BatchResult

# BatchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1970`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1970)

**Usage**

```ts
interface BatchResult
```

Phase 10 Sprint 1: Result of executing a batch transaction.

## Import

```ts
import type { BatchResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides detailed statistics about what was processed and any errors.

### TypeScript signatures

```ts
interface BatchResult
```

## Public Members

<a id="member-success"></a>
- `success: boolean` — Whether the batch transaction was successful
<a id="member-operationsexecuted"></a>
- `operationsExecuted: number` — Total number of operations executed
<a id="member-entitiescreated"></a>
- `entitiesCreated: number` — Number of entities created
<a id="member-entitiesupdated"></a>
- `entitiesUpdated: number` — Number of entities updated
<a id="member-entitiesdeleted"></a>
- `entitiesDeleted: number` — Number of entities deleted
<a id="member-relationscreated"></a>
- `relationsCreated: number` — Number of relations created
<a id="member-relationsdeleted"></a>
- `relationsDeleted: number` — Number of relations deleted
<a id="member-executiontimems"></a>
- `executionTimeMs: number` — Execution time in milliseconds
<a id="member-error"></a>
- `error?: string` — Error message if batch failed
<a id="member-failedoperationindex"></a>
- `failedOperationIndex?: number` — Index of the operation that failed (if applicable)
<a id="member-operationresults"></a>
- `operationResults?: OperationResult[]` — Per-operation results when stopOnError is false

## Examples

**In[1]:=**
```ts
const result: BatchResult = {
  success: true,
  operationsExecuted: 5,
  entitiesCreated: 2,
  entitiesUpdated: 1,
  entitiesDeleted: 0,
  relationsCreated: 2,
  relationsDeleted: 0,
  executionTimeMs: 45
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1970`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1970)

<!-- END GENERATED -->
