[MemoryJS Reference](../../index.md) / [utils](index.md) / TypeIndex

# TypeIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L87)

**Usage**

```ts
new TypeIndex()
```

O(1) lookup of entities by type (case-insensitive).

## Import

```ts
import { TypeIndex } from '@danielsimonjr/memoryjs';
```

## Details

- The index holds the type of each name that it contains. A change of type and a removal use this held type, not a type that the caller reads from an entity object. Thus a caller that changes a cached entity in place cannot leave the name in its old type.

### TypeScript signatures

```ts
class TypeIndex
new TypeIndex(): TypeIndex
```

## Public Members

<a id="member-build"></a>
- `build(entities: Entity[]): void` — *Unverified: no doc comment*
<a id="member-getnames"></a>
- `getNames(entityType: string): Set<string>` — Get all entity names of a given type.
<a id="member-add"></a>
- `add(entity: Entity): void` — Index an entity. A name that is already indexed moves to the entity's type.
<a id="member-remove"></a>
- `remove(entityName: string, entityType: string): void` — Remove a name. The name leaves the type that the index holds for it. `entityType` applies only to a name that the index does not hold.
<a id="member-updatetype"></a>
- `updateType(entityName: string, oldType: string, newType: string): void` — Update an entity's type. The name leaves the type that the index holds for it and goes to `newType`. `oldType` applies only to a name that the index does not hold.
<a id="member-gettypes"></a>
- `getTypes(): string[]` — Get all unique types.
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*

## See Also

[`addToSetBucket`](addToSetBucket.md) · [`LowercaseCache`](LowercaseCache.md) · [`NameIndex`](NameIndex.md) · [`RelationIndex`](RelationIndex.md) · [`removeFromSetBucket`](removeFromSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L87)

<!-- END GENERATED -->
