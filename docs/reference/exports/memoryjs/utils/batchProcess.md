[MemoryJS Reference](../../index.md) / [utils](index.md) / batchProcess

# batchProcess

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:429`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L429)

**Usage**

```ts
batchProcess(items, fn, options?)
```

Process items in parallel batches with progress tracking.

## Import

```ts
import { batchProcess } from '@danielsimonjr/memoryjs';
```

## Details

- Unlike parallelMap, this provides:
- Progress callbacks
- Configurable concurrency
- Error handling options
- Task-level timeouts
- **Param:** items - Array of items to process
- **Param:** fn - Processing function (must be serializable)
- **Param:** options - Batch processing options
- **Returns:** Array of results (or errors if stopOnError is false)

### TypeScript signatures

```ts
function batchProcess<T, R>(items: T[], fn: (item: T) => R | Promise<R>, options?: TaskBatchOptions): Promise<Array<{ success: true; result: R; } | { success: false; error: Error; }>>
```

## Examples

**In[1]:=**
```ts
const results = await batchProcess(
  urls,
  (url: string) => fetch(url).then(r => r.json()),
  {
    concurrency: 5,
    timeout: 10000,
    onProgress: ({ completed, total, percentage }) => {
      console.log(`Progress: ${percentage.toFixed(1)}%`);
    },
  }
);
```
*Not executed during generation.*

## See Also

[`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L429`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/taskScheduler.ts#L429)

<!-- END GENERATED -->
