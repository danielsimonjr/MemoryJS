[MemoryJS Reference](../../index.md) / [utils](index.md) / decompressFile

# decompressFile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:325`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L325)

**Usage**

```ts
decompressFile(inputPath, outputPath, options?)
```

Decompress a file and write the result to disk.

## Import

```ts
import { decompressFile } from '@danielsimonjr/memoryjs';
```

## Details

- Output size is capped like decompress (256 MB default, `options.maxOutputLength` / `MEMORY_MAX_DECOMPRESSED_BYTES` override).
- **Param:** inputPath - Path to the compressed input file
- **Param:** outputPath - Path for the decompressed output file
- **Param:** options - Decompression options (output-size cap)
- **Throws:** Error if file not found, decompression fails, or the output exceeds the configured cap

### TypeScript signatures

```ts
function decompressFile(inputPath: string, outputPath: string, options?: DecompressionOptions): Promise<void>
```

## Examples

**In[1]:=**
```ts
await decompressFile('backup.jsonl.br', 'restored.jsonl');
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L325`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L325)

<!-- END GENERATED -->
