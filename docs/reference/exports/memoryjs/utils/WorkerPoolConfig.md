[MemoryJS Reference](../../index.md) / [utils](index.md) / WorkerPoolConfig

# WorkerPoolConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/WorkerPoolManager.ts:35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerPoolManager.ts#L35)

**Usage**

```ts
interface WorkerPoolConfig
```

Options for a worker pool that the manager creates.

## Import

```ts
import type { WorkerPoolConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WorkerPoolConfig
```

## Public Members

<a id="member-maxworkers"></a>
- `maxWorkers?: number` — *Unverified: no doc comment*
<a id="member-workertype"></a>
- `workerType?: "thread" | "process"` — *Unverified: no doc comment*
<a id="member-workerpath"></a>
- `workerPath?: string` — *Unverified: no doc comment*
<a id="member-minparallelsize"></a>
- `minParallelSize?: number` — *Unverified: no doc comment*
<a id="member-defaulttimeout"></a>
- `defaultTimeout?: number` — *Unverified: no doc comment*

## See Also

[`ExtendedPoolStats`](ExtendedPoolStats.md) · [`getWorkerPoolManager`](getWorkerPoolManager.md) · [`PoolEventCallback`](PoolEventCallback.md) · [`WorkerPoolManager`](WorkerPoolManager.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerPoolManager.ts#L35`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerPoolManager.ts#L35)

<!-- END GENERATED -->
