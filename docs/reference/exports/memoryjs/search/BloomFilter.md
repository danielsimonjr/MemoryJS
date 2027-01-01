[MemoryJS Reference](../../index.md) / [search](index.md) / BloomFilter

# BloomFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/BloomFilter.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BloomFilter.ts#L51)

**Usage**

```ts
new BloomFilter(capacity, falsePositiveRate?)
```

A bit-array-backed Bloom filter. Backed by `Uint8Array` so each bit costs 1/8 byte. Supports `add` / `mayContain` / `clear` / `size`.

## Import

```ts
import { BloomFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BloomFilter
new BloomFilter(capacity: number, falsePositiveRate?: number): BloomFilter
```

## Public Members

<a id="member-add"></a>
- `add(item: string): void` — Add an item to the filter.
<a id="member-maycontain"></a>
- `mayContain(item: string): boolean` — Test for membership. Returns `true` when the item *may* be in the filter (false positives possible) and `false` when the item is definitely absent.
<a id="member-clear"></a>
- `clear(): void` — Reset every bit.
<a id="member-size"></a>
- `size(): number` — Number of items added since the last `clear()`.
<a id="member-parameters"></a>
- `parameters(): { bitCount: number; hashCount: number; bytes: number; }` — Filter parameters for diagnostics.

## Examples

**In[1]:=**
```ts
const bf = new BloomFilter(1000, 0.01); // ~1% FPR, ~10k bits
bf.add('alice');
bf.mayContain('alice');     // true
bf.mayContain('alice2');    // false (probably)
```
*Not executed during generation.*

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md) · [`BM25Config`](BM25Config.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BloomFilter.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BloomFilter.ts#L51)

<!-- END GENERATED -->
