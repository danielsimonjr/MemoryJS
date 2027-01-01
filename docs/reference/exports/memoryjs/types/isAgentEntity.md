[MemoryJS Reference](../../index.md) / [types](index.md) / isAgentEntity

# isAgentEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:1015`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1015)

**Usage**

```ts
isAgentEntity(entity)
```

Type guard to check if an entity is an AgentEntity.

## Import

```ts
import { isAgentEntity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entity - Entity to check
- **Returns:** True if entity has AgentEntity required fields

### TypeScript signatures

```ts
function isAgentEntity(entity: unknown): entity is AgentEntity
```

## Examples

**In[1]:=**
```ts
if (isAgentEntity(entity)) {
  console.log(entity.memoryType); // TypeScript knows this exists
}
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L1015`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1015)

<!-- END GENERATED -->
