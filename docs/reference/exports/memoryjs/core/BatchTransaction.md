[MemoryJS Reference](../../index.md) / [core](index.md) / BatchTransaction

# BatchTransaction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/TransactionManager.ts:763`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L763)

**Usage**

```ts
new BatchTransaction(storage)
```

Fluent API for building and executing batch transactions.

## Import

```ts
import { BatchTransaction } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BatchTransaction
new BatchTransaction(storage: IGraphStorage): BatchTransaction
```

## Public Members

<a id="member-setgovernancehooks"></a>
- `setGovernanceHooks(hooks: GovernanceHooks | undefined): BatchTransaction` — Set the governance hooks that every operation of this batch obeys, as EntityManager.setGovernanceHooks does: `canCreate`, `canUpdate` (also for an observation change and for an endpoint of a changed relation), `canDelete`, and `audit` after the save. Without hooks no policy is checked.
<a id="member-setdefaultprojectid"></a>
- `setDefaultProjectId(projectId: string | undefined): BatchTransaction` — Set the project id that a create stamps on an entity without one, as `EntityManager` does with its `defaultProjectId`.
<a id="member-createentity"></a>
- `createEntity(entity: Omit<Entity, 'createdAt' | 'lastModified'>): BatchTransaction` — Add a create entity operation.
<a id="member-updateentity"></a>
- `updateEntity(name: string, updates: Partial<Entity>): BatchTransaction` — Add an update entity operation.
<a id="member-deleteentity"></a>
- `deleteEntity(name: string): BatchTransaction` — Add a delete entity operation.
<a id="member-createrelation"></a>
- `createRelation(relation: Omit<Relation, 'createdAt' | 'lastModified'>): BatchTransaction` — Add a create relation operation.
<a id="member-deleterelation"></a>
- `deleteRelation(from: string, to: string, relationType: string): BatchTransaction` — Add a delete relation operation.
<a id="member-addobservations"></a>
- `addObservations(name: string, observations: string[]): BatchTransaction` — Add observations to an existing entity.
<a id="member-deleteobservations"></a>
- `deleteObservations(name: string, observations: string[]): BatchTransaction` — Delete observations from an existing entity.
<a id="member-addoperations"></a>
- `addOperations(operations: BatchOperation[]): BatchTransaction` — Add multiple operations from an array.
<a id="member-size"></a>
- `size(): number` — Get the number of operations in this batch.
<a id="member-clear"></a>
- `clear(): BatchTransaction` — Clear all operations.
<a id="member-getoperations"></a>
- `getOperations(): BatchOperation[]` — Get a copy of the operations.
<a id="member-execute"></a>
- `execute(options?: BatchOptions): Promise<BatchResult>` — Execute all operations atomically. Holds the storage write lock (`graphMutex`) from the graph load until the save ends, so concurrent batches and manager writes in this process cannot overwrite each other. `options.signal` cancels the batch only while it waits for the lock. JSONL storage is single-process: the lock cannot coordinate another process that opens the same file.

## See Also

[`OperationType`](OperationType.md) · [`TransactionManager`](TransactionManager.md) · [`TransactionManagerOptions`](TransactionManagerOptions.md) · [`TransactionOperation`](TransactionOperation.md) · [`TransactionResult`](TransactionResult.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransactionManager.ts#L763`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L763)

<!-- END GENERATED -->
