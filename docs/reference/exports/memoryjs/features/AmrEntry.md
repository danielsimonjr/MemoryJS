[MemoryJS Reference](../../index.md) / [features](index.md) / AmrEntry

# AmrEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L24)

**Usage**

```ts
interface AmrEntry
```

Parsed content of a bullet entry.

## Import

```ts
import type { AmrEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrEntry
```

## Public Members

<a id="member-text"></a>
- `text: string` — Entry text without metadata groups and without the task prefix.
<a id="member-meta"></a>
- `meta: Record<string, string[]>` — Metadata; repeated keys keep document order.
<a id="member-links"></a>
- `links: string[]` — Wiki link targets found in `text`.
<a id="member-task"></a>
- `task?: " " | "x"` — Task state from a `[ ] ` or `[x] ` prefix.
<a id="member-warnings"></a>
- `warnings: string[]` — Warnings from the metadata parser.

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md) · [`extractLinks`](extractLinks.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L24)

<!-- END GENERATED -->
