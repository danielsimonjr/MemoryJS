[MemoryJS Reference](../../index.md) / [core](index.md) / EntityStateMachine

# EntityStateMachine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/EntityStateMachine.ts:66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L66)

**Usage**

```ts
new EntityStateMachine()
```

Stateless validator for entity status transitions. Stateless on purpose — the source of truth for an entity's status lives in storage; this class just enforces the rules around what `from → to` pairs are valid.

## Import

```ts
import { EntityStateMachine } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class EntityStateMachine
new EntityStateMachine(): EntityStateMachine
```

## Public Members

<a id="member-transitions"></a>
- `readonly transitions: readonly (readonly [EntityStatus, EntityStatus])[]` — Transitions allowed by this machine. Mirrors `ENTITY_STATUS_TRANSITIONS`.
<a id="member-cantransition"></a>
- `canTransition(from: EntityStatus | undefined, to: EntityStatus): boolean` — Whether `from → to` is legal.
<a id="member-transition"></a>
- `transition(from: EntityStatus | undefined, to: EntityStatus, entityName?: string): EntityStatus` — Validate a transition. Throws `IllegalStatusTransitionError` on rejection; returns the resolved `from` status on success (useful when the caller passed `undefined` and wants the back-compat default).
<a id="member-nextstates"></a>
- `nextStates(from: EntityStatus | undefined): EntityStatus[]` — Convenience: list of `to` states reachable from `from`.

## Examples

**In[1]:=**
```ts
const machine = new EntityStateMachine();
if (machine.canTransition(entity.status, 'published')) {
  await entityManager.updateEntity(entity.name, { status: 'published' });
}
```
*Not executed during generation.*

## See Also

[`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`effectiveStatus`](effectiveStatus.md) · [`IllegalStatusTransitionError`](IllegalStatusTransitionError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/EntityStateMachine.ts#L66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L66)

<!-- END GENERATED -->
