[MemoryJS Reference](../../index.md) / [utils](index.md) / filterParallel

# filterParallel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:518`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L518)

**Usage**

```ts
filterParallel(items, predicate, concurrency?)
```

Filter items in parallel with a concurrency limit.

## Import

```ts
import { filterParallel } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to filter
- **Param:** predicate - Async predicate function
- **Param:** concurrency - Maximum concurrent operations (default: 4)
- **Returns:** Filtered array (in order)

### TypeScript signatures

```ts
function filterParallel<T>(items: T[], predicate: (item: T, index: number) => Promise<boolean>, concurrency?: number): Promise<T[]>
```

## Examples

**In[1]:=**
```ts
const validItems = await filterParallel(
  items,
  async (item) => validateItem(item),
  10
);
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L518`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L518)

<!-- END GENERATED -->
