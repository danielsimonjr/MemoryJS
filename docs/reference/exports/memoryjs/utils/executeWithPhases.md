[MemoryJS Reference](../../index.md) / [utils](index.md) / executeWithPhases

# executeWithPhases

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/operationUtils.ts:127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L127)

**Usage**

```ts
executeWithPhases(phases, onProgress?, signal?)
```

Execute an operation with multiple distinct phases. Useful when an operation has multiple distinct phases with different weights.

## Import

```ts
import { executeWithPhases } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** phases - Array of phase definitions with weight and executor
- **Param:** onProgress - Optional progress callback
- **Param:** signal - Optional abort signal
- **Returns:** Array of results from each phase
- **Throws:** OperationCancelledError if cancelled during any phase

### TypeScript signatures

```ts
function executeWithPhases<T>(phases: PhaseDefinition<T>[], onProgress?: ProgressCallback, signal?: AbortSignal): Promise<T[]>
```

## Examples

**In[1]:=**
```ts
const [parseResult, processResult, saveResult] = await executeWithPhases([
  { name: 'parsing', weight: 20, execute: () => parseData() },
  { name: 'processing', weight: 60, execute: () => processEntities() },
  { name: 'saving', weight: 20, execute: () => saveResults() },
], options?.onProgress, options?.signal);
```
*Not executed during generation.*

## See Also

[`checkCancellation`](checkCancellation.md) · [`createProgress`](createProgress.md) · [`createProgressReporter`](createProgressReporter.md) · [`PhaseDefinition`](PhaseDefinition.md) · [`processBatchesWithProgress`](processBatchesWithProgress.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/operationUtils.ts#L127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/operationUtils.ts#L127)

<!-- END GENERATED -->
