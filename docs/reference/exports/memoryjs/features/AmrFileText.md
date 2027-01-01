[MemoryJS Reference](../../index.md) / [features](index.md) / AmrFileText

# AmrFileText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:470`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L470)

**Usage**

```ts
interface AmrFileText
```

One file of a batch write.

## Import

```ts
import type { AmrFileText } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrFileText
```

## Public Members

<a id="member-path"></a>
- `path: string` — Repo-relative path with `/`. It must end in `.md`.
<a id="member-text"></a>
- `text: string` — New file text (UTF-8).

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrWriteOptions`](AmrWriteOptions.md) · [`AmrWriteReason`](AmrWriteReason.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L470`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L470)

<!-- END GENERATED -->
