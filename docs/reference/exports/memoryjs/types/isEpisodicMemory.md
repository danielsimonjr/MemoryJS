[MemoryJS Reference](../../index.md) / [types](index.md) / isEpisodicMemory

# isEpisodicMemory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:1068`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1068)

**Usage**

```ts
isEpisodicMemory(entity)
```

Type guard to check if an entity is episodic memory.

## Import

```ts
import { isEpisodicMemory } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function isEpisodicMemory(entity: unknown): entity is AgentEntity & { memoryType: 'episodic'; }
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L1068`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L1068)

<!-- END GENERATED -->
