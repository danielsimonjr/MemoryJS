[MemoryJS Reference](../../index.md) / [features](index.md) / writeAmrFiles

# writeAmrFiles

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:497`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L497)

**Usage**

```ts
writeAmrFiles(root, files, opts)
```

Write several AMR files and commit them together, with one commit. The guards are those of {@link writeAmrFile}. Every file is checked and planned before the first rename. A failure after a rename restores every file this call touched and unstages them. After `git add`, each staged entry is checked against the scanned bytes, as {@link commitAmrEdits} does. The restore checks the folder of each file again before the restore writes or removes anything.

## Import

```ts
import { writeAmrFiles } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (the repository top). The root must be the runner root.
- **Param:** files - Files to write. An empty list writes nothing and commits nothing.
- **Param:** opts - Runner, commit message and optional secret patterns.
- **Returns:** The commit result, or the refusal or failure reason with the path of the file.

## TypeScript Signatures

```ts
function writeAmrFiles(root: string, files: AmrFileText[], opts: AmrWriteOptions): Promise<AmrBatchResult>
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L497`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L497)

<!-- END GENERATED -->
