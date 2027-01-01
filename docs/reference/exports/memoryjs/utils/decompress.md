[MemoryJS Reference](../../index.md) / [utils](index.md) / decompress

# decompress

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/compressionUtil.ts:216`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L216)

**Usage**

```ts
decompress(data, options?)
```

Decompress brotli-compressed data.

## Import

```ts
import { decompress } from '@danielsimonjr/memoryjs';
```

## Details

- Output size is capped (decompression-bomb guard, Sec8): by default 256 MB, configurable via `options.maxOutputLength` or the `MEMORY_MAX_DECOMPRESSED_BYTES` env var. Exceeding the cap throws an error naming the limit.
- **Param:** data - The compressed data as a Buffer
- **Param:** options - Decompression options (output-size cap)
- **Returns:** The decompressed data as a Buffer
- **Throws:** Error if decompression fails (corrupt or invalid data) or the decompressed output exceeds the configured cap

### TypeScript signatures

```ts
function decompress(data: Buffer, options?: DecompressionOptions): Promise<Buffer>
```

## Examples

**In[1]:=**
```ts
const compressed = await fs.readFile('backup.jsonl.br');
const decompressed = await decompress(compressed);
const jsonData = decompressed.toString('utf-8');
```
*Not executed during generation.*

## See Also

[`compress`](compress.md) · [`compressFile`](compressFile.md) · [`CompressionMetadata`](CompressionMetadata.md) · [`CompressionOptions`](CompressionOptions.md) · [`CompressionResult`](CompressionResult.md) · [`compressToBase64`](compressToBase64.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressionUtil.ts#L216`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressionUtil.ts#L216)

<!-- END GENERATED -->
