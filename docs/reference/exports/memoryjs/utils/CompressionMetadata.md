[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressionMetadata

# CompressionMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L104)

**Usage**

```ts
interface CompressionMetadata
```

Metadata about a compressed file for storage alongside the compressed data.

## Import

```ts
import type { CompressionMetadata } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressionMetadata
```

## Public Members

<a id="member-compressed"></a>
- `compressed: boolean` — Whether the data is compressed
<a id="member-compressionformat"></a>
- `compressionFormat: "brotli" | "none"` — Compression format used
<a id="member-originalsize"></a>
- `originalSize: number` — Original size before compression in bytes
<a id="member-compressedsize"></a>
- `compressedSize: number` — Size after compression in bytes
<a id="member-originalchecksum"></a>
- `originalChecksum?: string` — Optional checksum of original data for integrity verification
<a id="member-createdat"></a>
- `createdAt: string` — ISO 8601 timestamp when compression was performed

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L104)

<!-- END GENERATED -->
