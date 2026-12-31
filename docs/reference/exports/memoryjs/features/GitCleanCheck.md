[MemoryJS Reference](../../index.md) / [features](index.md) / GitCleanCheck

# GitCleanCheck

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L96)

**Usage**

```ts
type GitCleanCheck
```

Result of {@link GitRunner.checkClean}.

## Import

```ts
import type { GitCleanCheck } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type GitCleanCheck =
  | { ok: true }
  | { ok: false; code: 'not-root' | 'not-clean' | 'git-failed' };
```

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitError`](AmrGitError.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCommitResult`](GitCommitResult.md) · [`GitRunner`](GitRunner.md) · [`GitRunnerConfig`](GitRunnerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/GitRunner.ts#L96)

<!-- END GENERATED -->
