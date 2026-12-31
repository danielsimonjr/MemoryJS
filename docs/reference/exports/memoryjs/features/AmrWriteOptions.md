[MemoryJS Reference](../../index.md) / [features](index.md) / AmrWriteOptions

# AmrWriteOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L50)

**Usage**

```ts
interface AmrWriteOptions
```

Options of {@link writeAmrFile}.

## Import

```ts
import type { AmrWriteOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrWriteOptions
```

## Public Members

<a id="member-runner"></a>
- `runner: GitRunner` — Runner for the repository that holds the root. Its root must be the same folder.
<a id="member-message"></a>
- `message: string` — Commit message. The runner adds its prefix.
<a id="member-patterns"></a>
- `patterns?: readonly SecretPattern[]` — Secret patterns. Without it, the patterns come from {@link loadSecretPatterns}.

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteReason`](AmrWriteReason.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L50)

<!-- END GENERATED -->
