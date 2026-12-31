[MemoryJS Reference](../../index.md) / [utils](index.md) / createMetadata

# createMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:351`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L351)

**Usage**

```ts
createMetadata(result, checksum)
```

Create metadata object for a compression result. This metadata should be stored alongside compressed files for integrity verification and restoration.

## Import

```ts
import { createMetadata } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** result - The compression result
- **Param:** checksum - Optional checksum of the original data
- **Returns:** Compression metadata object

## TypeScript Signatures

```ts
function createMetadata(result: CompressionResult, checksum?: string): CompressionMetadata
```

## Examples

**In[1]:=**
```ts
const result = await compress(data);
const metadata = createMetadata(result);
await fs.writeFile('backup.meta.json', JSON.stringify(metadata, null, 2));
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L351`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressionUtil.ts#L351)

<!-- END GENERATED -->
