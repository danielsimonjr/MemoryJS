[MemoryJS Reference](../../index.md) / [features](index.md) / parseAmrDocument

# parseAmrDocument

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:350`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L350)

**Usage**

```ts
parseAmrDocument(text)
```

Parses an AMR Markdown file into physical lines. Front matter starts on line 1 with `---` and ends at the next `---` line. Trailing spaces are allowed on both lines. The YAML closer `...` is not supported.

## Import

```ts
import { parseAmrDocument } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - File content.
- **Returns:** The document model. Unedited lines render back byte for byte.

### TypeScript signatures

```ts
function parseAmrDocument(text: string): AmrDocument
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L350`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L350)

<!-- END GENERATED -->
