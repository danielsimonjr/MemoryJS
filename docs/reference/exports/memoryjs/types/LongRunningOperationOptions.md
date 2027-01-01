[MemoryJS Reference](../../index.md) / [types](index.md) / LongRunningOperationOptions

# LongRunningOperationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1888`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1888)

**Usage**

```ts
interface LongRunningOperationOptions
```

Phase 9B: Options for long-running operations supporting progress and cancellation.

## Import

```ts
import type { LongRunningOperationOptions } from '@danielsimonjr/memoryjs';
```

## Details

- Used by operations that may take significant time and benefit from user feedback and interruptibility.

### TypeScript signatures

```ts
interface LongRunningOperationOptions
```

## Public Members

<a id="member-onprogress"></a>
- `onProgress?: ProgressCallback` — Progress callback for tracking operation progress. Called periodically with completion status.
<a id="member-signal"></a>
- `signal?: AbortSignal` — AbortSignal for cancellation support. When aborted, the operation will throw OperationCancelledError.
<a id="member-priority"></a>
- `priority?: TaskPriority` — Priority for queued operations (optional). Higher priority operations are processed first.

## Examples

**In[1]:=**
```ts
// Basic usage with progress tracking
const entities = await manager.createEntities(data, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
});

// With cancellation support
const controller = new AbortController();
const promise = manager.importGraph('json', data, 'merge', false, {
  signal: controller.signal,
  onProgress: (p) => updateProgressBar(p.percentage),
});
// Later: controller.abort();
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1888`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1888)

<!-- END GENERATED -->
