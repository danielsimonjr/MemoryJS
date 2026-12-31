[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskHandle

# TaskHandle

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L65)

**Usage**

```ts
interface TaskHandle
```

Handle returned by `submitWithHandle`. The `result` promise settles when the task finishes; `cancel()` performs two-tier cancellation:

## Import

```ts
import type { TaskHandle } from '@danielsimonjr/memoryjs';
```

## Details

- If still pending in the queue: evict cleanly. Returns `true`.   - If already dispatched: propagate to the underlying     `WorkerpoolPromise.cancel()` so the running worker rejects with     `CancellationError`. Returns `true` if the workerpool promise was     still pending at the moment of cancel; `false` if it already settled.

## TypeScript Signatures

```ts
interface TaskHandle<R>
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-result"></a>
- `result: Promise<R>` — *Unverified: no doc comment*
<a id="member-cancel"></a>
- `cancel(): boolean` — *Unverified: no doc comment*
<a id="member-status"></a>
- `status(): TaskStatus` — *Unverified: no doc comment*

## See Also

[`batchProcessViaWorkers`](batchProcessViaWorkers.md) · [`getWorkerTaskManager`](getWorkerTaskManager.md) · [`TaskSubmitOptions`](TaskSubmitOptions.md) · [`WorkerTaskManager`](WorkerTaskManager.md) · [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L65)

<!-- END GENERATED -->
