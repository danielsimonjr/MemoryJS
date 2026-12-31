[MemoryJS Reference](../../index.md) / [utils](index.md) / parallelMap

# parallelMap

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/parallelUtils.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/parallelUtils.ts#L71)

**Usage**

```ts
parallelMap(items, fn, _chunkSize?)
```

Map items in parallel using workerpool.

## Import

```ts
import { parallelMap } from '@danielsimonjr/memoryjs';
```

## Details

- Splits the array into chunks and processes each chunk in a worker thread. Falls back to single-threaded for small arrays (< MIN_PARALLEL_SIZE).
- **Note:** The mapping function must be serializable (no closures, external variables). Due to ESM/worker thread compatibility issues, this may fall back to single-threaded execution in some environments (e.g., vitest test runner).
- **Param:** items - Array of items to map
- **Param:** fn - Mapping function (must be serializable)
- **Param:** _chunkSize - Ignored. The function runs on the main thread. The parameter stays for API compatibility.
- **Returns:** Promise resolving to array of mapped results

### TypeScript signatures

```ts
function parallelMap<T, R>(items: T[], fn: (item: T) => R | Promise<R>, _chunkSize?: number): Promise<R[]>
```

## Examples

**In[1]:=**
```ts
// Map numbers to their squares
const numbers = [1, 2, 3, 4, 5];
const squared = await parallelMap(numbers, (n: number) => n * n);
// Result: [1, 4, 9, 16, 25]
```
*Not executed during generation.*

## See Also

[`getPoolStats`](getPoolStats.md) · [`parallelFilter`](parallelFilter.md) · [`shutdownParallelUtils`](shutdownParallelUtils.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/parallelUtils.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/parallelUtils.ts#L71)

<!-- END GENERATED -->
