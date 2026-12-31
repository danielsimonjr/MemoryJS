[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchProgress

# BatchProgress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:15`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L15)

**Usage**

```ts
interface BatchProgress
```

Progress information for batch processing.

## Import

```ts
import type { BatchProgress } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BatchProgress
```

## Public Members

<a id="member-completed"></a>
- `completed: number` — Number of items completed (successfully or failed)
<a id="member-total"></a>
- `total: number` — Total number of items to process
<a id="member-percentage"></a>
- `percentage: number` — Completion percentage (0-100)
<a id="member-succeeded"></a>
- `succeeded: number` — Number of successful items
<a id="member-failed"></a>
- `failed: number` — Number of failed items
<a id="member-currentitem"></a>
- `currentItem?: unknown` — Current item being processed (if applicable)
<a id="member-batchindex"></a>
- `batchIndex: number` — Current batch index
<a id="member-totalbatches"></a>
- `totalBatches: number` — Total number of batches

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgressCallback`](BatchProgressCallback.md) · [`chunkArray`](chunkArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L15`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L15)

<!-- END GENERATED -->
