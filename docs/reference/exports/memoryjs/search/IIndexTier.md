[MemoryJS Reference](../../index.md) / [search](index.md) / IIndexTier

# IIndexTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/ITieredIndex.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L59)

**Usage**

```ts
interface IIndexTier
```

Single tier of storage. Hot, warm, and cold tiers all implement this — the composer wires them together. Implementations don't know they're part of a tiered chain; they just answer get/put/delete/has/size/clear.

## Import

```ts
import type { IIndexTier } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IIndexTier<K, V>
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

## See Also

[`ITieredIndex`](ITieredIndex.md) · [`TierAccessStats`](TierAccessStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/ITieredIndex.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L59)

<!-- END GENERATED -->
