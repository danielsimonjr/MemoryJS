[MemoryJS Reference](../../index.md) / [utils](index.md) / COMPRESSION_CONFIG

# COMPRESSION_CONFIG

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/constants.ts:163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L163)

**Usage**

```ts
COMPRESSION_CONFIG
```

Brotli compression configuration constants. Brotli is built into Node.js >=11.7.0 via the zlib module. No external dependencies required.

## Import

```ts
import { COMPRESSION_CONFIG } from '@danielsimonjr/memoryjs';
```

## Details

- Quality levels determine compression ratio vs speed tradeoff:
- Lower values (0-4): Faster compression, lower ratio
- Higher values (9-11): Slower compression, higher ratio

### TypeScript signatures

```ts
const COMPRESSION_CONFIG: { readonly BROTLI_QUALITY_REALTIME: 4; readonly BROTLI_QUALITY_BATCH: 6; readonly BROTLI_QUALITY_ARCHIVE: 11; readonly BROTLI_QUALITY_CACHE: 5; readonly AUTO_COMPRESS_EXPORT_SIZE: number; readonly AUTO_COMPRESS_RESPONSE_SIZE: number; readonly AUTO_COMPRESS_BACKUP: true; readonly BROTLI_EXTENSION: '.br'; readonly COMPRESSION_CHUNK_SIZE: 65536; readonly COMPRESSION_WINDOW_SIZE: 22; }
```

## See Also

[`CompressionQuality`](CompressionQuality.md) · [`DEFAULT_BASE_DIR`](DEFAULT_BASE_DIR.md) · [`DEFAULT_DUPLICATE_THRESHOLD`](DEFAULT_DUPLICATE_THRESHOLD.md) · [`DEFAULT_FILE_NAMES`](DEFAULT_FILE_NAMES.md) · [`ENV_VARS`](ENV_VARS.md) · [`FILE_EXTENSIONS`](FILE_EXTENSIONS.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/constants.ts#L163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L163)

<!-- END GENERATED -->
