[MemoryJS Reference](../../index.md) / [features](index.md) / setEntries

# setEntries

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:523`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L523)

**Usage**

```ts
setEntries(doc, edits)
```

Replaces the entries of several bullet lines in one pass, with the rules of setEntry. The result is parsed once, so the cost is linear in the document size.

## Import

```ts
import { setEntries } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** doc - Document to change. It is not modified.
- **Param:** edits - Edits; each index names a bullet line of `doc`. A repeated index uses the last edit.
- **Returns:** A new document.
- **Throws:** ValidationError when the document is not parseable, an index is not a bullet, or a text or metadata is invalid.

### TypeScript signatures

```ts
function setEntries(doc: AmrDocument, edits: readonly AmrEntryEdit[]): AmrDocument
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L523`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L523)

<!-- END GENERATED -->
