[MemoryJS Reference](../../index.md) / [search](index.md) / IndexMemoryUsage

# IndexMemoryUsage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/OptimizedInvertedIndex.ts:27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/OptimizedInvertedIndex.ts#L27)

**Usage**

```ts
interface IndexMemoryUsage
```

Statistics about memory usage.

## Import

```ts
import type { IndexMemoryUsage } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface IndexMemoryUsage
```

## Public Members

<a id="member-postinglistbytes"></a>
- `postingListBytes: number` — Total bytes used by posting lists
<a id="member-idmapbytes"></a>
- `idMapBytes: number` — Total bytes used by ID map
<a id="member-termindexbytes"></a>
- `termIndexBytes: number` — Total bytes used by term index
<a id="member-totalbytes"></a>
- `totalBytes: number` — Total estimated memory usage in bytes
<a id="member-termcount"></a>
- `termCount: number` — Number of unique terms
<a id="member-documentcount"></a>
- `documentCount: number` — Number of documents indexed

## See Also

[`OptimizedInvertedIndex`](OptimizedInvertedIndex.md) · [`PostingListResult`](PostingListResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/OptimizedInvertedIndex.ts#L27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/OptimizedInvertedIndex.ts#L27)

<!-- END GENERATED -->
