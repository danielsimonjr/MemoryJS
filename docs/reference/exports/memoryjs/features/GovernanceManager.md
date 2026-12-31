[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceManager

# GovernanceManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:441`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L441)

**Usage**

```ts
new GovernanceManager(storage, auditLog, options)
```

Applies governance policy, audit logging and rollback to graph mutations.

## Import

```ts
import { GovernanceManager } from '@danielsimonjr/memoryjs';
```

## Details

- A transaction checks the policy before each operation, records before and after snapshots in the audit log, and can reverse an entry by its audit ID.

## TypeScript Signatures

```ts
class GovernanceManager
new GovernanceManager(storage: GraphStorage, auditLog: AuditLog, options?: GovernanceManagerOptions): GovernanceManager
```

## Public Members

<a id="member-auditlog"></a>
- `readonly auditLog: AuditLog` — The audit log this manager appends to. Public so integration layers (e.g. `ManagerContext`'s Sec1 enforcement wiring and `verifyChain` health checks) can reach the same log — but prefer {@link appendAudit} for writes so snapshot redaction is applied.
<a id="member-appendaudit"></a>
- `appendAudit(entry: { operation: AuditOperation; entityName: string; agentId?: string; before?: object; after?: object; status?: "committed" | "rolled_back"; }): Promise<AuditEntry>` — Append an audit entry through this manager's redaction policy.  Applies `redactAuditSnapshots` (when enabled) to the `before` / `after` snapshots, then appends to {@link auditLog}. This is the write path `ManagerContext` wires into `EntityManager`'s governance hooks so hook-driven audits honor the same redaction as transaction-driven ones.
<a id="member-flushaudits"></a>
- `flushAudits(): Promise<void>` — Wait until every audit append that {@link appendAudit} started has settled. A governed write sends its audit without waiting for it, so call this before the audit file or its folder goes away.
<a id="member-setpolicy"></a>
- `setPolicy(policy: GovernancePolicy): void` — Set the active governance policy.  The policy is applied to all subsequent operations. Passing an empty object `{}` (or calling with no argument) effectively clears all restrictions.
<a id="member-getpolicy"></a>
- `getPolicy(): GovernancePolicy` — Get the current governance policy.
<a id="member-withtransaction"></a>
- `withTransaction<T>(fn: (tx: GovernanceTransaction) => Promise<T>, agentId?: string): Promise<T>` — Execute a function within a governed transaction.  The callback receives a {@link GovernanceTransaction} with audited, policy-checked operations. If the callback throws, all audit entries recorded during the transaction are marked as `rolled_back` and the error is re-thrown.  Note: Physical graph rollback (restoring data) is performed via {@link rollback} using an audit entry id. This method only handles the audit trail marking on error.
<a id="member-rollback"></a>
- `rollback(auditEntryId: string): Promise<void>` — Reverse a specific committed operation using its audit entry id.  Looks up the audit entry to find the `before` snapshot, then restores the entity to that state: - For `create`: deletes the entity (no `before` means it didn't exist) - For `delete`: recreates the entity from the `before` snapshot - For `update` / `merge` / `archive`: restores entity to `before` state  A new audit entry with `status: 'rolled_back'` is appended to the log.

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceError`](GovernanceError.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md) · [`GovernanceTransaction`](GovernanceTransaction.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L441`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L441)

<!-- END GENERATED -->
