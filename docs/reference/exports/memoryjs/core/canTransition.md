[MemoryJS Reference](../../index.md) / [core](index.md) / canTransition

# canTransition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/EntityStateMachine.ts:34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/EntityStateMachine.ts#L34)

**Usage**

```ts
canTransition(from, to)
```

Whether `from → to` is a legal status transition.

## Import

```ts
import { canTransition } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function canTransition(from: EntityStatus, to: EntityStatus): boolean
```

## See Also

[`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`effectiveStatus`](effectiveStatus.md) · [`EntityStateMachine`](EntityStateMachine.md) · [`IllegalStatusTransitionError`](IllegalStatusTransitionError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/EntityStateMachine.ts#L34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/EntityStateMachine.ts#L34)

<!-- END GENERATED -->
