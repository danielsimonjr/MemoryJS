[MemoryJS Reference](../../index.md) / [search](index.md) / LSHVectorStoreOptions

# LSHVectorStoreOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/LSHVectorStore.ts:6`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LSHVectorStore.ts#L6)

**Usage**

```ts
interface LSHVectorStoreOptions
```

Tuning controls for opt-in approximate angular nearest-neighbor retrieval.

## Import

```ts
import type { LSHVectorStoreOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LSHVectorStoreOptions
```

## Public Members

<a id="member-tables"></a>
- `tables?: number` — Independent hash tables (default 12). More tables improve recall at a memory cost.
<a id="member-bits"></a>
- `bits?: number` — Hyperplanes per table, 1..20 (default 8). More bits reduce candidate counts.
<a id="member-multiprobe"></a>
- `multiProbe?: boolean` — Also probe each one-bit neighbour bucket (default true).
<a id="member-exactthreshold"></a>
- `exactThreshold?: number` — Use exact search at or below this corpus size (default 256).
<a id="member-seed"></a>
- `seed?: number` — Deterministic projection seed (default 42).

## See Also

[`LSHVectorStore`](LSHVectorStore.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LSHVectorStore.ts#L6`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LSHVectorStore.ts#L6)

<!-- END GENERATED -->
