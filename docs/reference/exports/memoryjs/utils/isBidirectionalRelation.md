[MemoryJS Reference](../../index.md) / [utils](index.md) / isBidirectionalRelation

# isBidirectionalRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/relationHelpers.ts:65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationHelpers.ts#L65)

**Usage**

```ts
isBidirectionalRelation(relation)
```

Type guard to check if a relation is bidirectional.

## Import

```ts
import { isBidirectionalRelation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** relation - The relation to check
- **Returns:** True if the relation is marked as bidirectional

## TypeScript Signatures

```ts
function isBidirectionalRelation(relation: Relation): relation is BidirectionalRelation
```

## Examples

**In[1]:=**
```ts
if (isBidirectionalRelation(rel)) {
  // This relation implies the reverse relation exists
}
```
*Not executed during generation.*

## See Also

[`hasConfidence`](hasConfidence.md) · [`isCurrentlyValid`](isCurrentlyValid.md) · [`isTemporalRelation`](isTemporalRelation.md) · [`isWeightedRelation`](isWeightedRelation.md) · [`RelationBuilder`](RelationBuilder.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationHelpers.ts#L65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationHelpers.ts#L65)

<!-- END GENERATED -->
