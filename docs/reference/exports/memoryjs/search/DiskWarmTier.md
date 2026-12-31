[MemoryJS Reference](../../index.md) / [search](index.md) / DiskWarmTier

# DiskWarmTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/DiskWarmTier.ts:103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/DiskWarmTier.ts#L103)

**Usage**

```ts
new DiskWarmTier(options)
```

Durable JSONL-backed warm tier.

## Import

```ts
import { DiskWarmTier } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class DiskWarmTier<V>
new DiskWarmTier<V>(options: DiskWarmTierOptions<V>): DiskWarmTier<V>
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-put"></a>
- `put(key: string, value: V): Promise<void>` — Sets `key` and rewrites the file. A failed flush restores the previous entry. A subclass can override this to add its own bookkeeping.
<a id="member-getevictioncount"></a>
- `getEvictionCount(): number` — Eviction count for diagnostics.
<a id="member-get"></a>
- `get(key: string): Promise<V | undefined>` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(key: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-delete"></a>
- `delete(key: string): Promise<boolean>` — *Unverified: no doc comment*
<a id="member-size"></a>
- `size(): Promise<number>` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): Promise<void>` — *Unverified: no doc comment*
<a id="member-reload"></a>
- `reload(): Promise<void>` — Drops the in-memory entries. The next read loads the file again, so edits made by another process become visible.

## Examples

**In[1]:=**
```ts
const warm = new DiskWarmTier<number[]>({
  filePath: './memory-warm.jsonl',
  maxEntries: 10_000,
  onEvict: (k, v) => cold.put(k, v),
});
await warm.put('alice', [1, 4, 7]);
const posting = await warm.get('alice');
```
*Not executed during generation.*

## See Also

[`DiskWarmTierOptions`](DiskWarmTierOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/DiskWarmTier.ts#L103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/DiskWarmTier.ts#L103)

<!-- END GENERATED -->
