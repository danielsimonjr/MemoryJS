[MemoryJS Reference](../../index.md) / [utils](index.md) / getPoolStats

# getPoolStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/parallelUtils.ts:132`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/parallelUtils.ts#L132)

**Usage**

```ts
getPoolStats()
```

Get statistics about the worker pool.

## Import

```ts
import { getPoolStats } from '@danielsimonjr/memoryjs';
```

## Details

- **Returns:** Pool statistics or null if pool is not initialized

## TypeScript Signatures

```ts
function getPoolStats(): { totalWorkers: number; busyWorkers: number; idleWorkers: number; pendingTasks: number; activeTasks: number; } | null
```

## See Also

[`parallelFilter`](parallelFilter.md) · [`parallelMap`](parallelMap.md) · [`shutdownParallelUtils`](shutdownParallelUtils.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/parallelUtils.ts#L132`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/parallelUtils.ts#L132)

<!-- END GENERATED -->
