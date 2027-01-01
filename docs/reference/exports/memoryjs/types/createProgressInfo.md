[MemoryJS Reference](../../index.md) / [types](index.md) / createProgressInfo

# createProgressInfo

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/types/progress.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L56)

**Usage**

```ts
createProgressInfo(current, total, options?)
```

Helper to create progress info.

## Import

```ts
import { createProgressInfo } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function createProgressInfo(current: number, total: number, options?: { phase?: string; currentItem?: string; message?: string; startedAt?: Date; cancellable?: boolean; }): ProgressInfo
```

## See Also

[`createDetailedProgressReporter`](createDetailedProgressReporter.md) · [`createThrottledProgress`](createThrottledProgress.md) · [`ProgressInfo`](ProgressInfo.md) · [`ProgressInfoCallback`](ProgressInfoCallback.md) · [`ProgressOptions`](ProgressOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L56)

<!-- END GENERATED -->
