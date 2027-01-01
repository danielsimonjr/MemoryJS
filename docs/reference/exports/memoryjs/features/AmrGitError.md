[MemoryJS Reference](../../index.md) / [features](index.md) / AmrGitError

# AmrGitError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L69)

**Usage**

```ts
new AmrGitError(code, message)
```

Error of the git runner. The message never holds an absolute path.

## Import

```ts
import { AmrGitError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AmrGitError
new AmrGitError(code: AmrGitErrorCode, message: string): AmrGitError
```

## Public Members

<a id="member-code"></a>
- `readonly code: AmrGitErrorCode` — Short code that tells the failure apart.

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCleanCheck`](GitCleanCheck.md) · [`GitCommitResult`](GitCommitResult.md) · [`GitRunner`](GitRunner.md) · [`GitRunnerConfig`](GitRunnerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L69)

<!-- END GENERATED -->
