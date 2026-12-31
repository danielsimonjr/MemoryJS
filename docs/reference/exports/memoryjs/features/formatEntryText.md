[MemoryJS Reference](../../index.md) / [features](index.md) / formatEntryText

# formatEntryText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:275`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L275)

**Usage**

```ts
formatEntryText(text, meta)
```

Escapes entry text and writes metadata as one trailing group.

## Import

```ts
import { formatEntryText } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Entry text without metadata. It must have no line separator and no edge whitespace.
- **Param:** meta - Metadata; keys keep insertion order, repeats are written as repeated pairs.
- **Returns:** The entry text as stored in the file.

## TypeScript Signatures

```ts
function formatEntryText(text: string, meta: Record<string, string[]>): string
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L275`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L275)

<!-- END GENERATED -->
