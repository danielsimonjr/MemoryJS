[MemoryJS Reference](../../index.md) / [features](index.md) / AmrLineKind

# AmrLineKind

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/amr/AmrCodec.ts:14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L14)

**Usage**

```ts
type AmrLineKind
```

Kind of one physical line in an AMR document.

## Import

```ts
import type { AmrLineKind } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type AmrLineKind =
  | 'frontmatter'
  | 'heading'
  | 'bullet'
  | 'continuation'
  | 'fence'
  | 'blank'
  | 'prose';
```

## See Also

[`AmrDocument`](AmrDocument.md) · [`AmrEntry`](AmrEntry.md) · [`AmrEntryEdit`](AmrEntryEdit.md) · [`AmrEol`](AmrEol.md) · [`AmrLine`](AmrLine.md) · [`extractLinks`](extractLinks.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrCodec.ts#L14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrCodec.ts#L14)

<!-- END GENERATED -->
