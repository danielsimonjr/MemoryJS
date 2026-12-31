[MemoryJS Reference](../../index.md) / [utils](index.md) / createProgress

# createProgress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L83)

**Usage**

```ts
createProgress(completed, total, currentTaskId?)
```

Create a progress object for reporting.

## Import

```ts
import { createProgress } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** completed - Number of completed items
- **Param:** total - Total number of items
- **Param:** currentTaskId - Optional current task identifier
- **Returns:** Progress object suitable for ProgressCallback

### TypeScript signatures

```ts
function createProgress(completed: number, total: number, currentTaskId?: string): { completed: number; total: number; percentage: number; currentTaskId?: string; }
```

## Examples

**In[1]:=**
```ts
reportProgress?.(createProgress(50, 100, 'processing entities'));
// { completed: 50, total: 100, percentage: 50, currentTaskId: 'processing entities' }
```
*Not executed during generation.*

## See Also

[`checkCancellation`](checkCancellation.md) · [`createProgressReporter`](createProgressReporter.md) · [`executeWithPhases`](executeWithPhases.md) · [`PhaseDefinition`](PhaseDefinition.md) · [`processBatchesWithProgress`](processBatchesWithProgress.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L83)

<!-- END GENERATED -->
