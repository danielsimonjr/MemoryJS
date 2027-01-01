[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedEditContext

# GuardedEditContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L105)

**Usage**

```ts
interface GuardedEditContext
```

Dependencies for applyGuardedEdit.

## Import

```ts
import type { GuardedEditContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GuardedEditContext
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — *Unverified: no doc comment*
<a id="member-entitymanager"></a>
- `entityManager: EntityManager` — *Unverified: no doc comment*
<a id="member-relationmanager"></a>
- `relationManager: RelationManager` — *Unverified: no doc comment*
<a id="member-contradictiondetector"></a>
- `contradictionDetector: ContradictionDetector` — *Unverified: no doc comment*
<a id="member-auditlog"></a>
- `auditLog: AuditLog` — *Unverified: no doc comment*
<a id="member-heuristicmanager"></a>
- `heuristicManager: HeuristicManager` — *Unverified: no doc comment*
<a id="member-findplannodeowners"></a>
- `findPlanNodeOwners: (nodeId: string) => Promise<readonly string[]>` — *Unverified: no doc comment*
<a id="member-pg"></a>
- `pg?: { backing: IProceduralGraphBacking; graphId: string; }` — Required when the blamed kind is `pg-node`.

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedChange`](GuardedChange.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L105)

<!-- END GENERATED -->
