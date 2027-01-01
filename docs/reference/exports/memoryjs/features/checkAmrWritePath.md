[MemoryJS Reference](../../index.md) / [features](index.md) / checkAmrWritePath

# checkAmrWritePath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrWriter.ts:173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L173)

**Usage**

```ts
checkAmrWritePath(root, relPath)
```

Check where one file would go, without a write: the segment spelling, the confinement of the deepest existing ancestor, the ignored names and the type of the existing target. The check reads the file system and never changes the file system.

## Import

```ts
import { checkAmrWritePath } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** root - Memory root.
- **Param:** relPath - Repo-relative path with `/`.
- **Returns:** The refusal reason, or null when the writer accepts the place.

### TypeScript signatures

```ts
function checkAmrWritePath(root: string, relPath: string): Promise<AmrWriteReason | null>
```

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrEditOptions`](AmrEditOptions.md) · [`AmrFileRefusal`](AmrFileRefusal.md) · [`AmrFileText`](AmrFileText.md) · [`AmrWriteOptions`](AmrWriteOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrWriter.ts#L173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrWriter.ts#L173)

<!-- END GENERATED -->
