[MemoryJS Reference](../../index.md) / [features](index.md) / AmrBatchResult

# AmrBatchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:482`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L482)

**Usage**

```ts
type AmrBatchResult
```

Result of {@link writeAmrFiles}. A refusal of one file names that file in `path`. A refusal of the repository (root, clean tree, git) has no `path`. `left` lists the files that a restore could not put back, because their folder moved.

## Import

```ts
import type { AmrBatchResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type AmrBatchResult =
  | { ok: true; committed: boolean; sha?: string }
  | { ok: false; reason: AmrWriteReason; path?: string; hits?: SecretHit[]; left?: string[] };
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md) · [`AmrWriteReason`](AmrWriteReason.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L482`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L482)

<!-- END GENERATED -->
