[MemoryJS Reference](../../index.md) / [search](index.md) / DiskWarmTier

# DiskWarmTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/DiskWarmTier.ts:103`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/DiskWarmTier.ts#L103)

**Usage**

```ts
new DiskWarmTier(options)
```

Durable JSONL-backed warm tier.

## Import

```ts
import { DiskWarmTier } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class DiskWarmTier
new DiskWarmTier<V>(options: DiskWarmTierOptions<V>): DiskWarmTier<V>
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — Stable name for diagnostics (e.g. `'hot'`, `'warm'`, `'cold'`).
<a id="member-put"></a>
- `put(key: string, value: V): Promise<void>` — Sets `key` and rewrites the file. A failed flush restores the previous entry. A subclass can override this to add its own bookkeeping.
<a id="member-getevictioncount"></a>
- `getEvictionCount(): number` — Eviction count for diagnostics.
<a id="member-get"></a>
- `get(key: string): Promise<V>` — Look up a value. Returns `undefined` when absent.
<a id="member-has"></a>
- `has(key: string): Promise<boolean>` — Whether the tier has any value for `key` (without producing it).
<a id="member-delete"></a>
- `delete(key: string): Promise<boolean>` — Remove a value. Returns `true` when something was removed.
<a id="member-size"></a>
- `size(): Promise<number>` — Total entry count in this tier.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every entry.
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
- Source [`src/search/tiered/DiskWarmTier.ts#L103`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/DiskWarmTier.ts#L103)

<!-- END GENERATED -->
