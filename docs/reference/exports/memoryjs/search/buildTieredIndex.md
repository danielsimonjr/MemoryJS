[MemoryJS Reference](../../index.md) / [search](index.md) / buildTieredIndex

# buildTieredIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/tiered/TieredIndex.ts:279`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/TieredIndex.ts#L279)

**Usage**

```ts
buildTieredIndex(options)
```

Build a `TieredIndex` with the eviction chain wired: hot evicts to warm, warm evicts to cold.

## Import

```ts
import { buildTieredIndex } from '@danielsimonjr/memoryjs';
```

## Details

- The function builds cold first, then warm, then hot, so each callback can reference the next tier. Without a cold tier, warm evictions are dropped.
- **Param:** options - Factories for the hot, warm and optional cold tiers
- **Returns:** The composed three-tier index

### TypeScript signatures

```ts
function buildTieredIndex<V>(options: TieredIndexBuildOptions<V>): TieredIndex<V>
```

## See Also

[`TieredIndex`](TieredIndex.md) · [`TieredIndexBuildOptions`](TieredIndexBuildOptions.md) · [`TieredIndexOptions`](TieredIndexOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/TieredIndex.ts#L279`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/TieredIndex.ts#L279)

<!-- END GENERATED -->
