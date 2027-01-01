[MemoryJS Reference](../../index.md) / [features](index.md) / AmrEntryEdit

# AmrEntryEdit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L484)

**Usage**

```ts
interface AmrEntryEdit
```

One entry edit for setEntries.

## Import

```ts
import type { AmrEntryEdit } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrEntryEdit
```

## Public Members

<a id="member-index"></a>
- `index: number` — Index of the bullet line in `doc.lines`.
<a id="member-text"></a>
- `text: string` — New entry text without metadata.
<a id="member-meta"></a>
- `meta: Record<string, string[]>` — New metadata. The result holds a copy.

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md) · [`extractLinks`](extractLinks.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L484)

<!-- END GENERATED -->
