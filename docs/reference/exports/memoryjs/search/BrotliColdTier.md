[MemoryJS Reference](../../index.md) / [search](index.md) / BrotliColdTier

# BrotliColdTier

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/tiered/BrotliColdTier.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/BrotliColdTier.ts#L73)

**Usage**

```ts
new BrotliColdTier(options)
```

Brotli-compressed cold tier. The whole shard is a single brotli-compressed JSONL stream. Mutations recompress + rewrite the entire file; reads decompress once and cache the parsed map.

## Import

```ts
import { BrotliColdTier } from '@danielsimonjr/memoryjs';
```

## Details

- Assumes a single writer at a time — concurrent mutations from separate processes against the same shard path will produce lost writes. In-process operations are serialized across all keys, including reads and reloads, so overlapping callers observe only committed state.

### TypeScript signatures

```ts
class BrotliColdTier<V>
new BrotliColdTier<V>(options: BrotliColdTierOptions): BrotliColdTier<V>
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-compressedbytes"></a>
- `compressedBytes(): Promise<number>` — Number of bytes the on-disk shard takes after the last flush. Returns `0` when the shard file does not yet exist (no writes have been flushed). Useful for monitoring + tests that assert compression effectiveness.
<a id="member-put"></a>
- `put(key: string, value: V): Promise<void>` — Sets `key` and rewrites the file. A failed flush restores the previous entry. A subclass can override this to add its own bookkeeping.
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
const tier = new BrotliColdTier<PostingList>({ filePath: './index-cold.br' });
await tier.put('alice', postingList);
const got = await tier.get('alice');
const bytes = await tier.compressedBytes();
```
*Not executed during generation.*

## See Also

[`BrotliColdTierOptions`](BrotliColdTierOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/BrotliColdTier.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/BrotliColdTier.ts#L73)

<!-- END GENERATED -->
