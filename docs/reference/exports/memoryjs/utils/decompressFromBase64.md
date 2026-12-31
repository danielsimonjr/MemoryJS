[MemoryJS Reference](../../index.md) / [utils](index.md) / decompressFromBase64

# decompressFromBase64

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:417`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L417)

**Usage**

```ts
decompressFromBase64(base64Data)
```

Decompress base64-encoded compressed data. Counterpart to compressToBase64.

## Import

```ts
import { decompressFromBase64 } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** base64Data - Base64-encoded compressed data
- **Returns:** Decompressed string

### TypeScript signatures

```ts
function decompressFromBase64(base64Data: string): Promise<string>
```

## Examples

**In[1]:=**
```ts
const original = await decompressFromBase64(response.data);
const parsed = JSON.parse(original);
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L417`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L417)

<!-- END GENERATED -->
