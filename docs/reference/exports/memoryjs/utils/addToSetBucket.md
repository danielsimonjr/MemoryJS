[MemoryJS Reference](../../index.md) / [utils](index.md) / addToSetBucket

# addToSetBucket

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L16)

**Usage**

```ts
addToSetBucket(map, key, value)
```

Adds `value` to the Set stored under `key`, creating the Set when the key is absent.

## Import

```ts
import { addToSetBucket } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** map - Bucket map to change in place
- **Param:** key - Bucket key
- **Param:** value - Value to add to the bucket

### TypeScript signatures

```ts
function addToSetBucket<K, V>(map: Map<K, Set<V>>, key: K, value: V): void
```

## See Also

[`LowercaseCache`](LowercaseCache.md) · [`NameIndex`](NameIndex.md) · [`RelationIndex`](RelationIndex.md) · [`removeFromSetBucket`](removeFromSetBucket.md) · [`TypeIndex`](TypeIndex.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L16)

<!-- END GENERATED -->
