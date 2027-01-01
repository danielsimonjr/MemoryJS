[MemoryJS Reference](../../index.md) / [utils](index.md) / LowercaseCache

# LowercaseCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:188`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L188)

**Usage**

```ts
new LowercaseCache()
```

Pre-computes lowercase versions of all searchable fields for O(1) lookup.

## Import

```ts
import { LowercaseCache } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class LowercaseCache
new LowercaseCache(): LowercaseCache
```

## Public Members

<a id="member-build"></a>
- `build(entities: Entity[]): void` — *Unverified: no doc comment*
<a id="member-get"></a>
- `get(entityName: string): LowercaseData | undefined` — *Unverified: no doc comment*
<a id="member-set"></a>
- `set(entity: Entity): void` — *Unverified: no doc comment*
<a id="member-remove"></a>
- `remove(entityName: string): void` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(entityName: string): boolean` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size: number` — *Unverified: no doc comment*

## See Also

[`addToSetBucket`](addToSetBucket.md) · [`NameIndex`](NameIndex.md) · [`RelationIndex`](RelationIndex.md) · [`removeFromSetBucket`](removeFromSetBucket.md) · [`TypeIndex`](TypeIndex.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L188`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L188)

<!-- END GENERATED -->
