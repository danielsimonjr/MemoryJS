[MemoryJS Reference](../../index.md) / [types](index.md) / MemoryAcquisitionMethod

# MemoryAcquisitionMethod

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:223`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L223)

**Usage**

```ts
type MemoryAcquisitionMethod
```

How a memory was acquired.

## Import

```ts
import type { MemoryAcquisitionMethod } from '@danielsimonjr/memoryjs';
```

## Details

- observed: Directly perceived/received
- inferred: Derived through reasoning
- told: Communicated by another agent
- consolidated: Created by merging other memories

### TypeScript signatures

```ts
type MemoryAcquisitionMethod = 'observed' | 'inferred' | 'told' | 'consolidated';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L223`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L223)

<!-- END GENERATED -->
