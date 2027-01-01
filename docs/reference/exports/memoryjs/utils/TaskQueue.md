[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskQueue

# TaskQueue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:165`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L165)

**Usage**

```ts
new TaskQueue(options?)
```

Priority Task Queue with advanced scheduling.

## Import

```ts
import { TaskQueue } from '@danielsimonjr/memoryjs';
```

## Details

- Features:
- Priority-based execution (CRITICAL > HIGH > NORMAL > LOW)
- Configurable concurrency limits
- Progress tracking
- Graceful error handling
- Task cancellation

### TypeScript signatures

```ts
class TaskQueue
new TaskQueue(options?: { concurrency?: number; timeout?: number; useWorkerPool?: boolean; }): TaskQueue
```

## Public Members

<a id="member-enqueue"></a>
- `enqueue<T, R>(task: Task<T, R>): Promise<TaskResult<R>>` — Add a task to the queue.
<a id="member-cancel"></a>
- `cancel(taskId: string): boolean` — Cancel a pending task.
<a id="member-drain"></a>
- `drain(): Promise<TaskResult[]>` — Wait for all tasks to complete.
<a id="member-getstats"></a>
- `getStats(): QueueStats` — Get queue statistics.
<a id="member-clearcompleted"></a>
- `clearCompleted(): void` — Clear all completed results.
<a id="member-shutdown"></a>
- `shutdown(): Promise<void>` — Shutdown the task queue and release resources.

## Examples

**In[1]:=**
```ts
const queue = new TaskQueue({ concurrency: 4 });

// Add tasks with different priorities
queue.enqueue({
  id: 'task1',
  priority: TaskPriority.HIGH,
  fn: (x: number) => x * 2,
  input: 5,
});

// Process all tasks
const results = await queue.processAll();
```
*Not executed during generation.*

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L165`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L165)

<!-- END GENERATED -->
