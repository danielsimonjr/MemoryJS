[MemoryJS Reference](../../index.md) / [core](index.md) / GraphTraversal

# GraphTraversal

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/GraphTraversal.ts:139`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/GraphTraversal.ts#L139)

**Usage**

```ts
new GraphTraversal(storage)
```

Graph traversal algorithms for knowledge graph analysis.

## Import

```ts
import { GraphTraversal } from '@danielsimonjr/memoryjs';
```

## Details

- Provides BFS, DFS, shortest path finding, connected component detection, and centrality metrics for analyzing graph structure.

### TypeScript signatures

```ts
class GraphTraversal
new GraphTraversal(storage: GraphStorage | IGraphStorage): GraphTraversal
```

## Public Members

<a id="member-setaccesstracker"></a>
- `setAccessTracker(tracker: AccessTracker): void` — Set the AccessTracker for optional access tracking. When set, traversal methods can track access to visited entities.
<a id="member-getneighborswithrelations"></a>
- `getNeighborsWithRelations(entityName: string, options?: TraversalOptions): Array<{ neighbor: string; relation: Relation; }>` — Get neighbors of a node based on traversal direction and filters. R7: when `options.lookFor` is set, the same neighbor set is ranked by similarity between `lookFor` and each neighbor's descriptor (`name + relationType + first observation characters`) and the method returns a Promise of neighbors ordered best-first, each annotated with `lookForScore`. Ranking uses `options.semanticSearch` when provided (structural `calculateSimilarity(a, b)` surface, sync or async); otherwise it falls back to lexical token-overlap (Jaccard) scoring. Without `lookFor` the method stays fully synchronous and unchanged.
- `getNeighborsWithRelations(entityName: string, options: TraversalOptions & LookForOptions & { lookFor: string; }): Promise<RankedNeighborWithRelation[]>` — *Overload*
<a id="member-bfs"></a>
- `bfs(startEntity: string, options?: TraversalOptions): TraversalResult` — Breadth-First Search traversal starting from a given entity.
<a id="member-dfs"></a>
- `dfs(startEntity: string, options?: TraversalOptions): TraversalResult` — Depth-First Search traversal starting from a given entity.
<a id="member-findshortestpath"></a>
- `findShortestPath(source: string, target: string, options?: TraversalOptionsWithTracking): Promise<PathResult | null>` — Find the shortest path between two entities using BFS.
<a id="member-findpathwithin"></a>
- `findPathWithin(source: string, target: string, maxDepth?: number, options?: TraversalOptionsWithTracking): Promise<PathResult | null>` — Find the shortest path between two entities within a bounded number of hops (R2 evidence-path support). Depth-bounded BFS: identical semantics to findShortestPath but stops exploring beyond `maxDepth` hops, so worst-case cost is bounded on large graphs. Returns null when no path exists within the cap (a longer path may still exist).
<a id="member-findallpaths"></a>
- `findAllPaths(source: string, target: string, maxDepth?: number, options?: FindAllPathsOptions): Promise<PathResult[]>` — Find all paths between two entities up to a maximum depth. Phase 9B: Supports cancellation via AbortSignal in options.
<a id="member-findconnectedcomponents"></a>
- `findConnectedComponents(): Promise<ConnectedComponentsResult>` — Find all connected components in the graph. Uses BFS to find all weakly connected components (treating the graph as undirected).
<a id="member-calculatedegreecentrality"></a>
- `calculateDegreeCentrality(direction?: 'in' | 'out' | 'both', topN?: number): Promise<CentralityResult>` — Calculate degree centrality for all entities. Degree centrality is the number of connections an entity has, normalized by the maximum possible connections.
<a id="member-calculatebetweennesscentrality"></a>
- `calculateBetweennessCentrality(options?: { topN?: number; chunkSize?: number; onProgress?: (progress: number) => void; approximate?: boolean; sampleRate?: number; }): Promise<CentralityResult>` — Calculate betweenness centrality for all entities. Betweenness centrality measures how often a node appears on shortest paths between other nodes. Uses Brandes' algorithm for efficiency.
<a id="member-calculatepagerank"></a>
- `calculatePageRank(dampingFactor?: number, maxIterations?: number, tolerance?: number, topN?: number): Promise<CentralityResult>` — Calculate PageRank centrality for all entities. PageRank measures importance based on incoming connections from other important nodes. Uses iterative power method.
<a id="member-calculatehits"></a>
- `calculateHITS(maxIter?: number, tolerance?: number, topN?: number): Promise<{ hubs: CentralityResult; authorities: CentralityResult; iterations: number; converged: boolean; }>` — Calculate HITS (Hyperlink-Induced Topic Search) hub and authority scores. Kleinberg's algorithm: a node has a high authority score when it is pointed to by many high-hub nodes; it has a high hub score when it points to many high-authority nodes. Reaches a fixed point via power iteration with L2-norm normalisation each step. Useful for distinguishing "connector" entities (hubs) from "expert" entities (authorities) — graphs where degree centrality conflates the two will show different rankings between `hubs` and `authorities`.
<a id="member-findcliques"></a>
- `findCliques(options?: { minSize?: number; maxCliques?: number; }): Promise<string[][]>` — Find all maximal cliques in the (undirected projection of the) graph via the Bron-Kerbosch algorithm with pivot selection. A clique is a set of entities where every pair is connected (the undirected projection ignores edge direction — A→B or B→A both count). "Maximal" means the set cannot be extended by adding another entity.
<a id="member-findcommunities"></a>
- `findCommunities(options?: { maxIter?: number; tolerance?: number; }): Promise<{ communities: Map<string, number>; modularity: number; levels: number; }>` — Detect communities via the Louvain method (modularity maximisation). Operates on the undirected projection of the graph. Each entity ends up assigned to a community ID; the modularity score Q ∈ [-1, 1] indicates how well the partition separates densely-connected groups from each other (Q > 0.3 is typically considered a meaningful cluster structure). The implementation is the classic two-phase Louvain: phase 1 greedily moves nodes to neighbouring communities while modularity gains are positive; phase 2 contracts each community into a super-node and repeats. Iterates until no further phase-1 improvement is possible.

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/GraphTraversal.ts#L139`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/GraphTraversal.ts#L139)

<!-- END GENERATED -->
