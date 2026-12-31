[MemoryJS Reference](../../index.md) / [types](index.md) / MemoryMergeStrategy

# MemoryMergeStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2166`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2166)

**Usage**

```ts
type MemoryMergeStrategy
```

Strategy for merging duplicate memories. - newest: Keep the most recently modified entity - strongest: Keep entity with highest confidence * confirmations - merge_observations: Combine all observations into first entity

## Import

```ts
import type { MemoryMergeStrategy } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type MemoryMergeStrategy = 'newest' | 'strongest' | 'merge_observations';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2166`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2166)

<!-- END GENERATED -->
