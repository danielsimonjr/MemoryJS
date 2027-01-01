[MemoryJS Reference](../../index.md) / [utils](index.md) / RelationValidationWarning

# RelationValidationWarning

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/relationValidation.ts:28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L28)

**Usage**

```ts
interface RelationValidationWarning
```

A validation warning for relation fields. Warnings don't make a relation invalid, but may indicate potential issues.

## Import

```ts
import type { RelationValidationWarning } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationValidationWarning
```

## Public Members

<a id="member-field"></a>
- `field: string` — Field that has the warning
<a id="member-message"></a>
- `message: string` — Warning message
<a id="member-suggestion"></a>
- `suggestion?: string` — Suggested fix (if applicable)

## See Also

[`allRelationsValidMetadata`](allRelationsValidMetadata.md) · [`RelationValidationError`](RelationValidationError.md) · [`RelationValidationResult`](RelationValidationResult.md) · [`validateRelationMetadata`](validateRelationMetadata.md) · [`validateRelationsMetadata`](validateRelationsMetadata.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationValidation.ts#L28`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationValidation.ts#L28)

<!-- END GENERATED -->
