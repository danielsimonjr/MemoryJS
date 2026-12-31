[MemoryJS Reference](../../index.md) / [features](index.md) / loadAmrContext

# loadAmrContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:451`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L451)

**Usage**

```ts
loadAmrContext(root, opts?)
```

Load `MEMORY.md` and the files that its bullet links reach, breadth first, into one labelled block. A `MEMORY.md` above `maxTotalBytes` is cut on a UTF-8 boundary and ends with the line `[truncated]`. When a budget is full, the loader reads no more files but still reports the unsafe links it sees.

## Import

```ts
import { loadAmrContext } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (absolute).
- **Param:** opts - Partial reader options.
- **Returns:** The data block, the file list, the truncation flag and the warnings.
- **Throws:** ValidationError when `MEMORY.md` is missing or cannot be read.

### TypeScript signatures

```ts
function loadAmrContext(root: string, opts?: Partial<AmrReaderOptions>): Promise<AmrContext>
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L451`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrReader.ts#L451)

<!-- END GENERATED -->
