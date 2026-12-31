[MemoryJS Reference](../../index.md) / [utils](index.md) / Task

# Task

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L58)

**Usage**

```ts
interface Task
```

Task definition for the queue.

## Import

```ts
import type { Task } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface Task<T = unknown, R = unknown>
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique task identifier
<a id="member-priority"></a>
- `priority: TaskPriority` — Task priority
<a id="member-fn"></a>
- `fn: (input: T) => R` — Function to execute (must be serializable)
<a id="member-input"></a>
- `input: T` — Input data for the function
<a id="member-timeout"></a>
- `timeout?: number` — Optional timeout in milliseconds
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Optional task metadata

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`TaskBatchOptions`](TaskBatchOptions.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L58)

<!-- END GENERATED -->
