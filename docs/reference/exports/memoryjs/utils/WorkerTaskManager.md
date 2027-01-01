[MemoryJS Reference](../../index.md) / [utils](index.md) / WorkerTaskManager

# WorkerTaskManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L118)

**Usage**

```ts
new WorkerTaskManager(opts?)
```

Unified worker + task manager.

## Import

```ts
import { WorkerTaskManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class WorkerTaskManager
new WorkerTaskManager(opts?: { concurrency?: number; defaultTimeout?: number; }): WorkerTaskManager
```

## Public Members

<a id="member-submit"></a>
- `submit<R>(workerType: string, methodName: string, args: unknown[], opts?: TaskSubmitOptions): Promise<R>` — Submit a task and await its result. Throws on failure / cancellation.
<a id="member-submitwithhandle"></a>
- `submitWithHandle<R>(workerType: string, methodName: string, args: unknown[], opts?: TaskSubmitOptions): TaskHandle<R>` — Submit a task and return a handle for cancellation + status polling.
<a id="member-getstats"></a>
- `getStats(): WorkerTaskManagerStats` — Aggregated stats across the queue + touched pools.
<a id="member-drain"></a>
- `drain(): Promise<TaskResult[]>` — Drain the queue (wait for all pending + running tasks) and return their results in completion order. Pool workers are NOT terminated — call `shutdown()` for that.
<a id="member-shutdown"></a>
- `shutdown(): Promise<void>` — Shut down the queue + the underlying WorkerPoolManager pools touched by this instance. Idempotent. Returns after every owned worker has exited.

## Examples

**In[1]:=**
```ts
const wtm = new WorkerTaskManager();

// One-shot async submit
const distance = await wtm.submit<number>(
  'levenshtein',
  'levenshteinDistance',
  ['kitten', 'sitting'],
  { priority: TaskPriority.HIGH, timeout: 5000 },
);

// Cancellable handle
const handle = wtm.submitWithHandle<number>(
  'levenshtein', 'levenshteinDistance', ['kitten', 'sitting'],
);
setTimeout(() => handle.cancel(), 100);
const dist = await handle.result;
```
*Not executed during generation.*

## See Also

[`batchProcessViaWorkers`](batchProcessViaWorkers.md) · [`getWorkerTaskManager`](getWorkerTaskManager.md) · [`TaskHandle`](TaskHandle.md) · [`TaskSubmitOptions`](TaskSubmitOptions.md) · [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L118)

<!-- END GENERATED -->
