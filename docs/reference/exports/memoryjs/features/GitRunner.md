[MemoryJS Reference](../../index.md) / [features](index.md) / GitRunner

# GitRunner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:219`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L219)

**Usage**

```ts
new GitRunner(root, config)
```

Runs the allow-listed git commands of one repository root.

## Import

```ts
import { GitRunner } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class GitRunner
new GitRunner(root: string, config?: Partial<GitRunnerConfig>): GitRunner
```

## Public Members

<a id="member-config"></a>
- `readonly config: Required<GitRunnerConfig>` — Settings in use, after the defaults are merged.
<a id="member-root"></a>
- `readonly root: string` — Absolute path that every git call uses as its working folder.
<a id="member-run"></a>
- `run(args: readonly string[]): Promise<GitRunResult>` — Run one allow-listed git command. It never rejects for a non-zero exit code.
<a id="member-checkclean"></a>
- `checkClean(): Promise<GitCleanCheck>` — Check that the root is the top of its repository and that the tree is clean. The root check runs first. A run error becomes `git-failed`; this method never rejects.
<a id="member-checkcleanwithgitdir"></a>
- `checkCleanWithGitDir(): Promise<{ ok: true; gitDir: string; } | Extract<GitCleanCheck, { ok: false; }>>` — Run {@link GitRunner.checkClean} and resolve the git directory with the same `rev-parse` call, so a write needs one git process less than `checkClean` followed by `gitDir`. A root path with a line break gives `git-failed`, because the two answers share one output.
<a id="member-gitdir"></a>
- `gitDir(): Promise<string>` — Resolve the git directory. A linked worktree has a `.git` file, so this asks git.
<a id="member-head"></a>
- `head(): Promise<string | null>` — Read the commit that HEAD names.
<a id="member-unstage"></a>
- `unstage(paths: string[]): Promise<void>` — Remove paths from the index and keep the files. Before the first commit `restore --staged` cannot run, so this uses `rm --cached` then.
<a id="member-stagedfiles"></a>
- `stagedFiles(paths: string[]): Promise<StagedFile[]>` — List the index entries of paths (`git ls-files -s`), split into chunks like `add`.
<a id="member-blobsize"></a>
- `blobSize(oid: string): Promise<number>` — Read the size of a blob (`git cat-file -s`).
<a id="member-blobtext"></a>
- `blobText(oid: string): Promise<string>` — Read the text of a blob (`git cat-file blob`), decoded as UTF-8. Check the size with {@link GitRunner.blobSize} first.
<a id="member-commitfiles"></a>
- `commitFiles(paths: string[], message: string, verify?: StagedVerifier): Promise<GitCommitResult>` — Stage the paths, check the staged set, and commit it. An empty staged set is a no-op. Every staged path must be in `paths`. A staged path outside `paths` refuses the commit. Every staged entry must be stage 0, mode `100644` or `100755`, else the commit is refused with `stage-mismatch` (a symlink or a gitlink). Then `verify`, when given, gets the staged entries; a throw stops the commit. A failed commit or a refusal leaves the paths staged: the caller unstages them. A commit that times out is checked after its process tree is dead. When HEAD moved and the index is empty, the commit landed and this resolves with it.

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitError`](AmrGitError.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCleanCheck`](GitCleanCheck.md) · [`GitCommitResult`](GitCommitResult.md) · [`GitRunnerConfig`](GitRunnerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L219`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L219)

<!-- END GENERATED -->
