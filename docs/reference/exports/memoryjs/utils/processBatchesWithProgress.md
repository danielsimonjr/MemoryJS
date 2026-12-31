[MemoryJS Reference](../../index.md) / [utils](index.md) / processBatchesWithProgress

# processBatchesWithProgress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:195`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L195)

**Usage**

```ts
processBatchesWithProgress(items, batchSize, processBatch, onProgress?, signal?, operationName?)
```

Execute an operation in batches with progress tracking and cancellation support.

## Import

```ts
import { processBatchesWithProgress } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to process
- **Param:** batchSize - Size of each batch
- **Param:** processBatch - Function to process each batch
- **Param:** onProgress - Optional progress callback
- **Param:** signal - Optional abort signal
- **Param:** operationName - Optional operation name for cancellation error
- **Returns:** Array of results from all batches

### TypeScript signatures

```ts
function processBatchesWithProgress<T, R>(items: T[], batchSize: number, processBatch: (batch: T[], batchIndex: number) => Promise<R>, onProgress?: ProgressCallback, signal?: AbortSignal, operationName?: string): Promise<R[]>
```

## Examples

**In[1]:=**
```ts
const results = await processBatchesWithProgress(
  entities,
  100,
  async (batch) => {
    for (const entity of batch) {
      await saveEntity(entity);
    }
    return batch.length;
  },
  options?.onProgress,
  options?.signal,
  'createEntities'
);
```
*Not executed during generation.*

## See Also

[`checkCancellation`](checkCancellation.md) · [`createProgress`](createProgress.md) · [`createProgressReporter`](createProgressReporter.md) · [`executeWithPhases`](executeWithPhases.md) · [`PhaseDefinition`](PhaseDefinition.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L195`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L195)

<!-- END GENERATED -->
