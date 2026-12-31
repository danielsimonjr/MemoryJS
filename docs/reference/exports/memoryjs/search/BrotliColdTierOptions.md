[MemoryJS Reference](../../index.md) / [search](index.md) / BrotliColdTierOptions

# BrotliColdTierOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/BrotliColdTier.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/BrotliColdTier.ts#L41)

**Usage**

```ts
interface BrotliColdTierOptions
```

Configuration for `BrotliColdTier`.

## Import

```ts
import type { BrotliColdTierOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BrotliColdTierOptions
```

## Public Members

<a id="member-filepath"></a>
- `filePath: string` — Path to the compressed shard file.
<a id="member-name"></a>
- `name?: string` — Stable name for diagnostics. Default: `'cold'`.
<a id="member-quality"></a>
- `quality?: number` — Brotli compression quality (0-11). Higher = smaller files, slower writes. Default: 6 (matches `COMPRESSION_CONFIG.BROTLI_QUALITY_BATCH` — a balanced compression-ratio / speed point used elsewhere in the codebase).

## See Also

[`BrotliColdTier`](BrotliColdTier.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/BrotliColdTier.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/BrotliColdTier.ts#L41)

<!-- END GENERATED -->
