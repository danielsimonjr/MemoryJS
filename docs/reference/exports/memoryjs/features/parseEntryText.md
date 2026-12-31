[MemoryJS Reference](../../index.md) / [features](index.md) / parseEntryText

# parseEntryText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:224`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L224)

**Usage**

```ts
parseEntryText(text)
```

Reads the metadata groups and escapes of one entry text. Groups are read right to left while they are consecutive. A group is metadata only when every key and value passes the rules that formatEntryText applies. A malformed group stays in the text.

## Import

```ts
import { parseEntryText } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Entry text as stored in the file.
- **Returns:** Entry text, metadata and warnings.

### TypeScript signatures

```ts
function parseEntryText(text: string): ParsedEntryText
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L224`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L224)

<!-- END GENERATED -->
