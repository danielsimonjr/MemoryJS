[MemoryJS Reference](../../index.md) / [types](index.md) / BatchOptions

# BatchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2028`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2028)

**Usage**

```ts
interface BatchOptions
```

Phase 10 Sprint 1: Options for batch transaction execution.

## Import

```ts
import type { BatchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BatchOptions
```

## Public Members

<a id="member-stoponerror"></a>
- `stopOnError?: boolean` — Stop executing on first error (default: true). If false, continues processing and collects all errors.
<a id="member-validatebeforeexecute"></a>
- `validateBeforeExecute?: boolean` — Validate all operations before executing any (default: true). Helps catch errors early before making any changes.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Cancels the batch while it waits for the storage write lock. A batch cancelled before it acquires the lock applies no operation. The signal has no effect after the lock is acquired: the batch then runs to completion so that it commits or fails as one unit.

## Examples

**In[1]:=**
```ts
const options: BatchOptions = {
  stopOnError: true,
  validateBeforeExecute: true
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2028`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2028)

<!-- END GENERATED -->
