[MemoryJS Reference](../../index.md) / [utils](index.md) / mapParallel

# mapParallel

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:477`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L477)

**Usage**

```ts
mapParallel(items, mapper, concurrency?)
```

Map over items in parallel with a concurrency limit.

## Import

```ts
import { mapParallel } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to map
- **Param:** mapper - Async mapping function
- **Param:** concurrency - Maximum concurrent operations (default: 4)
- **Returns:** Array of results (in order)

### TypeScript signatures

```ts
function mapParallel<TInput, TOutput>(items: TInput[], mapper: (item: TInput, index: number) => Promise<TOutput>, concurrency?: number): Promise<TOutput[]>
```

## Examples

**In[1]:=**
```ts
const results = await mapParallel(
  ids,
  async (id) => fetchUser(id),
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
- Source [`src/utils/BatchProcessor.ts#L477`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L477)

<!-- END GENERATED -->
