[MemoryJS Reference](../../index.md) / [utils](index.md) / NameIndex

# NameIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L44)

**Usage**

```ts
new NameIndex()
```

O(1) entity lookup by name.

## Import

```ts
import { NameIndex } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class NameIndex
new NameIndex(): NameIndex
```

## Public Members

<a id="member-build"></a>
- `build(entities: Entity[]): void` — *Unverified: no doc comment*
<a id="member-get"></a>
- `get(name: string): Entity | undefined` — *Unverified: no doc comment*
<a id="member-add"></a>
- `add(entity: Entity): void` — *Unverified: no doc comment*
<a id="member-remove"></a>
- `remove(name: string): void` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(name: string): boolean` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size: number` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*

## See Also

[`addToSetBucket`](addToSetBucket.md) · [`LowercaseCache`](LowercaseCache.md) · [`RelationIndex`](RelationIndex.md) · [`removeFromSetBucket`](removeFromSetBucket.md) · [`TypeIndex`](TypeIndex.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L44)

<!-- END GENERATED -->
