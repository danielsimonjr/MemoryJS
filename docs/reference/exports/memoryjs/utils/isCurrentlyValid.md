[MemoryJS Reference](../../index.md) / [utils](index.md) / isCurrentlyValid

# isCurrentlyValid

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationHelpers.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L86)

**Usage**

```ts
isCurrentlyValid(relation, referenceDate?)
```

Check if a relation is currently valid based on temporal properties.

## Import

```ts
import { isCurrentlyValid } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relation - The relation to check
- **Param:** referenceDate - Date to check against (default: now)
- **Returns:** True if the relation is valid at the reference date

### TypeScript signatures

```ts
function isCurrentlyValid(relation: Relation, referenceDate?: Date): boolean
```

## See Also

[`hasConfidence`](hasConfidence.md) · [`isBidirectionalRelation`](isBidirectionalRelation.md) · [`isTemporalRelation`](isTemporalRelation.md) · [`isWeightedRelation`](isWeightedRelation.md) · [`RelationBuilder`](RelationBuilder.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationHelpers.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L86)

<!-- END GENERATED -->
