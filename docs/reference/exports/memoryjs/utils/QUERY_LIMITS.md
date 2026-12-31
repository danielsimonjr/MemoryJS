[MemoryJS Reference](../../index.md) / [utils](index.md) / QUERY_LIMITS

# QUERY_LIMITS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/constants.ts:143`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/constants.ts#L143)

**Usage**

```ts
QUERY_LIMITS
```

Query complexity limits to prevent expensive query operations. These limits protect against denial-of-service through complex queries.

## Import

```ts
import { QUERY_LIMITS } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
const QUERY_LIMITS: { readonly MAX_DEPTH: 10; readonly MAX_TERMS: 50; readonly MAX_OPERATORS: 20; readonly MAX_QUERY_LENGTH: 5000; }
```

## See Also

[`COMPRESSION_CONFIG`](COMPRESSION_CONFIG.md) · [`CompressionQuality`](CompressionQuality.md) · [`DEFAULT_BASE_DIR`](DEFAULT_BASE_DIR.md) · [`DEFAULT_DUPLICATE_THRESHOLD`](DEFAULT_DUPLICATE_THRESHOLD.md) · [`DEFAULT_FILE_NAMES`](DEFAULT_FILE_NAMES.md) · [`ENV_VARS`](ENV_VARS.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/constants.ts#L143`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/constants.ts#L143)

<!-- END GENERATED -->
