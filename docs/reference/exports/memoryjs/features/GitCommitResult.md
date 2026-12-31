[MemoryJS Reference](../../index.md) / [features](index.md) / GitCommitResult

# GitCommitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L101)

**Usage**

```ts
type GitCommitResult
```

Result of {@link GitRunner.commitFiles}.

## Import

```ts
import type { GitCommitResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type GitCommitResult = { committed: false } | { committed: true; sha: string };
```

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitError`](AmrGitError.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCleanCheck`](GitCleanCheck.md) · [`GitRunner`](GitRunner.md) · [`GitRunnerConfig`](GitRunnerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L101`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L101)

<!-- END GENERATED -->
