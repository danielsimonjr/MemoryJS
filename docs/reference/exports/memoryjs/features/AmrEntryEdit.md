[MemoryJS Reference](../../index.md) / [features](index.md) / AmrEntryEdit

# AmrEntryEdit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:484`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L484)

**Usage**

```ts
interface AmrEntryEdit
```

One entry edit for {@link setEntries}.

## Import

```ts
import type { AmrEntryEdit } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/features/amr/AmrCodec.ts#L484`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L484)

<!-- END GENERATED -->
