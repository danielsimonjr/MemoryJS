[MemoryJS Reference](../../index.md) / [utils](index.md) / createProgressReporter

# createProgressReporter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L51)

**Usage**

```ts
createProgressReporter(callback?, throttleMs?)
```

Create a throttled progress reporter to avoid excessive callback invocations. Returns undefined if no callback is provided.

## Import

```ts
import { createProgressReporter } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** callback - Optional progress callback to throttle
- **Param:** throttleMs - Minimum time between callbacks (default: 100ms)
- **Returns:** Throttled callback or undefined

### TypeScript signatures

```ts
function createProgressReporter(callback?: ProgressCallback, throttleMs?: number): ProgressCallback | undefined
```

## Examples

**In[1]:=**
```ts
const reportProgress = createProgressReporter(options?.onProgress, 50);
for (let i = 0; i < total; i++) {
  reportProgress?.({ completed: i, total, percentage: (i / total) * 100 });
}
```
*Not executed during generation.*

## See Also

[`checkCancellation`](checkCancellation.md) · [`createProgress`](createProgress.md) · [`executeWithPhases`](executeWithPhases.md) · [`PhaseDefinition`](PhaseDefinition.md) · [`processBatchesWithProgress`](processBatchesWithProgress.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L51)

<!-- END GENERATED -->
