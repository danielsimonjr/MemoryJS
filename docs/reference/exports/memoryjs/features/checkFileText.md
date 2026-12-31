[MemoryJS Reference](../../index.md) / [features](index.md) / checkFileText

# checkFileText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:373`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L373)

**Usage**

```ts
checkFileText(relPath, text, message, patternsOpt)
```

Check one file and its commit message: path rules, size and secret scan. It writes nothing and reads nothing. The writers and the export use it.

## Import

```ts
import { checkFileText } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relPath - Repo-relative path with `/`.
- **Param:** text - New file text.
- **Param:** message - Commit message, scanned for secrets too.
- **Param:** patternsOpt - Secret patterns, or undefined to load the configured ones.
- **Returns:** The refusal, or null when the file may be written.

### TypeScript signatures

```ts
function checkFileText(relPath: string, text: string, message: string, patternsOpt: readonly SecretPattern[] | undefined): AmrFileRefusal | null
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L373`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L373)

<!-- END GENERATED -->
