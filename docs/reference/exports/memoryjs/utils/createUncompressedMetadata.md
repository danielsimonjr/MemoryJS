[MemoryJS Reference](../../index.md) / [utils](index.md) / createUncompressedMetadata

# createUncompressedMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:372`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L372)

**Usage**

```ts
createUncompressedMetadata(size)
```

Create metadata for uncompressed data. Useful for consistent metadata format when compression is disabled.

## Import

```ts
import { createUncompressedMetadata } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** size - Size of the data in bytes
- **Returns:** Compression metadata indicating no compression

## TypeScript Signatures

```ts
function createUncompressedMetadata(size: number): CompressionMetadata
```

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L372`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L372)

<!-- END GENERATED -->
