[MemoryJS Reference](../../index.md) / [types](index.md) / createDetailedProgressReporter

# createDetailedProgressReporter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/progress.ts:150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L150)

**Usage**

```ts
createDetailedProgressReporter(total, callback?, options?)
```

Create a detailed progress reporter with automatic throttling. Returns an object with report/complete/cancel methods. (Note: utils/operationUtils.ts exports a simpler createProgressReporter function)

## Import

```ts
import { createDetailedProgressReporter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function createDetailedProgressReporter(total: number, callback?: ProgressInfoCallback, options?: { intervalMs?: number; phase?: string; cancellable?: boolean; }): { report: (current: number, item?: string) => void; complete: () => void; cancel: () => void; }
```

## See Also

[`createProgressInfo`](createProgressInfo.md) · [`createThrottledProgress`](createThrottledProgress.md) · [`ProgressInfo`](ProgressInfo.md) · [`ProgressInfoCallback`](ProgressInfoCallback.md) · [`ProgressOptions`](ProgressOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L150)

<!-- END GENERATED -->
