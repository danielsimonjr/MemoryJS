[MemoryJS Reference](../../index.md) / [features](index.md) / writeAmrFile

# writeAmrFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:338`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L338)

**Usage**

```ts
writeAmrFile(root, relPath, text, opts)
```

Write one AMR file, check it for secrets, and commit it alone. It is a batch of one file through {@link writeAmrFiles}, so both writers share one write and restore path. The tree must be clean. A failure before the rename changes no file. A failure after the rename restores the previous state and the index. Calls for the same root run one at a time in this process; a second process that holds the index lock gives `git-failed` and the restore.

## Import

```ts
import { writeAmrFile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (the repository top). The root must be the runner root.
- **Param:** relPath - Repo-relative path with `/`. It must end in `.md`.
- **Param:** text - New file text (UTF-8).
- **Param:** opts - Runner, commit message and optional secret patterns.
- **Returns:** The commit result, or the refusal or failure reason with the secret hits.

## TypeScript Signatures

```ts
function writeAmrFile(root: string, relPath: string, text: string, opts: AmrWriteOptions): Promise<AmrWriteResult>
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L338`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L338)

<!-- END GENERATED -->
