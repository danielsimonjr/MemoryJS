[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskResult

# TaskResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L76)

**Usage**

```ts
interface TaskResult
```

Task result after execution.

## Import

```ts
import type { TaskResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TaskResult<R = unknown>
```

## Public Members

<a id="member-id"></a>
- `id: string` — Task identifier
<a id="member-status"></a>
- `status: TaskStatus` — Task status
<a id="member-result"></a>
- `result?: R` — Result if successful
<a id="member-error"></a>
- `error?: Error` — Error if failed
<a id="member-duration"></a>
- `duration: number` — Execution duration in milliseconds
<a id="member-startedat"></a>
- `startedAt: number` — Start timestamp
<a id="member-completedat"></a>
- `completedAt: number` — End timestamp

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L76)

<!-- END GENERATED -->
