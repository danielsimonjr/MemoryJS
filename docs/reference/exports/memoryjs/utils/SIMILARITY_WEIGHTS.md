[MemoryJS Reference](../../index.md) / [utils](index.md) / SIMILARITY_WEIGHTS

# SIMILARITY_WEIGHTS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/constants.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L71)

**Usage**

```ts
SIMILARITY_WEIGHTS
```

Similarity scoring weights for duplicate detection. These weights determine the relative importance of each factor when calculating entity similarity for duplicate detection. Total weights must sum to 1.0 (100%).

## Import

```ts
import { SIMILARITY_WEIGHTS } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const SIMILARITY_WEIGHTS: { readonly NAME: 0.4; readonly TYPE: 0.2; readonly OBSERVATIONS: 0.3; readonly TAGS: 0.1; }
```

## See Also

[`COMPRESSION_CONFIG`](COMPRESSION_CONFIG.md) · [`CompressionQuality`](CompressionQuality.md) · [`DEFAULT_BASE_DIR`](DEFAULT_BASE_DIR.md) · [`DEFAULT_DUPLICATE_THRESHOLD`](DEFAULT_DUPLICATE_THRESHOLD.md) · [`DEFAULT_FILE_NAMES`](DEFAULT_FILE_NAMES.md) · [`ENV_VARS`](ENV_VARS.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/constants.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/constants.ts#L71)

<!-- END GENERATED -->
