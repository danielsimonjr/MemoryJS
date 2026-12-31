[MemoryJS Reference](../../index.md) / [utils](index.md) / parallelLimit

# parallelLimit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:429`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L429)

**Usage**

```ts
parallelLimit(tasks, concurrency)
```

Execute async functions in parallel with a concurrency limit.

## Import

```ts
import { parallelLimit } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** tasks - Array of async functions to execute
- **Param:** concurrency - Maximum concurrent executions
- **Returns:** Array of results (successful results or errors)

## TypeScript Signatures

```ts
function parallelLimit<T>(tasks: Array<() => Promise<T>>, concurrency: number): Promise<Array<{ success: true; value: T; } | { success: false; error: Error; }>>
```

## Examples

**In[1]:=**
```ts
const tasks = urls.map(url => () => fetch(url));
const results = await parallelLimit(tasks, 5);
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L429`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L429)

<!-- END GENERATED -->
