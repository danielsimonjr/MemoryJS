[MemoryJS Reference](../../index.md) / [utils](index.md) / parallelFilter

# parallelFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/parallelUtils.ts:109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/parallelUtils.ts#L109)

**Usage**

```ts
parallelFilter(items, predicate, _chunkSize?)
```

Filter items in parallel using workerpool.

## Import

```ts
import { parallelFilter } from '@danielsimonjr/memoryjs';
```

## Details

- Splits the array into chunks and processes each chunk in a worker thread. Falls back to single-threaded for small arrays (< MIN_PARALLEL_SIZE).
- **Note:** The predicate function must be serializable (no closures, external variables). Due to ESM/worker thread compatibility issues, this may fall back to single-threaded execution in some environments (e.g., vitest test runner).
- **Param:** items - Array of items to filter
- **Param:** predicate - Filter predicate (must be serializable)
- **Param:** _chunkSize - Ignored. The function runs on the main thread. The parameter stays for API compatibility.
- **Returns:** Promise resolving to filtered array

### TypeScript signatures

```ts
function parallelFilter<T>(items: T[], predicate: (item: T) => boolean | Promise<boolean>, _chunkSize?: number): Promise<T[]>
```

## Examples

**In[1]:=**
```ts
// Filter even numbers
const numbers = [1, 2, 3, 4, 5, 6];
const evens = await parallelFilter(numbers, (n: number) => n % 2 === 0);
// Result: [2, 4, 6]
```
*Not executed during generation.*

## See Also

[`getPoolStats`](getPoolStats.md) · [`parallelMap`](parallelMap.md) · [`shutdownParallelUtils`](shutdownParallelUtils.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/parallelUtils.ts#L109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/parallelUtils.ts#L109)

<!-- END GENERATED -->
