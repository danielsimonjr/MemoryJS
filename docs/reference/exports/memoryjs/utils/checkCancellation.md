[MemoryJS Reference](../../index.md) / [utils](index.md) / checkCancellation

# checkCancellation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L29)

**Usage**

```ts
checkCancellation(signal?, operation?)
```

Check if an operation has been cancelled via AbortSignal. Throws OperationCancelledError if the signal is aborted.

## Import

```ts
import { checkCancellation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** signal - Optional AbortSignal to check
- **Param:** operation - Optional operation name for error message
- **Throws:** OperationCancelledError if signal is aborted

### TypeScript signatures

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
- Source [`src/utils/operationUtils.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L29)

<!-- END GENERATED -->
