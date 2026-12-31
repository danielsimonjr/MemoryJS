[MemoryJS Reference](../../index.md) / [types](index.md) / isWorkingMemory

# isWorkingMemory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:1061`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L1061)

**Usage**

```ts
isWorkingMemory(entity)
```

Type guard to check if an entity is working memory.

## Import

```ts
import { isWorkingMemory } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function isWorkingMemory(entity: unknown): entity is AgentEntity & { memoryType: "working"; }
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L1061`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L1061)

<!-- END GENERATED -->
