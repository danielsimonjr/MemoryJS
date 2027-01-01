[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressionOptions

# CompressionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L63)

**Usage**

```ts
interface CompressionOptions
```

Options for compression operations.

## Import

```ts
import type { CompressionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressionOptions
```

## Public Members

<a id="member-quality"></a>
- `quality?: number` — Brotli quality level (0-11). Higher values = better compression but slower.
<a id="member-lgwin"></a>
- `lgwin?: number` — Window size (10-24) for the LZ77 algorithm. Larger windows = better compression for large files.
<a id="member-mode"></a>
- `mode?: "generic" | "text"` — Compression mode hint. - 'text': Optimized for UTF-8 text - 'generic': General-purpose compression

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L63)

<!-- END GENERATED -->
