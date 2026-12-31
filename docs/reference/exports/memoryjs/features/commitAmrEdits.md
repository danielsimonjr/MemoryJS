[MemoryJS Reference](../../index.md) / [features](index.md) / commitAmrEdits

# commitAmrEdits

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:627`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L627)

**Usage**

```ts
commitAmrEdits(root, opts)
```

Commit the hand edits of a repository in one commit. Every changed file (modified, added or untracked) must pass the guards of {@link writeAmrFiles}. One bad path refuses the whole commit and stages nothing. A deletion, a rename, a copy or an unmerged path refuses too. A file with a staged change and a later worktree change refuses with `not-clean`. A failed commit unstages the files, so a change staged before the call is not staged after the call. After `git add`, each staged entry is checked against the bytes that were scanned. An entry with the same blob id passes. Any other entry is read again with `git cat-file`, its size first, and scanned again. A symlink, a gitlink or a secret in the staged text refuses the commit, and the files are unstaged. Not covered: a process that writes the index between that check and `git commit`. An empty changed set is a no-op. The root must be the repository top.

## Import

```ts
import { commitAmrEdits } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root (the repository top).
- **Param:** opts - Runner and commit message.
- **Returns:** The commit result, or the refusal with the path of the first bad file.

## TypeScript Signatures

```ts
function commitAmrEdits(root: string, opts: AmrEditOptions): Promise<AmrBatchResult>
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L627`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L627)

<!-- END GENERATED -->
