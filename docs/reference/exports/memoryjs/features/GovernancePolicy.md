[MemoryJS Reference](../../index.md) / [features](index.md) / GovernancePolicy

# GovernancePolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L101)

**Usage**

```ts
interface GovernancePolicy
```

Governance policy that controls which operations are permitted.

## Import

```ts
import type { GovernancePolicy } from '@danielsimonjr/memoryjs';
```

## Details

- All methods are optional. When a method is not provided, the corresponding operation is permitted by default.

## TypeScript Signatures

```ts
interface GovernancePolicy
```

## Public Members

<a id="member-cancreate"></a>
- `canCreate?: (entity: Omit<Entity, "createdAt" | "lastModified">, context?: GovernanceWriteContext) => boolean` — Return false to block creation of this entity. `context` carries the actor of an agent-manager write.
<a id="member-canupdate"></a>
- `canUpdate?: (entity: Entity, updates?: Partial<Entity>, context?: GovernanceWriteContext) => boolean` — Return false to block update of this entity.  Receives the **pre-merge** entity plus (when the caller provides it) the proposed `updates` patch, so policies can veto on the fields being written — not just on the current state. Policies written against the original single-parameter signature keep working unchanged (extra arguments are ignored by shorter functions).
<a id="member-candelete"></a>
- `canDelete?: (entity: Entity, context?: GovernanceWriteContext) => boolean` — Return false to block deletion of this entity. `context` carries the actor of an agent-manager write.

## Examples

**In[1]:=**
```ts
const policy: GovernancePolicy = {
  canCreate: (entity) => entity.entityType !== 'restricted',
  canDelete: (entity) => (entity.importance ?? 0) < 8,
};
```

Each check gets a {@link GovernanceWriteContext} as its last argument for a write of an agent-side manager. A
policy targets the system writers by the `system` kind or the {@link SYSTEM_WRITER_PREFIX} of the actor id:

```typescript
const policy: GovernancePolicy = {
  canDelete: (entity, context) => context?.actor?.kind === 'system',
};
```
*Not executed during generation.*

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceError`](GovernanceError.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernanceTransaction`](GovernanceTransaction.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L101)

<!-- END GENERATED -->
