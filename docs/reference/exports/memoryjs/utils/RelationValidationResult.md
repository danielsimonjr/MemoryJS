[MemoryJS Reference](../../index.md) / [utils](index.md) / RelationValidationResult

# RelationValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/relationValidation.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationValidation.ts#L40)

**Usage**

```ts
interface RelationValidationResult
```

Result of relation validation.

## Import

```ts
import type { RelationValidationResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationValidationResult
```

## Public Members

<a id="member-isvalid"></a>
- `isValid: boolean` — Whether the relation is valid (no errors)
<a id="member-errors"></a>
- `errors: RelationValidationError[]` — List of validation errors
<a id="member-warnings"></a>
- `warnings: RelationValidationWarning[]` — List of validation warnings

## See Also

[`allRelationsValidMetadata`](allRelationsValidMetadata.md) · [`RelationValidationError`](RelationValidationError.md) · [`RelationValidationWarning`](RelationValidationWarning.md) · [`validateRelationMetadata`](validateRelationMetadata.md) · [`validateRelationsMetadata`](validateRelationsMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationValidation.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationValidation.ts#L40)

<!-- END GENERATED -->
