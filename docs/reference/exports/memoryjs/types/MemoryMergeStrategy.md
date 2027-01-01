[MemoryJS Reference](../../index.md) / [types](index.md) / MemoryMergeStrategy

# MemoryMergeStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2166`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2166)

**Usage**

```ts
type MemoryMergeStrategy
```

Strategy for merging duplicate memories.

## Import

```ts
import type { MemoryMergeStrategy } from '@danielsimonjr/memoryjs';
```

## Details

- newest: Keep the most recently modified entity
- strongest: Keep entity with highest confidence * confirmations
- merge_observations: Combine all observations into first entity

### TypeScript signatures

```ts
type MemoryMergeStrategy = 'newest' | 'strongest' | 'merge_observations';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2166`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2166)

<!-- END GENERATED -->
