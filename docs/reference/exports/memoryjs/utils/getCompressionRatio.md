[MemoryJS Reference](../../index.md) / [utils](index.md) / getCompressionRatio

# getCompressionRatio

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:271`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L271)

**Usage**

```ts
getCompressionRatio(originalSize, compressedSize)
```

Calculate compression ratio.

## Import

```ts
import { getCompressionRatio } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** originalSize - Original size in bytes
- **Param:** compressedSize - Compressed size in bytes
- **Returns:** Ratio as a decimal (e.g., 0.25 = 75% compression)

### TypeScript signatures

```ts
function getCompressionRatio(originalSize: number, compressedSize: number): number
```

## Examples

**In[1]:=**
```ts
const ratio = getCompressionRatio(1000, 250);
console.log(`Compression ratio: ${(1 - ratio) * 100}%`); // "Compression ratio: 75%"
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L271`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L271)

<!-- END GENERATED -->
