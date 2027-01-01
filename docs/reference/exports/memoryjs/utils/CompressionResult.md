[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressionResult

# CompressionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:90`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L90)

**Usage**

```ts
interface CompressionResult
```

Result of a compression operation.

## Import

```ts
import type { CompressionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressionResult
```

## Public Members

<a id="member-compressed"></a>
- `compressed: Buffer<ArrayBufferLike>` — The compressed data as a Buffer
<a id="member-originalsize"></a>
- `originalSize: number` — Original size in bytes
<a id="member-compressedsize"></a>
- `compressedSize: number` — Compressed size in bytes
<a id="member-ratio"></a>
- `ratio: number` — Compression ratio (compressedSize / originalSize). Lower is better.

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L90`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L90)

<!-- END GENERATED -->
