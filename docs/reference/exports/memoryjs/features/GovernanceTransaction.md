[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceTransaction

# GovernanceTransaction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L134)

**Usage**

```ts
new GovernanceTransaction(storage, auditLog, policy, defaultAgentId, snapshotRedactor)
```

A governance-wrapped transaction providing audited, policy-checked operations.

## Import

```ts
import { GovernanceTransaction } from '@danielsimonjr/memoryjs';
```

## Details

- Created by {@link GovernanceManager.withTransaction}. Operations called on this object record before/after snapshots in the audit log.

## TypeScript Signatures

```ts
class GovernanceTransaction
new GovernanceTransaction(storage: GraphStorage, auditLog: AuditLog, policy: GovernancePolicy, defaultAgentId?: string, snapshotRedactor?: PiiRedactor): GovernanceTransaction
```

## Public Members

<a id="member-getauditentries"></a>
- `getAuditEntries(): ReadonlyArray<AuditEntry>` — Get all audit entries recorded in this transaction.
<a id="member-createentity"></a>
- `createEntity(entity: Omit<Entity, "createdAt" | "lastModified">, options?: GovernanceOperationOptions): Promise<Entity>` — Create a new entity with policy enforcement and audit logging.
<a id="member-updateentity"></a>
- `updateEntity(name: string, updates: Partial<Entity>, options?: GovernanceOperationOptions): Promise<Entity>` — Update an existing entity with policy enforcement and audit logging.
<a id="member-deleteentity"></a>
- `deleteEntity(name: string, options?: GovernanceOperationOptions): Promise<void>` — Delete an entity with policy enforcement and audit logging.
<a id="member-recordmerge"></a>
- `recordMerge(entityName: string, before: object, after: object, options?: GovernanceOperationOptions): Promise<AuditEntry>` — Record a merge operation in the audit log.  The actual merge logic is performed by the caller; this records the audit trail with before/after snapshots.
<a id="member-recordarchive"></a>
- `recordArchive(entityName: string, before: object, options?: GovernanceOperationOptions): Promise<AuditEntry>` — Record an archive operation in the audit log.
<a id="member-markrolledback"></a>
- `markRolledBack(): Promise<void>` — Mark all audit entries in this transaction as rolled back.  Called internally when the transaction is being reversed.

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceError`](GovernanceError.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L134)

<!-- END GENERATED -->
