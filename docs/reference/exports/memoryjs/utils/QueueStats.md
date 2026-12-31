[MemoryJS Reference](../../index.md) / [utils](index.md) / QueueStats

# QueueStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L112)

**Usage**

```ts
interface QueueStats
```

Task queue statistics.

## Import

```ts
import type { QueueStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueueStats
```

## Public Members

<a id="member-pending"></a>
- `pending: number` — Number of pending tasks
<a id="member-running"></a>
- `running: number` — Number of running tasks
<a id="member-completed"></a>
- `completed: number` — Number of completed tasks
<a id="member-failed"></a>
- `failed: number` — Number of failed tasks
<a id="member-averageexecutiontime"></a>
- `averageExecutionTime: number` — Average execution time in milliseconds
<a id="member-totalprocessed"></a>
- `totalProcessed: number` — Total tasks processed

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L112)

<!-- END GENERATED -->
