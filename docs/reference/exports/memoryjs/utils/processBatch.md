[MemoryJS Reference](../../index.md) / [utils](index.md) / processBatch

# processBatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:350`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L350)

**Usage**

```ts
processBatch(items, processor, options?)
```

Process items in parallel batches (convenience function).

## Import

```ts
import { processBatch } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to process
- **Param:** processor - Async function to process each item
- **Param:** options - Batch processing options
- **Returns:** Batch processing result

### TypeScript signatures

```ts
function processBatch<TInput, TOutput>(items: TInput[], processor: (item: TInput, index: number) => Promise<TOutput>, options?: BatchProcessorOptions): Promise<BatchProcessResult<TOutput>>
```

## Examples

**In[1]:=**
```ts
const result = await processBatch(
  urls,
  async (url) => fetch(url).then(r => r.json()),
  { concurrency: 5, maxRetries: 2 }
);
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L350`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L350)

<!-- END GENERATED -->
