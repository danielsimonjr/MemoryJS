[MemoryJS Reference](../../index.md) / [types](index.md) / isSessionEntity

# isSessionEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:1044`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1044)

**Usage**

```ts
isSessionEntity(entity)
```

Type guard to check if an entity is a SessionEntity.

## Import

```ts
import { isSessionEntity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entity - Entity to check
- **Returns:** True if entity is a session

### TypeScript signatures

```ts
function isSessionEntity(entity: unknown): entity is SessionEntity
```

## Examples

**In[1]:=**
```ts
if (isSessionEntity(entity)) {
  console.log(entity.status); // TypeScript knows this is SessionEntity
}
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L1044`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1044)

<!-- END GENERATED -->
