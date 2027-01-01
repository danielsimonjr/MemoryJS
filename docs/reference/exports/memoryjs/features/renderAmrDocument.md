[MemoryJS Reference](../../index.md) / [features](index.md) / renderAmrDocument

# renderAmrDocument

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:479`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L479)

**Usage**

```ts
renderAmrDocument(doc)
```

Renders a document back to file text.

## Import

```ts
import { renderAmrDocument } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** doc - Document from parseAmrDocument or setEntry.
- **Returns:** File content with its byte order mark and line terminators.

### TypeScript signatures

```ts
function renderAmrDocument(doc: AmrDocument): string
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L479`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L479)

<!-- END GENERATED -->
