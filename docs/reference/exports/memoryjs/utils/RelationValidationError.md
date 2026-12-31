[MemoryJS Reference](../../index.md) / [utils](index.md) / RelationValidationError

# RelationValidationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/relationValidation.ts:15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L15)

**Usage**

```ts
interface RelationValidationError
```

A validation error for relation fields. Named distinctly from ValidationIssue in types.ts which is for graph validation.

## Import

```ts
import type { RelationValidationError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationValidationError
```

## Public Members

<a id="member-field"></a>
- `field: string` — Field that has the error
<a id="member-message"></a>
- `message: string` — Error message
<a id="member-value"></a>
- `value?: unknown` — The invalid value (if applicable)

## See Also

[`allRelationsValidMetadata`](allRelationsValidMetadata.md) · [`RelationValidationResult`](RelationValidationResult.md) · [`RelationValidationWarning`](RelationValidationWarning.md) · [`validateRelationMetadata`](validateRelationMetadata.md) · [`validateRelationsMetadata`](validateRelationsMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationValidation.ts#L15`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L15)

<!-- END GENERATED -->
