[MemoryJS Reference](../../index.md) / [utils](index.md) / processWithRetry

# processWithRetry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:380`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L380)

**Usage**

```ts
processWithRetry(items, processor, maxRetries?, onProgress?)
```

Process items with automatic retry on failure (convenience function).

## Import

```ts
import { processWithRetry } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to process
- **Param:** processor - Async function to process each item
- **Param:** maxRetries - Maximum retry attempts (default: 3)
- **Param:** onProgress - Optional progress callback
- **Returns:** Batch processing result

### TypeScript signatures

```ts
function processWithRetry<TInput, TOutput>(items: TInput[], processor: (item: TInput, index: number) => Promise<TOutput>, maxRetries?: number, onProgress?: BatchProgressCallback): Promise<BatchProcessResult<TOutput>>
```

## Examples

**In[1]:=**
```ts
const result = await processWithRetry(
  items,
  async (item) => unreliableOperation(item),
  3,
  (p) => console.log(`${p.percentage}%`)
);
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L380`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L380)

<!-- END GENERATED -->
