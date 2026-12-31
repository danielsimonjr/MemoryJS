[MemoryJS Reference](../../index.md) / [features](index.md) / AmrWriteReason

# AmrWriteReason

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:21`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L21)

**Usage**

```ts
type AmrWriteReason
```

Why a write is refused or fails.

## Import

```ts
import type { AmrWriteReason } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type AmrWriteReason =
  | 'invalid-path'
  | 'not-markdown'
  | 'too-large'
  | 'excluded'
  | 'outside-root'
  | 'secret'
  | 'bad-patterns'
  | 'not-clean'
  | 'not-root'
  | 'stage-mismatch'
  | 'git-failed'
  | 'git-alive'
  | 'io-error';
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L21`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrWriter.ts#L21)

<!-- END GENERATED -->
