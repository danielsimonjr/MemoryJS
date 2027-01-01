[MemoryJS Reference](../../index.md) / [utils](index.md) / validateRelationMetadata

# validateRelationMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationValidation.ts:76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L76)

**Usage**

```ts
validateRelationMetadata(relation)
```

Validate relation properties.

## Import

```ts
import { validateRelationMetadata } from '@danielsimonjr/memoryjs';
```

## Details

- Checks:
- Required fields (from, to, relationType)
- Weight range (0-1) if present
- Confidence range (0-1) if present
- Temporal consistency (validFrom <= validUntil) if both present
- Self-referential relations (warning)
- **Param:** relation - The relation to validate
- **Returns:** Validation result with errors and warnings

### TypeScript signatures

```ts
function validateRelationMetadata(relation: Relation): RelationValidationResult
```

## Examples

**In[1]:=**
```ts
const result = validateRelationMetadata({
  from: 'Alice',
  to: 'Bob',
  relationType: 'knows',
  weight: 1.5, // Invalid - out of range
});

if (!result.isValid) {
  console.log('Errors:', result.errors);
}
```
*Not executed during generation.*

## See Also

[`allRelationsValidMetadata`](allRelationsValidMetadata.md) · [`RelationValidationError`](RelationValidationError.md) · [`RelationValidationResult`](RelationValidationResult.md) · [`RelationValidationWarning`](RelationValidationWarning.md) · [`validateRelationsMetadata`](validateRelationsMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationValidation.ts#L76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L76)

<!-- END GENERATED -->
