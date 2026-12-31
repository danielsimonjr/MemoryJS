[MemoryJS Reference](../../index.md) / [features](index.md) / readAmrFile

# readAmrFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrReader.ts:406`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L406)

**Usage**

```ts
readAmrFile(root, relPath, opts)
```

Read one file below `root`. The path must pass the segment rules of {@link checkAmrLink}. A symlink or junction never leaves the root, and no path below `.git` or an `ignore` name is read. No fs error escapes: it becomes a reason.

## Import

```ts
import { readAmrFile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (absolute).
- **Param:** relPath - Path below the root, with `/`.
- **Param:** opts - Partial reader options; `maxFileBytes` and `ignore` apply.
- **Returns:** The file text, or why it was refused.

## TypeScript Signatures

```ts
function readAmrFile(root: string, relPath: string, opts?: Partial<AmrReaderOptions>): Promise<AmrReadResult>
```

## See Also

[`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AmrCheckOptions`](AmrCheckOptions.md) · [`AmrCheckReport`](AmrCheckReport.md) · [`AmrContext`](AmrContext.md) · [`AmrIssue`](AmrIssue.md) · [`AmrIssueCode`](AmrIssueCode.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrReader.ts#L406`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrReader.ts#L406)

<!-- END GENERATED -->
