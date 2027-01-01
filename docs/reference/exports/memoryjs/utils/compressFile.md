[MemoryJS Reference](../../index.md) / [utils](index.md) / compressFile

# compressFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:297`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L297)

**Usage**

```ts
compressFile(inputPath, outputPath, options?)
```

Compress a file and write the result to disk.

## Import

```ts
import { compressFile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** inputPath - Path to the input file
- **Param:** outputPath - Path for the compressed output file
- **Param:** options - Compression options
- **Returns:** Compression result with statistics

### TypeScript signatures

```ts
function compressFile(inputPath: string, outputPath: string, options?: CompressionOptions): Promise<CompressionResult>
```

## Examples

**In[1]:=**
```ts
const result = await compressFile(
  'memory.jsonl',
  'memory.jsonl.br',
  { quality: 11 }
);
console.log(`Saved ${result.originalSize - result.compressedSize} bytes`);
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md) · [`createMetadata`](createMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L297`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L297)

<!-- END GENERATED -->
