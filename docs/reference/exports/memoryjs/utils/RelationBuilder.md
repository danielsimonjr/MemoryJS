[MemoryJS Reference](../../index.md) / [utils](index.md) / RelationBuilder

# RelationBuilder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/relationHelpers.ts:125`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationHelpers.ts#L125)

**Usage**

```ts
new RelationBuilder(from, to, relationType)
```

Fluent builder for constructing relations.

## Import

```ts
import { RelationBuilder } from '@danielsimonjr/memoryjs';
```

## Details

- Provides a convenient way to build relations with validation.

## TypeScript Signatures

```ts
class RelationBuilder
new RelationBuilder(from: string, to: string, relationType: string): RelationBuilder
```

## Public Members

<a id="member-withweight"></a>
- `withWeight(weight: number): RelationBuilder` — Set the weight for this relation.
<a id="member-withconfidence"></a>
- `withConfidence(confidence: number): RelationBuilder` — Set the confidence score for this relation.
<a id="member-bidirectional"></a>
- `bidirectional(value?: boolean): RelationBuilder` — Mark this relation as bidirectional.
<a id="member-validfrom"></a>
- `validFrom(date: string): RelationBuilder` — Set when this relation becomes valid.
<a id="member-validuntil"></a>
- `validUntil(date: string): RelationBuilder` — Set when this relation stops being valid.
<a id="member-withsource"></a>
- `withSource(source: string): RelationBuilder` — Set the source/provenance of this relation.
<a id="member-withmethod"></a>
- `withMethod(method: RelationProperties["method"]): RelationBuilder` — Set how this relation was established.
<a id="member-withmetadata"></a>
- `withMetadata(metadata: Record<string, unknown>): RelationBuilder` — Add arbitrary metadata to the relation.
<a id="member-build"></a>
- `build(): Relation` — Build the final relation object.  Automatically sets createdAt timestamp if not already set.

## Examples

**In[1]:=**
```ts
const relation = new RelationBuilder('Alice', 'Bob', 'knows')
  .withWeight(0.8)
  .withConfidence(0.95)
  .bidirectional()
  .validFrom('2024-01-01')
  .build();
```
*Not executed during generation.*

## See Also

[`hasConfidence`](hasConfidence.md) · [`isBidirectionalRelation`](isBidirectionalRelation.md) · [`isCurrentlyValid`](isCurrentlyValid.md) · [`isTemporalRelation`](isTemporalRelation.md) · [`isWeightedRelation`](isWeightedRelation.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/relationHelpers.ts#L125`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/relationHelpers.ts#L125)

<!-- END GENERATED -->
