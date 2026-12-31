[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceWriteContext

# GovernanceWriteContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:73`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L73)

**Usage**

```ts
interface GovernanceWriteContext
```

The context that a governed write passes to a policy as its last argument. Writes through `EntityManager`, `RelationManager` and `ObservationManager` pass no context.

## Import

```ts
import type { GovernanceWriteContext } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GovernanceWriteContext
```

## Public Members

<a id="member-actor"></a>
- `actor?: GovernanceActor` — The identity of the write. Absent when the write has no known identity.

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceError`](GovernanceError.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L73`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/GovernanceManager.ts#L73)

<!-- END GENERATED -->
