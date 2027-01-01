[MemoryJS Reference](../../index.md) / [utils](index.md) / removeFromSetBucket

# removeFromSetBucket

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/indexes.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L33)

**Usage**

```ts
removeFromSetBucket(map, key, value)
```

Removes `value` from the Set stored under `key`. When the Set becomes empty, the key is removed too. A missing key or value does nothing.

## Import

```ts
import { removeFromSetBucket } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** map - Bucket map to change in place
- **Param:** key - Bucket key
- **Param:** value - Value to remove from the bucket

### TypeScript signatures

```ts
function removeFromSetBucket<K, V>(map: Map<K, Set<V>>, key: K, value: V): void
```

## See Also

[`addToSetBucket`](addToSetBucket.md) · [`LowercaseCache`](LowercaseCache.md) · [`NameIndex`](NameIndex.md) · [`RelationIndex`](RelationIndex.md) · [`TypeIndex`](TypeIndex.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/indexes.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/indexes.ts#L33)

<!-- END GENERATED -->
