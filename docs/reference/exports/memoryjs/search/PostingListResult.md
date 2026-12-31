[MemoryJS Reference](../../index.md) / [search](index.md) / PostingListResult

# PostingListResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/OptimizedInvertedIndex.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/OptimizedInvertedIndex.ts#L45)

**Usage**

```ts
interface PostingListResult
```

Result from a posting list lookup.

## Import

```ts
import type { PostingListResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PostingListResult
```

## Public Members

<a id="member-term"></a>
- `term: string` — Term that was looked up
<a id="member-docids"></a>
- `docIds: Uint32Array<ArrayBufferLike>` — Document IDs containing the term (sorted)

## See Also

[`IndexMemoryUsage`](IndexMemoryUsage.md) · [`OptimizedInvertedIndex`](OptimizedInvertedIndex.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/OptimizedInvertedIndex.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/OptimizedInvertedIndex.ts#L45)

<!-- END GENERATED -->
