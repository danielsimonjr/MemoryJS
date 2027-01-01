[MemoryJS Reference](../../index.md) / [types](index.md) / ProgressInfoCallback

# ProgressInfoCallback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/progress.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L39)

**Usage**

```ts
type ProgressInfoCallback
```

Callback for receiving detailed progress updates. Uses ProgressInfo for rich progress information. (Note: utils/taskScheduler.ts exports a simpler ProgressInfoCallback type)

## Import

```ts
import type { ProgressInfoCallback } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ProgressInfoCallback = (progress: ProgressInfo) => void;
```

## See Also

[`createDetailedProgressReporter`](createDetailedProgressReporter.md) · [`createProgressInfo`](createProgressInfo.md) · [`createThrottledProgress`](createThrottledProgress.md) · [`ProgressInfo`](ProgressInfo.md) · [`ProgressOptions`](ProgressOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L39)

<!-- END GENERATED -->
