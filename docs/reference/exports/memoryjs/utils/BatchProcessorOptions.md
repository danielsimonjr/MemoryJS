[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchProcessorOptions

# BatchProcessorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L78)

**Usage**

```ts
interface BatchProcessorOptions
```

Options for batch processing.

## Import

```ts
import type { BatchProcessorOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BatchProcessorOptions
```

## Public Members

<a id="member-concurrency"></a>
- `concurrency?: number` — Number of items to process concurrently (default: 4)
<a id="member-batchsize"></a>
- `batchSize?: number` — Size of each batch for progress reporting (default: equals concurrency)
<a id="member-maxretries"></a>
- `maxRetries?: number` — Maximum retry attempts per item (default: 0 - no retries)
<a id="member-retrydelayms"></a>
- `retryDelayMs?: number` — Initial delay between retries in milliseconds (default: 1000)
<a id="member-retrybackoffmultiplier"></a>
- `retryBackoffMultiplier?: number` — Exponential backoff multiplier (default: 2)
<a id="member-maxretrydelayms"></a>
- `maxRetryDelayMs?: number` — Maximum retry delay in milliseconds (default: 30000)
<a id="member-continueonerror"></a>
- `continueOnError?: boolean` — Whether to continue processing on item failure (default: true)
<a id="member-onprogress"></a>
- `onProgress?: BatchProgressCallback` — Progress callback function
<a id="member-itemtimeoutms"></a>
- `itemTimeoutMs?: number` — Timeout per item in milliseconds (default: no timeout)
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal for cancellation

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md) · [`chunkArray`](chunkArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L78)

<!-- END GENERATED -->
