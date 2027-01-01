[MemoryJS Reference](../../index.md) / [utils](index.md) / RelationIndex

# RelationIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:224`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L224)

**Usage**

```ts
new RelationIndex()
```

O(1) lookup of relations by entity name (fromIndex + toIndex).

## Import

```ts
import { RelationIndex } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RelationIndex
new RelationIndex(): RelationIndex
```

## Public Members

<a id="member-build"></a>
- `build(relations: Relation[]): void` — *Unverified: no doc comment*
<a id="member-getrelationsfrom"></a>
- `getRelationsFrom(entityName: string): Relation[]` — *Unverified: no doc comment*
<a id="member-getrelationsto"></a>
- `getRelationsTo(entityName: string): Relation[]` — *Unverified: no doc comment*
<a id="member-getrelationsfor"></a>
- `getRelationsFor(entityName: string, graphOrder?: boolean): Relation[]` — *Unverified: no doc comment*
<a id="member-add"></a>
- `add(relation: Relation): void` — *Unverified: no doc comment*
<a id="member-remove"></a>
- `remove(relation: Relation): void` — *Unverified: no doc comment*
<a id="member-removeallforentity"></a>
- `removeAllForEntity(entityName: string): Relation[]` — *Unverified: no doc comment*
<a id="member-hasrelations"></a>
- `hasRelations(entityName: string): boolean` — *Unverified: no doc comment*
<a id="member-getoutgoingcount"></a>
- `getOutgoingCount(entityName: string): number` — *Unverified: no doc comment*
<a id="member-getincomingcount"></a>
- `getIncomingCount(entityName: string): number` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size: number` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*

## See Also

[`addToSetBucket`](addToSetBucket.md) · [`LowercaseCache`](LowercaseCache.md) · [`NameIndex`](NameIndex.md) · [`removeFromSetBucket`](removeFromSetBucket.md) · [`TypeIndex`](TypeIndex.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L224`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L224)

<!-- END GENERATED -->
