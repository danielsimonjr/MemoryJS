[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceManagerOptions

# GovernanceManagerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:420`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/GovernanceManager.ts#L420)

**Usage**

```ts
interface GovernanceManagerOptions
```

Manages policy enforcement, audit logging, and operation rollback for the Dynamic Memory Governance system.

## Import

```ts
import type { GovernanceManagerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GovernanceManagerOptions
```

## Public Members

<a id="member-redactauditsnapshots"></a>
- `redactAuditSnapshots?: boolean` — Sec6 (opt-in): apply PiiRedactor to before/after entity snapshots before they are written to the audit log. The live graph is never mutated — only the audit copies are redacted. Default: false (byte-identical audit behavior to previous releases).
<a id="member-redactor"></a>
- `redactor?: PiiRedactor` — Custom redactor for `redactAuditSnapshots`. Defaults to a `new PiiRedactor()` with the standard pattern bank.

## Examples

**In[1]:=**
```ts
const governance = new GovernanceManager(storage, auditLog);

// Set a policy
governance.setPolicy({
  canDelete: (entity) => (entity.importance ?? 0) < 9,
});

// Execute governed operations
const result = await governance.withTransaction(async (tx) => {
  const entity = await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
  return entity;
});

// Rollback a specific operation
await governance.rollback(auditEntryId);
```
*Not executed during generation.*

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceError`](GovernanceError.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md) · [`GovernanceTransaction`](GovernanceTransaction.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L420`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/GovernanceManager.ts#L420)

<!-- END GENERATED -->
