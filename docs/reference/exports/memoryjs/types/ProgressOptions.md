[MemoryJS Reference](../../index.md) / [types](index.md) / ProgressOptions

# ProgressOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/progress.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L44)

**Usage**

```ts
interface ProgressOptions
```

Options for operations that support progress reporting.

## Import

```ts
import type { ProgressOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProgressOptions
```

## Public Members

<a id="member-onprogress"></a>
- `onProgress?: ProgressInfoCallback` — Callback to receive progress updates
<a id="member-progressinterval"></a>
- `progressInterval?: number` — Minimum interval between progress callbacks (ms)
<a id="member-signal"></a>
- `signal?: AbortSignal` — Cancellation token

## See Also

[`createDetailedProgressReporter`](createDetailedProgressReporter.md) · [`createProgressInfo`](createProgressInfo.md) · [`createThrottledProgress`](createThrottledProgress.md) · [`ProgressInfo`](ProgressInfo.md) · [`ProgressInfoCallback`](ProgressInfoCallback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L44)

<!-- END GENERATED -->
