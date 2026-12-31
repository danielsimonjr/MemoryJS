[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressedCache

# CompressedCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/compressedCache.ts:141`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressedCache.ts#L141)

**Usage**

```ts
new CompressedCache(options)
```

LRU cache with automatic compression of old entries.

## Import

```ts
import { CompressedCache } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** Use `CompressedMap<string, Entity>` from
`src/utils/compression/CompressedMap.ts` instead. `CompressedMap` is the
generic replacement already wired into `ManagerContext`. No behaviour
change in this class; it is scheduled for removal in v5.
- Reduces memory footprint by compressing infrequently accessed entries using brotli compression. Hot (recently accessed) entries stay uncompressed for fast access.

## TypeScript Signatures

```ts
class CompressedCache
new CompressedCache(options?: CompressedCacheOptions): CompressedCache
```

## Public Members

<a id="member-get"></a>
- `get(name: string): Entity | undefined` — Get an entity from the cache.  If the entity is compressed, it will be decompressed on access. The entry is marked as recently accessed to prevent re-compression.
<a id="member-set"></a>
- `set(name: string, entity: Entity): void` — Store an entity in the cache.  Entries are stored uncompressed initially. Old entries may be compressed automatically based on cache settings.
<a id="member-has"></a>
- `has(name: string): boolean` — Check if an entity exists in the cache.
<a id="member-delete"></a>
- `delete(name: string): boolean` — Delete an entity from the cache.
<a id="member-clear"></a>
- `clear(): void` — Clear all entries from the cache.
<a id="member-size"></a>
- `size: number` — Get the number of entries in the cache.
<a id="member-keys"></a>
- `keys(): IterableIterator<string>` — Get all entity names in the cache.
<a id="member-getstats"></a>
- `getStats(): CompressedCacheStats` — Get comprehensive cache statistics.
<a id="member-compressoldentries"></a>
- `compressOldEntries(): number` — Force compression of entries older than the threshold.  Called automatically after set() when autoCompress is enabled. Can be called manually to trigger compression on demand.
<a id="member-decompressall"></a>
- `decompressAll(): number` — Decompress all entries in the cache.  Useful when preparing for bulk operations or export.
<a id="member-getallentities"></a>
- `getAllEntities(): Entity[]` — Get all entities from the cache (decompressing as needed).
<a id="member-entries"></a>
- `entries(): IterableIterator<{ name: string; compressed: boolean; originalSize: number; lastAccessed: number; }>` — Iterate over all entries with their compression status.  Does not decompress entries - useful for inspection.

## Examples

**In[1]:=**
```ts
const cache = new CompressedCache({
  maxUncompressed: 500,
  compressionThresholdMs: 60000 // 1 minute
});

// Store entity
cache.set('Alice', { name: 'Alice', entityType: 'person', observations: [] });

// Retrieve entity (decompresses if needed)
const entity = cache.get('Alice');

// Check stats
const stats = cache.getStats();
console.log(`Memory saved: ${stats.memorySaved} bytes`);
```
*Not executed during generation.*

## See Also

[`CompressedCacheOptions`](CompressedCacheOptions.md) · [`CompressedCacheStats`](CompressedCacheStats.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressedCache.ts#L141`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/compressedCache.ts#L141)

<!-- END GENERATED -->
