[MemoryJS Reference](../../index.md) / [search](index.md) / GraphRankPrior

# GraphRankPrior

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/GraphRankPrior.ts:92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/GraphRankPrior.ts#L92)

**Usage**

```ts
new GraphRankPrior(source, options?)
```

Provides cached graph-connectivity ranking signals (PageRank + degree).

## Import

```ts
import { GraphRankPrior } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class GraphRankPrior
new GraphRankPrior(source: GraphTraversal | GraphStorage, options?: GraphRankPriorOptions): GraphRankPrior
```

## Public Members

<a id="member-getpagerank"></a>
- `getPageRank(entityName: string): Promise<number>` — Get the raw PageRank score for an entity. Returns 0 for unknown entities, and 0 for all entities when the graph exceeded `maxPageRankEntities` (degree-only fallback — use getScores for the fallback-aware normalized signal).
<a id="member-getdegree"></a>
- `getDegree(entityName: string): Promise<number>` — Get the raw degree (incident relation count, both directions) for an entity. Returns 0 for unknown entities.
<a id="member-getscores"></a>
- `getScores(names: string[]): Promise<Map<string, number>>` — Get min-max-normalized connectivity scores (in [0, 1], normalized over the whole graph) for the given entity names. Uses PageRank when the graph is within `maxPageRankEntities`, degree centrality otherwise. Unknown entities map to 0.
<a id="member-neighbors"></a>
- `neighbors(entityName: string): string[]` — Get the unique one-hop neighbor names of an entity (both directions). Reads the live relation index — not part of the cached computation.
<a id="member-isdegreefallback"></a>
- `isDegreeFallback(): boolean | undefined` — Whether the last computed signal used the degree-only fallback (graph exceeded `maxPageRankEntities`). Undefined before first compute.
<a id="member-invalidate"></a>
- `invalidate(): void` — Mark the cached scores stale. The next access recomputes lazily.
<a id="member-dispose"></a>
- `dispose(): void` — Unsubscribe from all graph events and drop cached scores. The instance remains usable (scores recompute on demand) but no longer auto-invalidates.

## Examples

**In[1]:=**
```ts
const prior = new GraphRankPrior(ctx.graphTraversal, { events: storage.events });
const scores = await prior.getScores(['Alice', 'Bob']); // normalized [0, 1]
prior.dispose(); // unsubscribe from events when done
```
*Not executed during generation.*

## See Also

[`DEFAULT_MAX_PAGERANK_ENTITIES`](DEFAULT_MAX_PAGERANK_ENTITIES.md) · [`GraphRankPriorOptions`](GraphRankPriorOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/GraphRankPrior.ts#L92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/GraphRankPrior.ts#L92)

<!-- END GENERATED -->
