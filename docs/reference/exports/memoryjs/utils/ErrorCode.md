[MemoryJS Reference](../../index.md) / [utils](index.md) / ErrorCode

# ErrorCode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** enum · **Entry:** `.` · **Source:** [`src/utils/errors.ts:3`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L3)

**Usage**

```ts
enum ErrorCode
```

Custom error types for knowledge graph operations.

## Import

```ts
import { ErrorCode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
enum ErrorCode { VALIDATION_FAILED = 'VALIDATION_ERROR', REQUIRED_FIELD_MISSING = 'REQUIRED_FIELD_MISSING', INVALID_FIELD_VALUE = 'INVALID_FIELD_VALUE', SCHEMA_VALIDATION_FAILED = 'SCHEMA_VALIDATION_FAILED', STORAGE_READ_FAILED = 'STORAGE_READ_FAILED', STORAGE_WRITE_FAILED = 'STORAGE_WRITE_FAILED', ENTITY_NOT_FOUND = 'ENTITY_NOT_FOUND', RELATION_NOT_FOUND = 'RELATION_NOT_FOUND', DUPLICATE_ENTITY = 'DUPLICATE_ENTITY', STORAGE_CORRUPTED = 'STORAGE_CORRUPTED', FILE_OPERATION_ERROR = 'FILE_OPERATION_ERROR', REF_CONFLICT = 'REF_CONFLICT', REF_NOT_FOUND = 'REF_NOT_FOUND', STORAGE_NOT_LOADED = 'STORAGE_NOT_LOADED', SEARCH_FAILED = 'SEARCH_FAILED', INVALID_QUERY = 'INVALID_QUERY', INDEX_NOT_READY = 'INDEX_NOT_READY', EMBEDDING_FAILED = 'EMBEDDING_FAILED', INVALID_CONFIG = 'INVALID_CONFIG', MISSING_DEPENDENCY = 'MISSING_DEPENDENCY', UNSUPPORTED_FEATURE = 'UNSUPPORTED_FEATURE', CYCLE_DETECTED = 'CYCLE_DETECTED', INVALID_IMPORTANCE = 'INVALID_IMPORTANCE', INSUFFICIENT_ENTITIES = 'INSUFFICIENT_ENTITIES', OPERATION_CANCELLED = 'OPERATION_CANCELLED', IMPORT_ERROR = 'IMPORT_ERROR', EXPORT_ERROR = 'EXPORT_ERROR', UNKNOWN_ERROR = 'UNKNOWN_ERROR' }
```

## See Also

[`AttributionRequiredError`](AttributionRequiredError.md) · [`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorOptions`](ErrorOptions.md) · [`ExportError`](ExportError.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L3`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L3)

<!-- END GENERATED -->
