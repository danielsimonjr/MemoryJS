[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchItemResult

# BatchItemResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:42`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L42)

**Usage**

```ts
interface BatchItemResult
```

Result for a single item in the batch.

## Import

```ts
import type { BatchItemResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BatchItemResult<T>
```

## Public Members

<a id="member-index"></a>
- `index: number` — Index of the item in the original array
<a id="member-success"></a>
- `success: boolean` — Whether the processing succeeded
<a id="member-result"></a>
- `result?: T` — Result value if successful
<a id="member-error"></a>
- `error?: Error` — Error if failed
<a id="member-attempts"></a>
- `attempts: number` — Number of attempts made
<a id="member-durationms"></a>
- `durationMs: number` — Processing time in milliseconds

## See Also

[`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md) · [`chunkArray`](chunkArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L42`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/BatchProcessor.ts#L42)

<!-- END GENERATED -->
