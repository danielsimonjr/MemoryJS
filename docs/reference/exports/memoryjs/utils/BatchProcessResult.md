[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchProcessResult

# BatchProcessResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L60)

**Usage**

```ts
interface BatchProcessResult
```

Overall result of batch processing.

## Import

```ts
import type { BatchProcessResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BatchProcessResult<T>
```

## Public Members

<a id="member-results"></a>
- `results: BatchItemResult<T>[]` — Results for each item
<a id="member-succeeded"></a>
- `succeeded: number` — Number of successful items
<a id="member-failed"></a>
- `failed: number` — Number of failed items
<a id="member-totaltimems"></a>
- `totalTimeMs: number` — Total processing time in milliseconds
<a id="member-allsucceeded"></a>
- `allSucceeded: boolean` — Whether all items succeeded
<a id="member-errors"></a>
- `errors: Map<number, Error>` — Errors encountered (indexed by item position)

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md) · [`chunkArray`](chunkArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L60)

<!-- END GENERATED -->
