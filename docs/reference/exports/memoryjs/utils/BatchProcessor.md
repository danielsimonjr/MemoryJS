[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchProcessor

# BatchProcessor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L144)

**Usage**

```ts
new BatchProcessor(options?)
```

BatchProcessor - Generic batch processing with parallel execution

## Import

```ts
import { BatchProcessor } from '@danielsimonjr/memoryjs';
```

## Details

- Provides a flexible utility for processing arrays of items with:
- Configurable concurrency
- Automatic retry with exponential backoff
- Progress callbacks for monitoring
- Error collection without failing the entire batch
- Cancellation support via AbortSignal

### TypeScript signatures

```ts
class BatchProcessor<TInput, TOutput>
new BatchProcessor<TInput, TOutput>(options?: BatchProcessorOptions): BatchProcessor<TInput, TOutput>
```

## Public Members

<a id="member-process"></a>
- `process(items: TInput[], processor: (item: TInput, index: number) => Promise<TOutput>): Promise<BatchProcessResult<TOutput>>` — Process all items in batches with the specified processor function.
<a id="member-getoptions"></a>
- `getOptions(): BatchProcessorOptions` — Get the configured options.

## Examples

**In[1]:=**
```ts
const processor = new BatchProcessor<string, number>({
  concurrency: 4,
  maxRetries: 3,
  onProgress: (p) => console.log(`${p.percentage.toFixed(1)}% complete`),
});

const result = await processor.process(
  ['item1', 'item2', 'item3'],
  async (item) => {
    const response = await fetchData(item);
    return response.value;
  }
);

console.log(`Succeeded: ${result.succeeded}, Failed: ${result.failed}`);
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md) · [`chunkArray`](chunkArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L144)

<!-- END GENERATED -->
