[MemoryJS Reference](../../index.md) / [search](index.md) / LRUHotTierOptions

# LRUHotTierOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/LRUHotTier.ts:26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/LRUHotTier.ts#L26)

**Usage**

```ts
interface LRUHotTierOptions
```

Options for `LRUHotTier`: entry and byte bounds, size estimator, name and eviction callback.

## Import

```ts
import type { LRUHotTierOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LRUHotTierOptions<K, V>
```

## Public Members

<a id="member-maxentries"></a>
- `maxEntries?: number` — Max entries before LRU eviction kicks in. Default: 10_000.
<a id="member-maxbytes"></a>
- `maxBytes?: number` — Max approximate bytes before LRU eviction kicks in. Default: unbounded.
<a id="member-onevict"></a>
- `onEvict?: (key: K, value: V) => void` — Callback fired on each eviction. The orchestrator wires this to a warm tier.
<a id="member-estimatebytes"></a>
- `estimateBytes?: (key: K, value: V) => number` — How to estimate bytes for a (key, value) pair. Default: rough `JSON.stringify` length × 2 (UTF-16). Callers with knowledge of their V shape can pass a tighter estimator.
<a id="member-name"></a>
- `name?: string` — Stable name for diagnostics. Default: `'hot'`.

## See Also

[`LRUHotTier`](LRUHotTier.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/LRUHotTier.ts#L26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/LRUHotTier.ts#L26)

<!-- END GENERATED -->
