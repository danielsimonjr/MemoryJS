[MemoryJS Reference](../../index.md) / [types](index.md) / createThrottledProgress

# createThrottledProgress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/progress.ts:97`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L97)

**Usage**

```ts
createThrottledProgress(callback, intervalMs?)
```

Throttle progress callbacks to avoid overwhelming consumers.

## Import

```ts
import { createThrottledProgress } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function createThrottledProgress(callback: ProgressInfoCallback, intervalMs?: number): ProgressInfoCallback
```

## See Also

[`createDetailedProgressReporter`](createDetailedProgressReporter.md) · [`createProgressInfo`](createProgressInfo.md) · [`ProgressInfo`](ProgressInfo.md) · [`ProgressInfoCallback`](ProgressInfoCallback.md) · [`ProgressOptions`](ProgressOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L97`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L97)

<!-- END GENERATED -->
