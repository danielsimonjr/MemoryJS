[MemoryJS Reference](../../index.md) / [features](index.md) / GitRunResult

# GitRunResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L86)

**Usage**

```ts
interface GitRunResult
```

Result of one git child.

## Import

```ts
import type { GitRunResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GitRunResult
```

## Public Members

<a id="member-code"></a>
- `code: number` — Exit code. `-1` when the child ends by a signal.
<a id="member-stdout"></a>
- `stdout: string` — Standard output, UTF-8.
<a id="member-stderr"></a>
- `stderr: string` — Standard error, UTF-8.

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitError`](AmrGitError.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCleanCheck`](GitCleanCheck.md) · [`GitCommitResult`](GitCommitResult.md) · [`GitRunner`](GitRunner.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L86)

<!-- END GENERATED -->
