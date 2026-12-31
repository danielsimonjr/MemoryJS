[MemoryJS Reference](../../index.md) / [search](index.md) / DiskWarmTierOptions

# DiskWarmTierOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/DiskWarmTier.ts:67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/DiskWarmTier.ts#L67)

**Usage**

```ts
interface DiskWarmTierOptions
```

Options for `DiskWarmTier`: sidecar file path, name, entry bound and eviction callback.

## Import

```ts
import type { DiskWarmTierOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DiskWarmTierOptions<V>
```

## Public Members

<a id="member-filepath"></a>
- `filePath: string` — Sidecar file path.
<a id="member-name"></a>
- `name?: string` — Stable name for diagnostics. Default: `'warm'`.
<a id="member-maxentries"></a>
- `maxEntries?: number` — Optional bound on entries kept in the warm tier. When set, `put` evicts the oldest (by insertion order) entries via `onEvict` once over the bound. Default: unbounded.
<a id="member-onevict"></a>
- `onEvict?: (key: string, value: V) => void` — Eviction callback (wires to cold tier).
<a id="member-compactevery"></a>
- `compactEvery?: number` — Append mode. When set to a positive integer, writes append one record and a full rewrite runs once `compactEvery` records have been appended since the last rewrite. Default: `undefined`, which rewrites the whole file on every mutation.

## See Also

[`DiskWarmTier`](DiskWarmTier.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/DiskWarmTier.ts#L67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/DiskWarmTier.ts#L67)

<!-- END GENERATED -->
