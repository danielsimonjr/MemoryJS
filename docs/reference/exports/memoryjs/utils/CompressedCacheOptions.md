[MemoryJS Reference](../../index.md) / [utils](index.md) / CompressedCacheOptions

# CompressedCacheOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/compressedCache.ts:38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressedCache.ts#L38)

**Usage**

```ts
interface CompressedCacheOptions
```

Options for CompressedCache configuration.

## Import

```ts
import type { CompressedCacheOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressedCacheOptions
```

## Public Members

<a id="member-maxuncompressed"></a>
- `maxUncompressed?: number` — Maximum number of uncompressed (hot) entries to keep. Entries beyond this limit may be compressed.
<a id="member-compressionthresholdms"></a>
- `compressionThresholdMs?: number` — Time in milliseconds before an entry is eligible for compression. Entries accessed within this time window stay uncompressed.
<a id="member-autocompress"></a>
- `autoCompress?: boolean` — Whether to enable automatic compression. If false, entries are never automatically compressed.
<a id="member-mincompressionsize"></a>
- `minCompressionSize?: number` — Minimum entry size in bytes before compression is applied. Entries smaller than this are not compressed (overhead exceeds benefit). Phase 12 Sprint 6: Adaptive compression.
<a id="member-mincompressionratio"></a>
- `minCompressionRatio?: number` — Minimum compression ratio to keep entry compressed. If compression achieves less than this ratio, entry stays uncompressed. Phase 12 Sprint 6: Adaptive compression.

## See Also

[`CompressedCache`](CompressedCache.md) · [`CompressedCacheStats`](CompressedCacheStats.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/compressedCache.ts#L38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/compressedCache.ts#L38)

<!-- END GENERATED -->
