[MemoryJS Reference](../../index.md) / [types](index.md) / AccessPattern

# AccessPattern

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:204`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L204)

**Usage**

```ts
type AccessPattern
```

Classification of memory access frequency. Used for decay calculations and retrieval ranking.

## Import

```ts
import type { AccessPattern } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type AccessPattern = 'frequent' | 'occasional' | 'rare';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md) · [`AgentRole`](AgentRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L204`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L204)

<!-- END GENERATED -->
