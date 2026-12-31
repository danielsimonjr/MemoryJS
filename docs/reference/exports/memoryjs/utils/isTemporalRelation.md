[MemoryJS Reference](../../index.md) / [utils](index.md) / isTemporalRelation

# isTemporalRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationHelpers.ts:48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L48)

**Usage**

```ts
isTemporalRelation(relation)
```

Type guard to check if a relation has temporal validity.

## Import

```ts
import { isTemporalRelation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relation - The relation to check
- **Returns:** True if the relation has a validFrom property

### TypeScript signatures

```ts
function isTemporalRelation(relation: Relation): relation is TemporalRelation
```

## Examples

**In[1]:=**
```ts
if (isTemporalRelation(rel)) {
  console.log(`Valid from: ${rel.properties.validFrom}`);
}
```
*Not executed during generation.*

## See Also

[`hasConfidence`](hasConfidence.md) · [`isBidirectionalRelation`](isBidirectionalRelation.md) · [`isCurrentlyValid`](isCurrentlyValid.md) · [`isWeightedRelation`](isWeightedRelation.md) · [`RelationBuilder`](RelationBuilder.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationHelpers.ts#L48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L48)

<!-- END GENERATED -->
