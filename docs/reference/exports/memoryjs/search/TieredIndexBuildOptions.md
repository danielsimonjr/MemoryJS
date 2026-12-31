[MemoryJS Reference](../../index.md) / [search](index.md) / TieredIndexBuildOptions

# TieredIndexBuildOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/TieredIndex.ts:255`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/TieredIndex.ts#L255)

**Usage**

```ts
interface TieredIndexBuildOptions
```

Build a 3-tier composer with eviction callbacks wired correctly. Pass the tier *factories* rather than constructed instances, since the `onEvict` callback needs to reference the next tier — a chicken-and-egg problem that's cleanest to resolve with deferred construction.

## Import

```ts
import type { TieredIndexBuildOptions } from '@danielsimonjr/memoryjs';
```

## Details

- The composer's `recordDemotion()` is invoked from each eviction callback so `stats().demotions` reflects the actual chain.
- Tier implementations that don't take an `onEvict` option (e.g. `InMemoryTier`, `BrotliColdTier`) can be passed via plain instance factories — the eviction wiring is only meaningful for the layers that eject things.

### TypeScript signatures

```ts
interface TieredIndexBuildOptions<V>
```

## Public Members

<a id="member-makehot"></a>
- `makeHot: (onEvict: (key: string, value: V) => void) => IIndexTier<string, V>` — Factory for the hot tier. Receives the `onEvict` callback that demotes to warm; pass it through to the tier constructor.
<a id="member-makewarm"></a>
- `makeWarm: (onEvict: (key: string, value: V) => void) => IIndexTier<string, V>` — Factory for the warm tier. Receives the `onEvict` callback that demotes to cold (or is a no-op when no cold tier is present).
<a id="member-makecold"></a>
- `makeCold?: (() => IIndexTier<string, V>)` — Optional cold-tier factory. When omitted, warm-tier evictions are dropped.

## Examples

**In[1]:=**
```ts
const tiered = buildTieredIndex<PostingList>({
  makeHot: (onEvict) => new LRUHotTier({ maxEntries: 10_000, onEvict }),
  makeWarm: (onEvict) => new DiskWarmTier({ filePath: '/data/warm.jsonl', onEvict, maxEntries: 100_000 }),
  makeCold: () => new BrotliColdTier({ filePath: '/data/cold.jsonl.br' }),
});
```
*Not executed during generation.*

## See Also

[`buildTieredIndex`](buildTieredIndex.md) · [`TieredIndex`](TieredIndex.md) · [`TieredIndexOptions`](TieredIndexOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/TieredIndex.ts#L255`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/TieredIndex.ts#L255)

<!-- END GENERATED -->
