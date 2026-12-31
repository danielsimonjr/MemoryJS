[MemoryJS Reference](../../index.md) / [search](index.md) / LRUHotTier

# LRUHotTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/LRUHotTier.ts:62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/LRUHotTier.ts#L62)

**Usage**

```ts
new LRUHotTier(options?)
```

In-memory index tier with least-recently-used eviction.

## Import

```ts
import { LRUHotTier } from '@danielsimonjr/memoryjs';
```

## Details

- A get hit moves the entry to the most-recent end. When the entry count or the approximate byte size passes its bound, the oldest entries are evicted and passed to `onEvict`.

### TypeScript signatures

```ts
class LRUHotTier<K, V>
new LRUHotTier<K, V>(options?: LRUHotTierOptions<K, V>): LRUHotTier<K, V>
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-get"></a>
- `get(key: K): Promise<V | undefined>` — *Unverified: no doc comment*
<a id="member-put"></a>
- `put(key: K, value: V): Promise<void>` — *Unverified: no doc comment*
<a id="member-delete"></a>
- `delete(key: K): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(key: K): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size(): Promise<number>` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): Promise<void>` — *Unverified: no doc comment*
<a id="member-approximatebytes"></a>
- `approximateBytes(): number` — Current approximate-bytes accounting. Useful for tests + diagnostics.
<a id="member-getevictioncount"></a>
- `getEvictionCount(): number` — Total number of LRU evictions since construction.

## See Also

[`LRUHotTierOptions`](LRUHotTierOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/LRUHotTier.ts#L62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/LRUHotTier.ts#L62)

<!-- END GENERATED -->
