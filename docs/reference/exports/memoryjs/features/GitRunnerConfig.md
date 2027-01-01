[MemoryJS Reference](../../index.md) / [features](index.md) / GitRunnerConfig

# GitRunnerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/GitRunner.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L21)

**Usage**

```ts
interface GitRunnerConfig
```

Settings of a GitRunner. Every field has one default in AMR_GIT_DEFAULTS.

## Import

```ts
import type { GitRunnerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GitRunnerConfig
```

## Public Members

<a id="member-gitbinary"></a>
- `gitBinary: string` — Git executable.
<a id="member-binaryargs"></a>
- `binaryArgs: string[]` — Arguments placed before every git call.
<a id="member-timeoutms"></a>
- `timeoutMs: number` — Kill time for one child, in milliseconds. A value above 2^31-1 gives the default.
<a id="member-killgracems"></a>
- `killGraceMs: number` — Longest wait for a killed process tree to exit, in milliseconds.
<a id="member-killattempts"></a>
- `killAttempts?: number` — Kill attempts after a timeout, each followed by `killGraceMs`, before the runner reports a live child.
<a id="member-commitprefix"></a>
- `commitPrefix: string` — Prefix added to every commit message.
<a id="member-env"></a>
- `env: Record<string, string>` — Environment variables added to the child after the `GIT_*` filter.
<a id="member-maxargchars"></a>
- `maxArgChars: number` — Largest sum of path lengths in one `add`, `restore` or `rm` call. Longer lists run in chunks.
<a id="member-spawn"></a>
- `spawn?: { (command: string, options?: SpawnOptionsWithoutStdio): ChildProcessWithoutNullStreams; (command: string, options: SpawnOptionsWithStdioTuple<StdioPipe, StdioPipe, StdioPipe>): ChildProcessByStdio...` — Function that starts a child process. Tests pass a fake.

## See Also

[`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AmrGitError`](AmrGitError.md) · [`AmrGitErrorCode`](AmrGitErrorCode.md) · [`GitCleanCheck`](GitCleanCheck.md) · [`GitCommitResult`](GitCommitResult.md) · [`GitRunner`](GitRunner.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/GitRunner.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/GitRunner.ts#L21)

<!-- END GENERATED -->
