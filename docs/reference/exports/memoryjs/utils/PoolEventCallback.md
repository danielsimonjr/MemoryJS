[MemoryJS Reference](../../index.md) / [utils](index.md) / PoolEventCallback

# PoolEventCallback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/utils/WorkerPoolManager.ts:48`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerPoolManager.ts#L48)

**Usage**

```ts
type PoolEventCallback
```

Listener for pool lifecycle events.

## Import

```ts
import type { PoolEventCallback } from '@danielsimonjr/memoryjs';
```

## Details

- The manager passes the pool identifier, the event kind and optional event data, for example the error.

## TypeScript Signatures

```ts
type PoolEventCallback = (poolId: string, event: 'created' | 'shutdown' | 'error', data?: unknown) => void;
```

## See Also

[`ExtendedPoolStats`](ExtendedPoolStats.md) · [`getWorkerPoolManager`](getWorkerPoolManager.md) · [`WorkerPoolConfig`](WorkerPoolConfig.md) · [`WorkerPoolManager`](WorkerPoolManager.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerPoolManager.ts#L48`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerPoolManager.ts#L48)

<!-- END GENERATED -->
