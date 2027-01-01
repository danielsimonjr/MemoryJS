[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressedMap

# CompressedMap

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/compression/CompressedMap.ts:61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/CompressedMap.ts#L61)

**Usage**

```ts
new CompressedMap(options?)
```

A map that keeps recent entries uncompressed and compresses older entries.

## Import

```ts
import { CompressedMap } from '@danielsimonjr/memoryjs';
```

## Details

- The constructor throws when `hotThreshold` is not a positive integer.

### TypeScript signatures

```ts
class CompressedMap<K, V>
new CompressedMap<K, V>(options?: CompressedMapOptions<V>): CompressedMap<K, V>
```

## Public Members

<a id="member-size"></a>
- `size: number` — *Unverified: no doc comment*
<a id="member-has"></a>
- `has(key: K): boolean` — *Unverified: no doc comment*
<a id="member-get"></a>
- `get(key: K): V | undefined` — *Unverified: no doc comment*
<a id="member-set"></a>
- `set(key: K, value: V): CompressedMap<K, V>` — *Unverified: no doc comment*
<a id="member-delete"></a>
- `delete(key: K): boolean` — *Unverified: no doc comment*
<a id="member-clear"></a>
- `clear(): void` — *Unverified: no doc comment*
<a id="member-currententries"></a>
- `currentEntries(): number` — Entry-count adapter for coordinated cache-pressure eviction.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Drop cold (oldest-demoted) entries first, then oldest hot entries, without decompressing values.
<a id="member-stats"></a>
- `stats(): { hotCount: number; coldCount: number; coldBytes: number; uncompressedBytesEstimate: number; }` — Diagnostic snapshot: counts of hot vs cold entries + approx-bytes savings.
<a id="member-entries"></a>
- `entries(): IterableIterator<[K, V]>` — Yields `[key, value]` pairs. **Order: hot entries (insertion order) first, then cold entries (insertion order).** This is NOT global insertion order — differs from native `Map`. A user calling `new Map([...compressedMap])` will get keys grouped by tier, not by original insertion sequence. **Iteration does NOT promote cold entries to hot.** Decompression cost is paid per call; iterating twice decompresses each cold entry twice. Callers that need to update entries in-place should iterate `keys()` and then use `get()`/`set()`, which respect the LRU and promote-on-access.
<a id="member-keys"></a>
- `keys(): IterableIterator<K>` — Hot keys (insertion order) followed by cold keys (insertion order). See `entries()` for the contract.
<a id="member-values"></a>
- `values(): IterableIterator<V>` — Hot values (insertion order) followed by cold values (insertion order, decompressed on-the-fly). See `entries()` for the contract.

## See Also

[`CompressedMapOptions`](CompressedMapOptions.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compression/CompressedMap.ts#L61`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compression/CompressedMap.ts#L61)

<!-- END GENERATED -->
