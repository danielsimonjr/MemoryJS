[MemoryJS Reference](../../index.md) / [search](index.md) / ITieredIndex

# ITieredIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/ITieredIndex.ts:95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L95)

**Usage**

```ts
interface ITieredIndex
```

Composer interface — what callers see. Implementations decide how many tiers they wrap and the promotion/demotion policy.

## Import

```ts
import type { ITieredIndex } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ITieredIndex<K, V>
```

## Public Members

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
<a id="member-stats"></a>
- `stats(): TierAccessStats` — Snapshot of access counters.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every entry across every tier + reset stats.

## Examples

**In[1]:=**
```ts
const index = new HotOnlyIndex<string, PostingList>();
await index.put('alice', postingList);
const list = await index.get('alice');
const stats = index.stats();
console.log(`Hit rate: ${stats.hits / (stats.hits + stats.misses)}`);
```
*Not executed during generation.*

## See Also

[`IIndexTier`](IIndexTier.md) · [`TierAccessStats`](TierAccessStats.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/ITieredIndex.ts#L95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L95)

<!-- END GENERATED -->
