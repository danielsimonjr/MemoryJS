[MemoryJS Reference](../../index.md) / [agent](index.md) / split

# split

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/SplitStrategies.ts:311`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L311)

**Usage**

```ts
split(name, tasks, ctx?)
```

Partition tasks with a named strategy.

## Import

```ts
import { split } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** name - Strategy name; `auto` picks the most balanced of the four concrete strategies
- **Param:** tasks - Tasks to partition
- **Param:** ctx - Optional evidence for failure-mode, skill and insight-based choices
- **Returns:** A partition of `tasks` (empty when `tasks` is empty)
- **Throws:** Error when two tasks share an identifier

### TypeScript signatures

```ts
function split(name: SplitStrategyName, tasks: TaskRecord[], ctx?: SplitContext): Promise<TaskSubset[]>
```

## See Also

[`isPartition`](isPartition.md) · [`SplitContext`](SplitContext.md) · [`TaskSubset`](TaskSubset.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/SplitStrategies.ts#L311`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/SplitStrategies.ts#L311)

<!-- END GENERATED -->
