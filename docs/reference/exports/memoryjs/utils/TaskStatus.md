[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskStatus

# TaskStatus

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** enum · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L47)

**Usage**

```ts
enum TaskStatus
```

Task status in the queue.

## Import

```ts
import { TaskStatus } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
enum TaskStatus { PENDING = 'pending', RUNNING = 'running', COMPLETED = 'completed', FAILED = 'failed', CANCELLED = 'cancelled' }
```

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L47)

<!-- END GENERATED -->
