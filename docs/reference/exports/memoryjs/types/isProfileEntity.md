[MemoryJS Reference](../../index.md) / [types](index.md) / isProfileEntity

# isProfileEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:737`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L737)

**Usage**

```ts
isProfileEntity(entity)
```

Type guard to check if an entity is a ProfileEntity.

## Import

```ts
import { isProfileEntity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entity - Entity to check
- **Returns:** True if entity has entityType='profile'

### TypeScript signatures

```ts
function isProfileEntity(entity: unknown): entity is ProfileEntity
```

## Examples

**In[1]:=**
```ts
if (isProfileEntity(entity)) {
  console.log(entity.observations); // TypeScript knows this is ProfileEntity
}
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L737`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L737)

<!-- END GENERATED -->
