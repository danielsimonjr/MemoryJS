[MemoryJS Reference](../../index.md) / [types](index.md) / ProgressCallback

# ProgressCallback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/task-scheduler.ts:28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/task-scheduler.ts#L28)

**Usage**

```ts
type ProgressCallback
```

Progress callback for batch operations.

## Import

```ts
import type { ProgressCallback } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type ProgressCallback = (progress: {
  completed: number;
  total: number;
  percentage: number;
  currentTaskId?: string;
}) => void;
```

## See Also

[`TaskPriority`](TaskPriority.md) · [`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/task-scheduler.ts#L28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/task-scheduler.ts#L28)

<!-- END GENERATED -->
