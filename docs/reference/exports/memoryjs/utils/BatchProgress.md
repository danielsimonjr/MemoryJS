[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchProgress

# BatchProgress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L15)

**Usage**

```ts
interface BatchProgress
```

Progress information for batch processing.

## Import

```ts
import type { BatchProgress } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/utils/BatchProcessor.ts#L15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L15)

<!-- END GENERATED -->
