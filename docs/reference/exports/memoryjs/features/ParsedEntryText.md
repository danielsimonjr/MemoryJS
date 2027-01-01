[MemoryJS Reference](../../index.md) / [features](index.md) / ParsedEntryText

# ParsedEntryText

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L70)

**Usage**

```ts
interface ParsedEntryText
```

Result of reading the metadata and escapes of one entry text.

## Import

```ts
import type { ParsedEntryText } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ParsedEntryText
```

## Public Members

<a id="member-text"></a>
- `text: string` — Entry text with escapes decoded and metadata removed.
<a id="member-meta"></a>
- `meta: Record<string, string[]>` — Metadata; repeated keys keep document order.
<a id="member-warnings"></a>
- `warnings: string[]` — Warnings, for example a malformed metadata group.

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L70)

<!-- END GENERATED -->
