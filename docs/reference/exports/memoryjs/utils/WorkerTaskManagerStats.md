[MemoryJS Reference](../../index.md) / [utils](index.md) / WorkerTaskManagerStats

# WorkerTaskManagerStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L82)

**Usage**

```ts
interface WorkerTaskManagerStats
```

Aggregated stats across the priority queue + all worker pools the manager has touched.

## Import

```ts
import type { WorkerTaskManagerStats } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WorkerTaskManagerStats
```

## Public Members

<a id="member-queue"></a>
- `queue: QueueStats` — *Unverified: no doc comment*
<a id="member-pools"></a>
- `pools: { poolId: string; workers: number; activeTasks: number; pendingTasks: number; totalTasksExecuted: number; }[]` — *Unverified: no doc comment*

## See Also

[`batchProcessViaWorkers`](batchProcessViaWorkers.md) · [`getWorkerTaskManager`](getWorkerTaskManager.md) · [`TaskHandle`](TaskHandle.md) · [`TaskSubmitOptions`](TaskSubmitOptions.md) · [`WorkerTaskManager`](WorkerTaskManager.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L82)

<!-- END GENERATED -->
