[MemoryJS Reference](../../index.md) / [features](index.md) / extractLinks

# extractLinks

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:312`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L312)

**Usage**

```ts
extractLinks(text)
```

Lists wiki link targets. Code spans are skipped. A link target is the text before `|` and before `#`, trimmed. Empty targets are dropped.

## Import

```ts
import { extractLinks } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Entry or document text.
- **Returns:** Link targets in document order.

### TypeScript signatures

```ts
function extractLinks(text: string): string[]
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L312`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L312)

<!-- END GENERATED -->
