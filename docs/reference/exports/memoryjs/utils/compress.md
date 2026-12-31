[MemoryJS Reference](../../index.md) / [utils](index.md) / compress

# compress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:154`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L154)

**Usage**

```ts
compress(data, options?)
```

Compress data using brotli algorithm.

## Import

```ts
import { compress } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** data - The data to compress (string or Buffer)
- **Param:** options - Compression options
- **Returns:** Compression result with compressed data and statistics

### TypeScript signatures

```ts
function compress(data: Buffer | string, options?: CompressionOptions): Promise<CompressionResult>
```

## Examples

**In[1]:=**
```ts
const jsonData = JSON.stringify({ entities: [...] });
const result = await compress(jsonData, { quality: 11 });
console.log(`Compressed from ${result.originalSize} to ${result.compressedSize} bytes`);
console.log(`Compression ratio: ${(result.ratio * 100).toFixed(1)}%`);
```
*Not executed during generation.*

## See Also

[`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L154`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L154)

<!-- END GENERATED -->
