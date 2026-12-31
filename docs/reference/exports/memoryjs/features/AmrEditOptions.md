[MemoryJS Reference](../../index.md) / [features](index.md) / AmrEditOptions

# AmrEditOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:602`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L602)

**Usage**

```ts
interface AmrEditOptions
```

Options of commitAmrEdits.

## Import

```ts
import type { AmrEditOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrEditOptions
```

## Public Members

<a id="member-runner"></a>
- `runner: GitRunner` — Runner for the repository. The runner root must be the repository top.
<a id="member-message"></a>
- `message: string` — Commit message. The runner adds its prefix.

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md) · [`AmrWriteReason`](AmrWriteReason.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L602`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L602)

<!-- END GENERATED -->
