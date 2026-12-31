[MemoryJS Reference](../../index.md) / [features](index.md) / AmrLine

# AmrLine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L38)

**Usage**

```ts
interface AmrLine
```

One physical line of an AMR document.

## Import

```ts
import type { AmrLine } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrLine
```

## Public Members

<a id="member-kind"></a>
- `kind: AmrLineKind` — Line kind.
<a id="member-raw"></a>
- `raw: string` — Line text without its terminator.
<a id="member-eolafter"></a>
- `eolAfter: "" | AmrEol` — Terminator of this line; empty for a final line without a newline.
<a id="member-indent"></a>
- `indent?: number` — Number of leading whitespace characters, for bullets and continuations.
<a id="member-marker"></a>
- `marker?: string` — Bullet marker, for example `-`, `*`, `+` or `1.`.
<a id="member-entry"></a>
- `entry?: AmrEntry` — Parsed entry, for bullets only.

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLineKind`](AmrLineKind.md) · [`extractLinks`](extractLinks.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrCodec.ts#L38)

<!-- END GENERATED -->
