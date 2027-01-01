[MemoryJS Reference](../../index.md) / [agent](index.md) / GuardedChange

# GuardedChange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/GuardedComponentEdit.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L73)

**Usage**

```ts
interface GuardedChange
```

One bounded change; `targetId` must equal the failure's blamed component id.

## Import

```ts
import type { GuardedChange } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GuardedChange
```

## Public Members

<a id="member-targetid"></a>
- `targetId: string` — *Unverified: no doc comment*
<a id="member-observation"></a>
- `observation?: string` — Append one observation. Mutually exclusive with the other change keys.
<a id="member-field"></a>
- `field?: GuardedScalarField` — Entity scalar. Requires `value`. Not a version-chain field and not `lifecycleStatus`.
<a id="member-value"></a>
- `value?: number` — *Unverified: no doc comment*
<a id="member-plannodefield"></a>
- `planNodeField?: "acceptanceCriteria" | "description"` — `plan-node` only. One field on that goal node.
<a id="member-plannodevalue"></a>
- `planNodeValue?: string` — *Unverified: no doc comment*
<a id="member-pgnodedescription"></a>
- `pgNodeDescription?: string` — `pg-node` only. Replaces `PGNode.description` for `targetId`.
<a id="member-pgedgetext"></a>
- `pgEdgeText?: { source: string; target: string; field: 'condition' | 'guidance' | 'pitfalls'; value: string | null; }` — `pg-node` only. One text field on one edge that touches `targetId`.
<a id="member-delete-nodes"></a>
- `delete_nodes?: unknown` — Presence of any of these keys, even as `undefined`, is delete-shaped or an unbounded `PGEditSet`. Detect them on the raw object before narrowing. `applyGuardedEdit` has no delete kind.
<a id="member-delete-edges"></a>
- `delete_edges?: unknown` — *Unverified: no doc comment*
<a id="member-add-nodes"></a>
- `add_nodes?: unknown` — *Unverified: no doc comment*
<a id="member-add-edges"></a>
- `add_edges?: unknown` — *Unverified: no doc comment*
<a id="member-deleteentity"></a>
- `deleteEntity?: unknown` — *Unverified: no doc comment*

## See Also

[`applyGuardedEdit`](applyGuardedEdit.md) · [`GuardedEditContext`](GuardedEditContext.md) · [`GuardedEditError`](GuardedEditError.md) · [`GuardedEditErrorCode`](GuardedEditErrorCode.md) · [`GuardedEditResult`](GuardedEditResult.md) · [`GuardedScalarField`](GuardedScalarField.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/GuardedComponentEdit.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/GuardedComponentEdit.ts#L73)

<!-- END GENERATED -->
