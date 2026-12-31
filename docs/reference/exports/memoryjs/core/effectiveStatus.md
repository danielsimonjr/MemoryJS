[MemoryJS Reference](../../index.md) / [core](index.md) / effectiveStatus

# effectiveStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/EntityStateMachine.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L27)

**Usage**

```ts
effectiveStatus(status)
```

Coerce a possibly-undefined status (e.g. from a pre-Phase-1 entity) to a concrete `EntityStatus`. Centralised so back-compat behaviour can be changed in one place.

## Import

```ts
import { effectiveStatus } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function effectiveStatus(status: EntityStatus | undefined): EntityStatus
```

## See Also

[`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`EntityStateMachine`](EntityStateMachine.md) · [`IllegalStatusTransitionError`](IllegalStatusTransitionError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/EntityStateMachine.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/EntityStateMachine.ts#L27)

<!-- END GENERATED -->
