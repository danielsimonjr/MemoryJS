[MemoryJS Reference](../../index.md) / [utils](index.md) / chunkArray

# chunkArray

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/BatchProcessor.ts:403`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L403)

**Usage**

```ts
chunkArray(array, size)
```

Chunk an array into smaller arrays of specified size.

## Import

```ts
import { chunkArray } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** array - Array to chunk
- **Param:** size - Size of each chunk
- **Returns:** Array of chunks

### TypeScript signatures

```ts
function chunkArray<T>(array: readonly T[], size: number): T[][]
```

## Examples

**In[1]:=**
```ts
const chunks = chunkArray([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]
```
*Not executed during generation.*

## See Also

[`BatchItemResult`](BatchItemResult.md) · [`BatchProcessor`](BatchProcessor.md) · [`BatchProcessorOptions`](BatchProcessorOptions.md) · [`BatchProcessResult`](BatchProcessResult.md) · [`BatchProgress`](BatchProgress.md) · [`BatchProgressCallback`](BatchProgressCallback.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/BatchProcessor.ts#L403`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/BatchProcessor.ts#L403)

<!-- END GENERATED -->
