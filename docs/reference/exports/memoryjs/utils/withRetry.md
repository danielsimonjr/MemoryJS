[MemoryJS Reference](../../index.md) / [utils](index.md) / withRetry

# withRetry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/taskScheduler.ts:551`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/taskScheduler.ts#L551)

**Usage**

```ts
withRetry(fn, options)
```

Retry a function with exponential backoff.

## Import

```ts
import { withRetry } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** fn - Function to retry
- **Param:** options - Retry options
- **Returns:** Result of the function

## TypeScript Signatures

```ts
function withRetry<T>(fn: () => T | Promise<T>, options?: { maxRetries?: number; baseDelay?: number; maxDelay?: number; onRetry?: (error: Error, attempt: number) => void; }): Promise<T>
```

## Examples

**In[1]:=**
```ts
const result = await withRetry(
  () => fetchData(),
  { maxRetries: 3, baseDelay: 1000 }
);
```
*Not executed during generation.*

## See Also

[`batchProcess`](batchProcess.md) · [`debounce`](debounce.md) · [`QueueStats`](QueueStats.md) · [`rateLimitedProcess`](rateLimitedProcess.md) · [`Task`](Task.md) · [`TaskBatchOptions`](TaskBatchOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/taskScheduler.ts#L551`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/taskScheduler.ts#L551)

<!-- END GENERATED -->
