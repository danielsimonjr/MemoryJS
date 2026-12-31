[MemoryJS Reference](../../index.md) / [agent](index.md) / isPartition

# isPartition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/SplitStrategies.ts:259`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/SplitStrategies.ts#L259)

**Usage**

```ts
isPartition(tasks, subsets)
```

Check that `subsets` is a partition of `tasks`: every task id appears exactly once, no subset is empty, and no id appears that is not a task.

## Import

```ts
import { isPartition } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** tasks - Source tasks
- **Param:** subsets - Candidate partition
- **Returns:** True when the subsets partition the tasks

## TypeScript Signatures

```ts
function isPartition(tasks: TaskRecord[], subsets: TaskSubset[]): boolean
```

## See Also

[`split`](split.md) · [`SplitContext`](SplitContext.md) · [`TaskSubset`](TaskSubset.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/SplitStrategies.ts#L259`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/SplitStrategies.ts#L259)

<!-- END GENERATED -->
