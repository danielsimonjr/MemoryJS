[MemoryJS Reference](../../index.md) / [search](index.md) / GraphRankPriorOptions

# GraphRankPriorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/GraphRankPrior.ts:32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/GraphRankPrior.ts#L32)

**Usage**

```ts
interface GraphRankPriorOptions
```

Options for {@link GraphRankPrior}.

## Import

```ts
import type { GraphRankPriorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GraphRankPriorOptions
```

## Public Members

<a id="member-maxpagerankentities"></a>
- `maxPageRankEntities?: number` — Entity-count threshold above which the PageRank computation is skipped and the normalized connectivity signal falls back to degree centrality. Default: 50 000.
<a id="member-dampingfactor"></a>
- `dampingFactor?: number` — PageRank damping factor (default: 0.85).
<a id="member-events"></a>
- `events?: GraphEventEmitter` — Event emitter to subscribe to for cache invalidation. When provided, entity:created/updated/deleted, relation:created/deleted, and graph:saved events mark the cached scores stale (lazy recompute on next access). graph:saved matters because manager-level batch mutations (create/delete entities and relations) persist via a full `saveGraph` and emit no per-item events.
<a id="member-invalidationdebouncems"></a>
- `invalidationDebounceMs?: number` — Debounce window (ms) for event-driven invalidation. During the window the stale cache keeps being served and further invalidation triggers coalesce into a single deferred invalidation; when the window elapses the cache is dropped and the next access recomputes once.  Default 0 = invalidate immediately on every qualifying event (the pre-existing behavior). Direct calls to {@link GraphRankPrior.invalidate} are always immediate regardless of this setting.

## See Also

[`DEFAULT_MAX_PAGERANK_ENTITIES`](DEFAULT_MAX_PAGERANK_ENTITIES.md) · [`GraphRankPrior`](GraphRankPrior.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/GraphRankPrior.ts#L32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/GraphRankPrior.ts#L32)

<!-- END GENERATED -->
