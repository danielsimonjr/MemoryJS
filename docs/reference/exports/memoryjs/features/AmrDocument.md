[MemoryJS Reference](../../index.md) / [features](index.md) / AmrDocument

# AmrDocument

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:54`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L54)

**Usage**

```ts
interface AmrDocument
```

A parsed AMR document.

## Import

```ts
import type { AmrDocument } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrDocument
```

## Public Members

<a id="member-bom"></a>
- `bom: boolean` — True when the file starts with a byte order mark.
<a id="member-eol"></a>
- `eol: AmrEol` — First line terminator seen in the file; `\n` when there is none.
<a id="member-frontmatter"></a>
- `frontMatter?: string` — Raw front matter body, without the `---` lines. Absent when there is no front matter.
<a id="member-lines"></a>
- `lines: AmrLine[]` — One entry per physical line, front matter included.
<a id="member-parseable"></a>
- `parseable: boolean` — False when the file cannot be edited safely (an unterminated fence or front matter).
<a id="member-warnings"></a>
- `warnings: string[]` — Warnings found while parsing.

## See Also

[`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`AmrLineKind`](AmrLineKind.md) · [`extractLinks`](extractLinks.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L54`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L54)

<!-- END GENERATED -->
