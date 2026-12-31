[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressionOptions

# CompressionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:63`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L63)

**Usage**

```ts
interface CompressionOptions
```

Options for compression operations.

## Import

```ts
import type { CompressionOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CompressionOptions
```

## Public Members

<a id="member-quality"></a>
- `quality?: number` — Brotli quality level (0-11). Higher values = better compression but slower.
<a id="member-lgwin"></a>
- `lgwin?: number` — Window size (10-24) for the LZ77 algorithm. Larger windows = better compression for large files.
<a id="member-mode"></a>
- `mode?: "text" | "generic"` — Compression mode hint. - 'text': Optimized for UTF-8 text - 'generic': General-purpose compression

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L63`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L63)

<!-- END GENERATED -->
