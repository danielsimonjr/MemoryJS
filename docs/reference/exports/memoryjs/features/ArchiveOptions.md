[MemoryJS Reference](../../index.md) / [features](index.md) / ArchiveOptions

# ArchiveOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ArchiveManager.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L47)

**Usage**

```ts
interface ArchiveOptions
```

Options for archive operations. Phase 9B: Extended with LongRunningOperationOptions.

## Import

```ts
import type { ArchiveOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ArchiveOptions
```

## Public Members

<a id="member-dryrun"></a>
- `dryRun?: boolean` — Dry run mode - preview without making changes
<a id="member-savetofile"></a>
- `saveToFile?: boolean` — Whether to save archived entities to a compressed file (default: true)
<a id="member-onprogress"></a>
- `onProgress?: ProgressCallback` — Progress callback for tracking operation progress. Called periodically with completion status.
<a id="member-signal"></a>
- `signal?: AbortSignal` — AbortSignal for cancellation support. When aborted, the operation will throw OperationCancelledError.
<a id="member-priority"></a>
- `priority?: TaskPriority` — Priority for queued operations (optional). Higher priority operations are processed first.

## See Also

[`ArchiveCriteria`](ArchiveCriteria.md) · [`ArchiveManager`](ArchiveManager.md) · [`ArchiveResult`](ArchiveResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ArchiveManager.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L47)

<!-- END GENERATED -->
