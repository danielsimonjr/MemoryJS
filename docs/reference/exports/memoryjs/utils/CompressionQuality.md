[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressionQuality

# CompressionQuality

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/utils/constants.ts:196`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L196)

**Usage**

```ts
type CompressionQuality
```

Type representing valid brotli quality levels used in the application.

## Import

```ts
import type { CompressionQuality } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type CompressionQuality =
  | typeof COMPRESSION_CONFIG.BROTLI_QUALITY_REALTIME
  | typeof COMPRESSION_CONFIG.BROTLI_QUALITY_BATCH
  | typeof COMPRESSION_CONFIG.BROTLI_QUALITY_ARCHIVE
  | typeof COMPRESSION_CONFIG.BROTLI_QUALITY_CACHE;
```

## See Also

[`COMPRESSION_CONFIG`](COMPRESSION_CONFIG.md) · [`DEFAULT_BASE_DIR`](DEFAULT_BASE_DIR.md) · [`DEFAULT_DUPLICATE_THRESHOLD`](DEFAULT_DUPLICATE_THRESHOLD.md) · [`DEFAULT_FILE_NAMES`](DEFAULT_FILE_NAMES.md) · [`ENV_VARS`](ENV_VARS.md) · [`FILE_EXTENSIONS`](FILE_EXTENSIONS.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/constants.ts#L196`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L196)

<!-- END GENERATED -->
