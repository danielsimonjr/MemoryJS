[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressedCacheStats

# CompressedCacheStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressedCache.ts:80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressedCache.ts#L80)

**Usage**

```ts
interface CompressedCacheStats
```

Statistics about the cache state.

## Import

```ts
import type { CompressedCacheStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressedCacheStats
```

## Public Members

<a id="member-total"></a>
- `total: number` — Total number of entries in the cache
<a id="member-compressed"></a>
- `compressed: number` — Number of compressed entries
<a id="member-uncompressed"></a>
- `uncompressed: number` — Number of uncompressed (hot) entries
<a id="member-memorysaved"></a>
- `memorySaved: number` — Estimated memory saved by compression in bytes
<a id="member-totaloriginalsize"></a>
- `totalOriginalSize: number` — Total original size of all entries in bytes
<a id="member-totalcompressedsize"></a>
- `totalCompressedSize: number` — Total compressed size in bytes
<a id="member-hits"></a>
- `hits: number` — Cache hit count since creation
<a id="member-misses"></a>
- `misses: number` — Cache miss count since creation
<a id="member-compressions"></a>
- `compressions: number` — Number of compressions performed
<a id="member-decompressions"></a>
- `decompressions: number` — Number of decompressions performed
<a id="member-skippedsmallentries"></a>
- `skippedSmallEntries: number` — Phase 12 Sprint 6: Number of entries skipped due to size
<a id="member-skippedpoorratio"></a>
- `skippedPoorRatio: number` — Phase 12 Sprint 6: Number of entries skipped due to poor ratio
<a id="member-avgcompressionratio"></a>
- `avgCompressionRatio: number` — Phase 12 Sprint 6: Average compression ratio (0-1)
<a id="member-estimatedmemorybytes"></a>
- `estimatedMemoryBytes: number` — Phase 12 Sprint 6: Estimated memory usage in bytes

## See Also

[`CompressedCache`](CompressedCache.md) · [`CompressedCacheOptions`](CompressedCacheOptions.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressedCache.ts#L80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressedCache.ts#L80)

<!-- END GENERATED -->
