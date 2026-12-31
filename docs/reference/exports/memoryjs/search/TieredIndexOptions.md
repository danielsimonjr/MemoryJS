[MemoryJS Reference](../../index.md) / [search](index.md) / TieredIndexOptions

# TieredIndexOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/TieredIndex.ts:51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/TieredIndex.ts#L51)

**Usage**

```ts
interface TieredIndexOptions
```

The tier instances that a `TieredIndex` composes: hot, warm and an optional cold tier.

## Import

```ts
import type { TieredIndexOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface TieredIndexOptions<V>
```

## Public Members

<a id="member-hot"></a>
- `hot: IIndexTier<string, V>` — *Unverified: no doc comment*
<a id="member-warm"></a>
- `warm: IIndexTier<string, V>` — *Unverified: no doc comment*
<a id="member-cold"></a>
- `cold?: IIndexTier<string, V>` — *Unverified: no doc comment*

## See Also

[`buildTieredIndex`](buildTieredIndex.md) · [`TieredIndex`](TieredIndex.md) · [`TieredIndexBuildOptions`](TieredIndexBuildOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/TieredIndex.ts#L51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/tiered/TieredIndex.ts#L51)

<!-- END GENERATED -->
