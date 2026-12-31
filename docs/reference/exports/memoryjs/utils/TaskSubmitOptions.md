[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskSubmitOptions

# TaskSubmitOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L47)

**Usage**

```ts
interface TaskSubmitOptions
```

Options for a single task submission. `priority`/`timeout` flow to `TaskQueue`; `poolConfig` is applied if the named pool doesn't yet exist.

## Import

```ts
import type { TaskSubmitOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TaskSubmitOptions
```

## Public Members

<a id="member-priority"></a>
- `priority?: TaskPriority` — *Unverified: no doc comment*
<a id="member-timeout"></a>
- `timeout?: number` — Per-task timeout in milliseconds; falls back to `TaskQueue` default.
<a id="member-poolconfig"></a>
- `poolConfig?: WorkerPoolConfig` — Pool config applied only on first-time creation of the named pool.

## See Also

[`batchProcessViaWorkers`](batchProcessViaWorkers.md) · [`getWorkerTaskManager`](getWorkerTaskManager.md) · [`TaskHandle`](TaskHandle.md) · [`WorkerTaskManager`](WorkerTaskManager.md) · [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerTaskManager.ts#L47)

<!-- END GENERATED -->
