[MemoryJS Reference](../../index.md) / [utils](index.md) / hasBrotliExtension

# hasBrotliExtension

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:135`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L135)

**Usage**

```ts
hasBrotliExtension(filePath)
```

Check if a file path indicates brotli compression based on extension.

## Import

```ts
import { hasBrotliExtension } from '@danielsimonjr/memoryjs';
```

## Details

- Note: Brotli doesn't have reliable magic bytes for detection. Using file extension (.br) is the recommended detection method.
- **Param:** filePath - The file path to check
- **Returns:** True if the path ends with .br extension

### TypeScript signatures

```ts
function hasBrotliExtension(filePath: string): boolean
```

## Examples

**In[1]:=**
```ts
hasBrotliExtension('backup.jsonl.br') // true
hasBrotliExtension('backup.jsonl')    // false
hasBrotliExtension('data.json')       // false
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L135`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L135)

<!-- END GENERATED -->
