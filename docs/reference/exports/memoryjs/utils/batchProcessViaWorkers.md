[MemoryJS Reference](../../index.md) / [utils](index.md) / batchProcessViaWorkers

# batchProcessViaWorkers

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:346`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L346)

**Usage**

```ts
batchProcessViaWorkers(items, workerType, methodName, mapArgs, opts?)
```

Batch-process `items` by submitting one task per item to the named worker pool. Tasks share the manager's priority queue so a higher-priority batch elsewhere doesn't get blocked.

## Import

```ts
import { batchProcessViaWorkers } from '@danielsimonjr/memoryjs';
```

## Details

- This is the recommended pattern for agent-system batch operations that benefit from CPU parallelism (entropy filtering across many memories, pairwise similarity for contradiction detection, batch embedding when the provider is local + compute-bound, etc.). For small batches (≪ ~50 items) the serialisation overhead usually dominates the gain — benchmark before adopting.
- **Param:** items — input items, one per task
- **Param:** workerType — routing key for the pool
- **Param:** methodName — pool method name
- **Param:** mapArgs — turn each item into the positional args array for the worker
- **Param:** opts — priority / timeout / poolConfig
- **Returns:** Array of results in the same order as `items`. Rejects on the first task failure (does NOT cancel siblings — those are abandoned).

### TypeScript signatures

```ts
function batchProcessViaWorkers<T, R>(items: T[], workerType: string, methodName: string, mapArgs: (item: T, index: number) => unknown[], opts?: TaskSubmitOptions): Promise<R[]>
```

## Examples

**In[1]:=**
```ts
const distances = await batchProcessViaWorkers(
  names,                              // items: string[]
  'levenshtein',                      // workerType
  'levenshteinDistance',              // methodName
  (name) => [name, queryName],        // mapArgs
  { priority: TaskPriority.HIGH },
);
```
*Not executed during generation.*

## See Also

[`getWorkerTaskManager`](getWorkerTaskManager.md) · [`TaskHandle`](TaskHandle.md) · [`TaskSubmitOptions`](TaskSubmitOptions.md) · [`WorkerTaskManager`](WorkerTaskManager.md) · [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L346`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L346)

<!-- END GENERATED -->
