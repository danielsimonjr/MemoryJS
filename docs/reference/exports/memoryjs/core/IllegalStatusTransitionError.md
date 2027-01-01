[MemoryJS Reference](../../index.md) / [core](index.md) / IllegalStatusTransitionError

# IllegalStatusTransitionError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/EntityStateMachine.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L42)

**Usage**

```ts
new IllegalStatusTransitionError(from, to, entityName?)
```

Thrown when `EntityStateMachine.transition` rejects an illegal transition.

## Import

```ts
import { IllegalStatusTransitionError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class IllegalStatusTransitionError
new IllegalStatusTransitionError(from: EntityStatus, to: EntityStatus, entityName?: string): IllegalStatusTransitionError
```

## Public Members

<a id="member-from"></a>
- `readonly from: EntityStatus` — *Unverified: no doc comment*
<a id="member-to"></a>
- `readonly to: EntityStatus` — *Unverified: no doc comment*
<a id="member-entityname"></a>
- `readonly entityName?: string` — *Unverified: no doc comment*

## See Also

[`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`effectiveStatus`](effectiveStatus.md) · [`EntityStateMachine`](EntityStateMachine.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/EntityStateMachine.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L42)

<!-- END GENERATED -->
