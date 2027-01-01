[MemoryJS Reference](../../index.md) / [utils](index.md) / WorkerPoolManager

# WorkerPoolManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/WorkerPoolManager.ts:67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerPoolManager.ts#L67)

**Usage**

```ts
new WorkerPoolManager()
```

Centralized management of named worker pools with lifecycle and statistics tracking.

## Import

```ts
import { WorkerPoolManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class WorkerPoolManager
new WorkerPoolManager(): WorkerPoolManager
```

## Public Members

<a id="member-static-getinstance"></a>
- `static getInstance(): WorkerPoolManager` — Get the singleton instance.
<a id="member-static-resetinstance"></a>
- `static resetInstance(): void` — Reset the singleton instance (for testing).
<a id="member-static-getdefaultconfig"></a>
- `static getDefaultConfig(): Required<WorkerPoolConfig>` — Get the default configuration values.
<a id="member-static-getcpucount"></a>
- `static getCpuCount(): number` — Get the CPU count available for workers.
<a id="member-getpool"></a>
- `getPool(poolId: string, config?: WorkerPoolConfig): Pool` — Get or create a named worker pool.
<a id="member-createpool"></a>
- `createPool(poolId: string, config?: WorkerPoolConfig): Pool` — Create a new worker pool. Throws if poolId already exists.
<a id="member-haspool"></a>
- `hasPool(poolId: string): boolean` — Check if a pool exists.
<a id="member-getpoolconfig"></a>
- `getPoolConfig(poolId: string): WorkerPoolConfig | undefined` — Get pool configuration.
<a id="member-getpoolstats"></a>
- `getPoolStats(poolId: string): ExtendedPoolStats | undefined` — Get extended statistics for a pool.
<a id="member-getallpoolstats"></a>
- `getAllPoolStats(): Map<string, ExtendedPoolStats>` — Get statistics for all pools.
<a id="member-recordtaskexecution"></a>
- `recordTaskExecution(poolId: string, executionTimeMs: number): void` — Record task execution for statistics tracking.
<a id="member-executetask"></a>
- `executeTask<T>(poolId: string, method: string | ((...args: unknown[]) => T), args?: unknown[], timeout?: number): Promise<T>` — Execute a task with automatic statistics tracking.
<a id="member-shutdownpool"></a>
- `shutdownPool(poolId: string, force?: boolean): Promise<void>` — Shutdown a specific pool.
<a id="member-shutdownall"></a>
- `shutdownAll(force?: boolean): Promise<void>` — Shutdown all pools.
<a id="member-onevent"></a>
- `onEvent(callback: PoolEventCallback): () => void` — Register an event callback. Returns unsubscribe function.
<a id="member-poolcount"></a>
- `poolCount: number` — Get the number of active pools.
<a id="member-getpoolids"></a>
- `getPoolIds(): string[]` — Get all pool IDs.
<a id="member-shoulduseparallel"></a>
- `shouldUseParallel(poolId: string, size: number): boolean` — Check if data size meets minimum parallel threshold.

## See Also

[`ExtendedPoolStats`](ExtendedPoolStats.md) · [`getWorkerPoolManager`](getWorkerPoolManager.md) · [`PoolEventCallback`](PoolEventCallback.md) · [`WorkerPoolConfig`](WorkerPoolConfig.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerPoolManager.ts#L67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/WorkerPoolManager.ts#L67)

<!-- END GENERATED -->
