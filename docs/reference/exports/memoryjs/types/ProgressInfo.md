[MemoryJS Reference](../../index.md) / [types](index.md) / ProgressInfo

# ProgressInfo

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/progress.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L13)

**Usage**

```ts
interface ProgressInfo
```

Progress information for batch operations.

## Import

```ts
import type { ProgressInfo } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProgressInfo
```

## Public Members

<a id="member-current"></a>
- `current: number` — Current item index (0-based)
<a id="member-total"></a>
- `total: number` — Total number of items
<a id="member-percentage"></a>
- `percentage: number` — Percentage complete (0-100)
<a id="member-message"></a>
- `message: string` — Human-readable progress message
<a id="member-phase"></a>
- `phase?: string` — Current phase of operation (for multi-phase operations)
<a id="member-currentitem"></a>
- `currentItem?: string` — Name/identifier of current item being processed
<a id="member-estimatedremainingms"></a>
- `estimatedRemainingMs?: number` — Estimated time remaining in milliseconds
<a id="member-startedat"></a>
- `startedAt?: string` — Start time of operation (ISO 8601)
<a id="member-cancellable"></a>
- `cancellable?: boolean` — Whether operation can be cancelled

## See Also

[`createDetailedProgressReporter`](createDetailedProgressReporter.md) · [`createProgressInfo`](createProgressInfo.md) · [`createThrottledProgress`](createThrottledProgress.md) · [`ProgressInfoCallback`](ProgressInfoCallback.md) · [`ProgressOptions`](ProgressOptions.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/progress.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/progress.ts#L13)

<!-- END GENERATED -->
