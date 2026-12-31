[MemoryJS Reference](../../index.md) / [utils](index.md) / validateRelationsMetadata

# validateRelationsMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationValidation.ts:244`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L244)

**Usage**

```ts
validateRelationsMetadata(relations)
```

Validate multiple relations at once.

## Import

```ts
import { validateRelationsMetadata } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relations - Array of relations to validate
- **Returns:** Array of validation results (same order as input)

### TypeScript signatures

```ts
function validateRelationsMetadata(relations: Relation[]): RelationValidationResult[]
```

## See Also

[`allRelationsValidMetadata`](allRelationsValidMetadata.md) · [`RelationValidationError`](RelationValidationError.md) · [`RelationValidationResult`](RelationValidationResult.md) · [`RelationValidationWarning`](RelationValidationWarning.md) · [`validateRelationMetadata`](validateRelationMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationValidation.ts#L244`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L244)

<!-- END GENERATED -->
