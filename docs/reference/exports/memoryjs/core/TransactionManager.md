[MemoryJS Reference](../../index.md) / [core](index.md) / TransactionManager

# TransactionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/TransactionManager.ts:484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L484)

**Usage**

```ts
new TransactionManager(storage, options?)
```

Manages atomic transactions with backup-based rollback.

## Import

```ts
import { TransactionManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class TransactionManager
new TransactionManager(storage: IGraphStorage, options?: TransactionManagerOptions): TransactionManager
```

## Public Members

<a id="member-setgovernancehooks"></a>
- `setGovernanceHooks(hooks: GovernanceHooks | undefined): void` — Set the governance hooks that every operation of this manager obeys, as EntityManager.setGovernanceHooks does: `canCreate`, `canUpdate` (also for an endpoint of a changed relation), `canDelete`, and `audit` after the commit. Without hooks no policy is checked.
<a id="member-setdefaultprojectid"></a>
- `setDefaultProjectId(projectId: string | undefined): void` — Set the project id that a create stamps on an entity without one, as `EntityManager` does with its `defaultProjectId`.
<a id="member-begin"></a>
- `begin(): void` — Begin a new transaction.
<a id="member-createentity"></a>
- `createEntity(entity: Omit<Entity, 'createdAt' | 'lastModified'>): void` — Stage a create entity operation.
<a id="member-updateentity"></a>
- `updateEntity(name: string, updates: Partial<Entity>): void` — Stage an update entity operation.
<a id="member-deleteentity"></a>
- `deleteEntity(name: string): void` — Stage a delete entity operation.
<a id="member-createrelation"></a>
- `createRelation(relation: Omit<Relation, 'createdAt' | 'lastModified'>): void` — Stage a create relation operation.
<a id="member-deleterelation"></a>
- `deleteRelation(from: string, to: string, relationType: string): void` — Stage a delete relation operation.
<a id="member-commit"></a>
- `commit(options?: LongRunningOperationOptions): Promise<TransactionResult>` — Commit the transaction, applying all staged operations atomically. The storage write lock (`graphMutex`) is held from before the backup until the save or the rollback ends, so no other in-process writer can change the graph between the read and the save. `options.signal` can cancel the commit while it waits for that lock. JSONL storage is single-process: the lock cannot coordinate another process.
<a id="member-rollback"></a>
- `rollback(): Promise<{ success: boolean; backupUsed?: string; }>` — Rollback the current transaction to the exact pre-commit state. When no save was attempted, storage still holds the pre-commit state and nothing is rewritten. When a save was attempted, the in-memory pre-commit graph is saved back unchanged. Rollback does not restore through `restoreFromBackup`, because that path normalizes legacy records (it fills a missing `createdAt` / `lastModified`), which would change data the transaction never touched. The backup file is deleted after a successful rollback and kept for manual recovery when rollback fails.
<a id="member-isintransaction"></a>
- `isInTransaction(): boolean` — Check if a transaction is currently in progress.
<a id="member-getoperationcount"></a>
- `getOperationCount(): number` — Get the number of staged operations.

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`OperationType`](OperationType.md) · [`TransactionManagerOptions`](TransactionManagerOptions.md) · [`TransactionOperation`](TransactionOperation.md) · [`TransactionResult`](TransactionResult.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/TransactionManager.ts#L484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/TransactionManager.ts#L484)

<!-- END GENERATED -->
