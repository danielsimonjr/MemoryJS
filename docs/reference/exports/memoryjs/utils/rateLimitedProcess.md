[MemoryJS Reference](../../index.md) / [utils](index.md) / rateLimitedProcess

# rateLimitedProcess

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:510`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/taskScheduler.ts#L510)

**Usage**

```ts
rateLimitedProcess(items, fn, rateLimit)
```

Execute tasks with rate limiting.

## Import

```ts
import { rateLimitedProcess } from '@danielsimonjr/memoryjs';
```

## Details

- Ensures tasks don't exceed a specified rate (tasks per second).
- **Param:** items - Items to process
- **Param:** fn - Processing function
- **Param:** rateLimit - Maximum tasks per second
- **Returns:** Array of results

## TypeScript Signatures

```ts
function rateLimitedProcess<T, R>(items: T[], fn: (item: T) => R | Promise<R>, rateLimit: number): Promise<R[]>
```

## Examples

**In[1]:=**
```ts
// Process max 10 items per second
const results = await rateLimitedProcess(
  items,
  (item) => processItem(item),
  10
);
```
*Not executed during generation.*

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md) · [`TaskQueue`](TaskQueue.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L510`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/taskScheduler.ts#L510)

<!-- END GENERATED -->
