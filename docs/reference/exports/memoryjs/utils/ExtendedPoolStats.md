[MemoryJS Reference](../../index.md) / [utils](index.md) / ExtendedPoolStats

# ExtendedPoolStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/WorkerPoolManager.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerPoolManager.ts#L24)

**Usage**

```ts
interface ExtendedPoolStats
```

Runtime statistics of a pool, with the execution totals that the manager records.

## Import

```ts
import type { ExtendedPoolStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExtendedPoolStats
```

## Public Members

<a id="member-poolid"></a>
- `poolId: string` — *Unverified: no doc comment*
<a id="member-createdat"></a>
- `createdAt: number` — *Unverified: no doc comment*
<a id="member-totaltasksexecuted"></a>
- `totalTasksExecuted: number` — *Unverified: no doc comment*
<a id="member-totalexecutiontime"></a>
- `totalExecutionTime: number` — *Unverified: no doc comment*
<a id="member-averageexecutiontime"></a>
- `averageExecutionTime: number` — *Unverified: no doc comment*
<a id="member-totalworkers"></a>
- `totalWorkers: number` — *Unverified: no doc comment*
<a id="member-busyworkers"></a>
- `busyWorkers: number` — *Unverified: no doc comment*
<a id="member-idleworkers"></a>
- `idleWorkers: number` — *Unverified: no doc comment*
<a id="member-pendingtasks"></a>
- `pendingTasks: number` — *Unverified: no doc comment*
<a id="member-activetasks"></a>
- `activeTasks: number` — *Unverified: no doc comment*

## See Also

[`getWorkerPoolManager`](getWorkerPoolManager.md) · [`PoolEventCallback`](PoolEventCallback.md) · [`WorkerPoolConfig`](WorkerPoolConfig.md) · [`WorkerPoolManager`](WorkerPoolManager.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerPoolManager.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerPoolManager.ts#L24)

<!-- END GENERATED -->
