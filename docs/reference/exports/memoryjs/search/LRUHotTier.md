[MemoryJS Reference](../../index.md) / [search](index.md) / LRUHotTier

# LRUHotTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/LRUHotTier.ts:62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/LRUHotTier.ts#L62)

**Usage**

```ts
new LRUHotTier(options)
```

In-memory index tier with least-recently-used eviction.

## Import

```ts
import { LRUHotTier } from '@danielsimonjr/memoryjs';
```

## Details

- A get hit moves the entry to the most-recent end. When the entry count or the approximate byte size passes its bound, the oldest entries are evicted and passed to `onEvict`.

## TypeScript Signatures

```ts
class LRUHotTier
new LRUHotTier<K, V>(options?: LRUHotTierOptions<K, V>): LRUHotTier<K, V>
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — Stable name for diagnostics (e.g. `'hot'`, `'warm'`, `'cold'`).
<a id="member-get"></a>
- `get(key: K): Promise<V | undefined>` — Look up a value. Returns `undefined` when absent.
<a id="member-put"></a>
- `put(key: K, value: V): Promise<void>` — Store a value. Replaces any prior value for the same key.
<a id="member-delete"></a>
- `delete(key: K): Promise<boolean>` — Remove a value. Returns `true` when something was removed.
<a id="member-has"></a>
- `has(key: K): Promise<boolean>` — Whether the tier has any value for `key` (without producing it).
<a id="member-size"></a>
- `size(): Promise<number>` — Total entry count in this tier.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every entry.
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
- Source [`src/search/tiered/LRUHotTier.ts#L62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/LRUHotTier.ts#L62)

<!-- END GENERATED -->
