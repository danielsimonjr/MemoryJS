[MemoryJS Reference](../../index.md) / [utils](index.md) / compressToBase64

# compressToBase64

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:396`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L396)

**Usage**

```ts
compressToBase64(data, options)
```

Compress a string and return base64-encoded result. Useful for embedding compressed data in JSON responses.

## Import

```ts
import { compressToBase64 } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** data - String data to compress
- **Param:** options - Compression options
- **Returns:** Base64-encoded compressed data

## TypeScript Signatures

```ts
function compressToBase64(data: string, options?: CompressionOptions): Promise<string>
```

## Examples

**In[1]:=**
```ts
const encoded = await compressToBase64(jsonString);
// Send in response: { compressed: true, data: encoded }
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L396`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L396)

<!-- END GENERATED -->
