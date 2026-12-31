[MemoryJS Reference](../../index.md) / [utils](index.md) / checkCancellation

# checkCancellation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/operationUtils.ts#L29)

**Usage**

```ts
checkCancellation(signal, operation)
```

Check if an operation has been cancelled via AbortSignal. Throws OperationCancelledError if the signal is aborted.

## Import

```ts
import { checkCancellation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** signal - Optional AbortSignal to check
- **Param:** operation - Optional operation name for error message

## TypeScript Signatures

```ts
function checkCancellation(signal?: AbortSignal, operation?: string): void
```

## Examples

**In[1]:=**
```ts
for (const item of items) {
  checkCancellation(options?.signal, 'batch processing');
  await processItem(item);
}
```
*Not executed during generation.*

## See Also

[`createProgress`](createProgress.md) · [`createProgressReporter`](createProgressReporter.md) · [`executeWithPhases`](executeWithPhases.md) · [`PhaseDefinition`](PhaseDefinition.md) · [`processBatchesWithProgress`](processBatchesWithProgress.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/operationUtils.ts#L29)

<!-- END GENERATED -->
