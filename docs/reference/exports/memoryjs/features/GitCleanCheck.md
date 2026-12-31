[MemoryJS Reference](../../index.md) / [features](index.md) / GitCleanCheck

# GitCleanCheck

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L96)

**Usage**

```ts
type GitCleanCheck
```

Result of GitRunner.checkClean.

## Import

```ts
import type { GitCleanCheck } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/features/amr/GitRunner.ts#L96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L96)

<!-- END GENERATED -->
