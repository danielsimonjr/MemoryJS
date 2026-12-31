[MemoryJS Reference](../../index.md) / [utils](index.md) / getWorkerTaskManager

# getWorkerTaskManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/WorkerTaskManager.ts:302`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L302)

**Usage**

```ts
getWorkerTaskManager()
```

Returns the shared default `WorkerTaskManager`.

## Import

```ts
import { getWorkerTaskManager } from '@danielsimonjr/memoryjs';
```

## Details

- The first call creates the instance. Later calls return the same instance.
- **Returns:** The shared manager.

## TypeScript Signatures

```ts
function getWorkerTaskManager(): WorkerTaskManager
```

## See Also

[`batchProcessViaWorkers`](batchProcessViaWorkers.md) · [`TaskHandle`](TaskHandle.md) · [`TaskSubmitOptions`](TaskSubmitOptions.md) · [`WorkerTaskManager`](WorkerTaskManager.md) · [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/WorkerTaskManager.ts#L302`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/WorkerTaskManager.ts#L302)

<!-- END GENERATED -->
