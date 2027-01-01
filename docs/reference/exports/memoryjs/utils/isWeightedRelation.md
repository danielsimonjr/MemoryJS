[MemoryJS Reference](../../index.md) / [utils](index.md) / isWeightedRelation

# isWeightedRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationHelpers.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L31)

**Usage**

```ts
isWeightedRelation(relation)
```

Type guard to check if a relation has a weight.

## Import

```ts
import { isWeightedRelation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relation - The relation to check
- **Returns:** True if the relation has a numeric weight

### TypeScript signatures

```ts
function isWeightedRelation(relation: Relation): relation is WeightedRelation
```

## Examples

**In[1]:=**
```ts
const rel: Relation = { from: 'A', to: 'B', relationType: 'knows', weight: 0.5 };
if (isWeightedRelation(rel)) {
  console.log(rel.weight); // TypeScript knows weight is number
}
```
*Not executed during generation.*

## See Also

[`hasConfidence`](hasConfidence.md) · [`isBidirectionalRelation`](isBidirectionalRelation.md) · [`isCurrentlyValid`](isCurrentlyValid.md) · [`isTemporalRelation`](isTemporalRelation.md) · [`RelationBuilder`](RelationBuilder.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationHelpers.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/relationHelpers.ts#L31)

<!-- END GENERATED -->
