[MemoryJS Reference](../../index.md) / [search](index.md) / TieredIndex

# TieredIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/TieredIndex.ts:75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/TieredIndex.ts#L75)

**Usage**

```ts
new TieredIndex(options)
```

Three-tier (hot, warm, optional cold) composer. Implementations of the tier interfaces are caller-provided so this module stays decoupled from the concrete tier classes — tests use `InMemoryTier` everywhere; production wires `LRUHotTier` + `DiskWarmTier` + `BrotliColdTier`.

## Import

```ts
import { TieredIndex } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class TieredIndex
new TieredIndex<V>(options: TieredIndexOptions<V>): TieredIndex<V>
```

## Public Members

<a id="member-get"></a>
- `get(key: string): Promise<V | undefined>` — *Unverified: no doc comment*
<a id="member-put"></a>
- `put(key: string, value: V): Promise<void>` — *Unverified: no doc comment*
<a id="member-delete"></a>
- `delete(key: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(key: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size(): Promise<number>` — *Unverified: no doc comment*
<a id="member-stats"></a>
- `stats(): TierAccessStats` — Snapshot of access counters.
<a id="member-recorddemotion"></a>
- `recordDemotion(): void` — Notify the composer that a demotion occurred. The hot and warm tiers fire this through their `onEvict` callbacks (wired by `chainEvictions` below) so the composer can count.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every entry across every tier + reset stats.

## Examples

**In[1]:=**
```ts
const tiered = new TieredIndex<PostingList>({
  hot: new LRUHotTier({ maxEntries: 10_000 }),
  warm: new DiskWarmTier({ filePath: '/data/warm.jsonl', maxEntries: 100_000 }),
  cold: new BrotliColdTier({ filePath: '/data/cold.jsonl.br' }),
});
await tiered.put('term', postings);
const got = await tiered.get('term');  // hot hit, no disk read
```
*Not executed during generation.*

## See Also

[`buildTieredIndex`](buildTieredIndex.md) · [`TieredIndexBuildOptions`](TieredIndexBuildOptions.md) · [`TieredIndexOptions`](TieredIndexOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/TieredIndex.ts#L75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/TieredIndex.ts#L75)

<!-- END GENERATED -->
