[MemoryJS Reference](../../index.md) / [features](index.md) / setEntry

# setEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:505`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L505)

**Usage**

```ts
setEntry(doc, index, text, meta)
```

Replaces the entry on one bullet line. The new entry keeps the indent characters, the marker, the whitespace after the marker and the task prefix. The function removes the continuation lines of that entry. The result is parsed again, so its entries and warnings match the new text.

## Import

```ts
import { setEntry } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** doc - Document to change. It is not modified.
- **Param:** index - Index of the bullet line in `doc.lines`.
- **Param:** text - New entry text without metadata.
- **Param:** meta - New metadata. The result holds a copy.
- **Returns:** A new document.
- **Throws:** ValidationError when the document is not parseable, line `index` is not a bullet, or the text or metadata is invalid.

### TypeScript signatures

```ts
function setEntry(doc: AmrDocument, index: number, text: string, meta: Record<string, string[]>): AmrDocument
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L505`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L505)

<!-- END GENERATED -->
