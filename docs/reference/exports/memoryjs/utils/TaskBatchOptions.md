[MemoryJS Reference](../../index.md) / [utils](index.md) / TaskBatchOptions

# TaskBatchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:98`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L98)

**Usage**

```ts
interface TaskBatchOptions
```

Batch processing options.

## Import

```ts
import type { TaskBatchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TaskBatchOptions
```

## Public Members

<a id="member-concurrency"></a>
- `concurrency?: number` — Maximum concurrent tasks (default: CPU count - 1)
<a id="member-timeout"></a>
- `timeout?: number` — Task timeout in milliseconds (default: 30000)
<a id="member-onprogress"></a>
- `onProgress?: ProgressCallback` — Progress callback
<a id="member-stoponerror"></a>
- `stopOnError?: boolean` — Whether to stop on first error (default: false)

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L98`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L98)

<!-- END GENERATED -->
