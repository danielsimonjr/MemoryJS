/**
 * Graph Traversal
 *
 * Phase 4 Sprints 6-8: Graph traversal algorithms for knowledge graph analysis.
 * Includes BFS, DFS, shortest path, all paths, connected components, and centrality.
 *
 * @module core/GraphTraversal
 */

import type {
  Relation,
  ReadonlyKnowledgeGraph,
  TraversalOptions,
  TraversalResult,
  PathResult,
  ConnectedComponentsResult,
  CentralityResult,
  AccessContext,
} from '../types/index.js';
import type { GraphStorage } from './GraphStorage.js';
import type { IGraphStorage } from '../types/types.js';
import type { AccessTracker } from '../agent/AccessTracker.js';
import { checkCancellation } from '../utils/index.js';
import { jaccard, tokenizeToSet } from '../utils/textSimilarity.js';
import { walkParents } from '../utils/relationHelpers.js';
import { needsLoad } from './storageCapabilities.js';

/**
 * Structural similarity surface for NL-guided neighbor ranking (R7).
 *
 * Matches `SemanticSearch.calculateSimilarity(a, b)` structurally (no class
 * import — avoids a core → search layering dependency). Any object exposing
 * the same method works, including synchronous test fakes.
 */
export interface SimilarityProvider {
  /** Similarity between two strings in [0, 1]; may be sync or async. */
  calculateSimilarity(a: string, b: string): number | Promise<number>;
}

/**
 * R7: NL-guided neighbor retrieval options for
 * {@link GraphTraversal.getNeighborsWithRelations}.
 */
export interface LookForOptions {
  /**
   * Free-text description of the desired connection. When set, neighbors
   * are ranked by similarity between this text and a neighbor descriptor
   * (`name + relationType + leading observation characters`) and the call
   * returns a Promise.
   */
  lookFor?: string;
  /**
   * Optional semantic similarity source (structurally matches
   * `SemanticSearch`). When absent, ranking falls back to lexical
   * token-overlap (Jaccard) scoring.
   */
  semanticSearch?: SimilarityProvider;
}

/** Maximum observation characters included in a lookFor neighbor descriptor. */
const LOOKFOR_DESCRIPTOR_OBSERVATION_CHARS = 200;

/**
 * A neighbor entry optionally annotated with its lookFor ranking score.
 */
export interface RankedNeighborWithRelation {
  neighbor: string;
  relation: Relation;
  /** Similarity of this neighbor's descriptor to `lookFor` (0-1). */
  lookForScore?: number;
}

/**
 * Extended traversal options with access tracking support.
 */
export interface TraversalOptionsWithTracking extends TraversalOptions {
  /** Enable access tracking for visited nodes */
  trackAccess?: boolean;
  /** Session ID for access context */
  sessionId?: string;
  /** Task ID for access context */
  taskId?: string;
}

/** Resource caps and cancellation controls for all-path enumeration. */
export interface FindAllPathsOptions extends TraversalOptionsWithTracking {
  signal?: AbortSignal;
  /** Maximum paths returned before traversal stops (default: 1,000). */
  maxPaths?: number;
  /** Maximum nodes whose adjacency is expanded (default: 100,000). */
  maxExpansions?: number;
  /** Yield to the event loop after this many expansions (default: 1,000). */
  yieldEvery?: number;
}

export const DEFAULT_ALL_PATHS_MAX_PATHS = 1_000;
export const DEFAULT_ALL_PATHS_MAX_EXPANSIONS = 100_000;
const DEFAULT_ALL_PATHS_YIELD_EVERY = 1_000;

/** Pre-compiled traversal filter resolved once per traversal call. */
interface CompiledTraversalFilter {
  readonly direction: 'outgoing' | 'incoming' | 'both';
  readonly maxDepth: number;
  readonly relationTypeSet: ReadonlySet<string> | null;
  readonly entityTypeSet: ReadonlySet<string> | null;
}

function compileTraversalFilter(options?: TraversalOptions): CompiledTraversalFilter {
  const direction = options?.direction ?? 'both';
  const maxDepth = options?.maxDepth ?? Infinity;
  const relTypes = options?.relationTypes;
  const entTypes = options?.entityTypes;

  let relationTypeSet: Set<string> | null = null;
  if (relTypes !== undefined && relTypes.length > 0) {
    relationTypeSet = new Set<string>();
    for (let i = 0; i < relTypes.length; i++) {
      relationTypeSet.add(relTypes[i].toLowerCase());
    }
  }

  let entityTypeSet: Set<string> | null = null;
  if (entTypes !== undefined && entTypes.length > 0) {
    entityTypeSet = new Set<string>();
    for (let i = 0; i < entTypes.length; i++) {
      entityTypeSet.add(entTypes[i].toLowerCase());
    }
  }

  return { direction, maxDepth, relationTypeSet, entityTypeSet };
}

/**
 * Graph traversal algorithms for knowledge graph analysis.
 *
 * Provides BFS, DFS, shortest path finding, connected component detection,
 * and centrality metrics for analyzing graph structure.
 */
export class GraphTraversal {
  private accessTracker?: AccessTracker;

  constructor(private storage: GraphStorage | IGraphStorage) {}

  /**
   * Set the AccessTracker for optional access tracking.
   * When set, traversal methods can track access to visited entities.
   *
   * @param tracker - AccessTracker instance
   */
  setAccessTracker(tracker: AccessTracker): void {
    this.accessTracker = tracker;
  }

  /**
   * Track access for visited nodes during traversal.
   * @internal
   */
  private async trackTraversalAccess(
    nodes: string[],
    options: TraversalOptionsWithTracking
  ): Promise<void> {
    if (!this.accessTracker || nodes.length === 0) return;

    const context: AccessContext = {
      sessionId: options.sessionId,
      taskId: options.taskId,
      retrievalMethod: 'traversal',
    };

    await this.accessTracker.recordAccessBatch(nodes, context);
  }

  // ==================== Sprint 6: BFS and DFS Traversal ====================

  /**
   * Get neighbors of a node based on traversal direction and filters.
   *
   * R7: when `options.lookFor` is set, the same neighbor set is ranked by
   * similarity between `lookFor` and each neighbor's descriptor
   * (`name + relationType + first observation characters`) and the method
   * returns a Promise of neighbors ordered best-first, each annotated with
   * `lookForScore`. Ranking uses `options.semanticSearch` when provided
   * (structural `calculateSimilarity(a, b)` surface, sync or async);
   * otherwise it falls back to lexical token-overlap (Jaccard) scoring.
   * Without `lookFor` the method stays fully synchronous and unchanged.
   *
   * @param entityName - Entity to get neighbors for
   * @param options - Traversal options (plus optional lookFor ranking)
   * @returns Array of neighbor entity names with their relations
   *   (a Promise of the ranked array when `lookFor` is set)
   */
  getNeighborsWithRelations(
    entityName: string,
    options?: TraversalOptions
  ): Array<{ neighbor: string; relation: Relation }>;
  getNeighborsWithRelations(
    entityName: string,
    options: TraversalOptions & LookForOptions & { lookFor: string }
  ): Promise<RankedNeighborWithRelation[]>;
  getNeighborsWithRelations(
    entityName: string,
    options: TraversalOptions & LookForOptions = {}
  ):
    | Array<{ neighbor: string; relation: Relation }>
    | Promise<RankedNeighborWithRelation[]> {
    const neighbors = this.collectNeighborsWithRelations(entityName, options);
    if (options.lookFor === undefined) {
      return neighbors;
    }
    return this.rankNeighborsByLookFor(neighbors, options.lookFor, options.semanticSearch);
  }

  /**
   * Ensure storage indexes are populated without copying/freezing the graph.
   * Falls back to `loadGraph()` for minimal `IGraphStorage` stubs lacking `ensureLoaded()`.
   */
  private async ensureStorageLoaded(): Promise<void> {
    if (typeof this.storage.ensureLoaded === 'function') {
      if (needsLoad(this.storage)) {
        await this.storage.ensureLoaded();
      }
      return;
    }
    await this.storage.loadGraph();
  }

  /**
   * Return a read-only view of the graph without incurring a deep copy/freeze
   * when the storage exposes `cachedGraph` (all methods here only read entity
   * names and relation endpoints into fresh structures and never mutate or
   * expose the graph).
   */
  private async loadReadOnlyGraph(): Promise<ReadonlyKnowledgeGraph> {
    if (typeof this.storage.ensureLoaded === 'function') {
      if (needsLoad(this.storage)) {
        await this.storage.ensureLoaded();
      }
      if (this.storage.cachedGraph) {
        return this.storage.cachedGraph;
      }
    }
    return await this.storage.loadGraph();
  }

  /**
   * Zero-allocation neighbor iterator using a pre-compiled traversal filter.
   * Preserves exact outgoing-then-incoming edge ordering and self-loop skipping.
   */
  private forEachNeighbor(
    entityName: string,
    filter: CompiledTraversalFilter,
    onEdge: (neighbor: string, relation: Relation) => void
  ): void {
    const dir = filter.direction;
    const relSet = filter.relationTypeSet;
    const entSet = filter.entityTypeSet;

    if (dir === 'outgoing' || dir === 'both') {
      const outgoing = this.storage.getRelationsFrom(entityName);
      for (let i = 0; i < outgoing.length; i++) {
        const relation = outgoing[i];
        if (relSet !== null && !relSet.has(relation.relationType.toLowerCase())) continue;
        const neighbor = relation.from === entityName ? relation.to : relation.from;
        if (neighbor === entityName) continue;
        if (entSet !== null) {
          const entity = this.storage.getEntityByName(neighbor);
          if (!entity || !entSet.has(entity.entityType.toLowerCase())) continue;
        }
        onEdge(neighbor, relation);
      }
    }

    if (dir === 'incoming' || dir === 'both') {
      const incoming = this.storage.getRelationsTo(entityName);
      for (let i = 0; i < incoming.length; i++) {
        const relation = incoming[i];
        if (relSet !== null && !relSet.has(relation.relationType.toLowerCase())) continue;
        const neighbor = relation.from === entityName ? relation.to : relation.from;
        if (neighbor === entityName) continue;
        if (entSet !== null) {
          const entity = this.storage.getEntityByName(neighbor);
          if (!entity || !entSet.has(entity.entityType.toLowerCase())) continue;
        }
        onEdge(neighbor, relation);
      }
    }
  }

  /**
   * Synchronous neighbor collection (shared by the plain and lookFor paths).
   */
  private collectNeighborsWithRelations(
    entityName: string,
    options: TraversalOptions = {}
  ): Array<{ neighbor: string; relation: Relation }> {
    const filter = compileTraversalFilter(options);
    const neighbors: Array<{ neighbor: string; relation: Relation }> = [];
    this.forEachNeighbor(entityName, filter, (neighbor, relation) => {
      neighbors.push({ neighbor, relation });
    });
    return neighbors;
  }

  /**
   * R7: rank neighbors by similarity between `lookFor` and each neighbor's
   * descriptor. Uses the provided similarity source when available (sync or
   * async results are both awaited); otherwise falls back to lexical
   * token-overlap (Jaccard). Sort is stable: ties keep collection order.
   */
  private async rankNeighborsByLookFor(
    neighbors: Array<{ neighbor: string; relation: Relation }>,
    lookFor: string,
    similaritySource?: SimilarityProvider
  ): Promise<RankedNeighborWithRelation[]> {
    const lookForTokens = similaritySource ? null : tokenizeToSet(lookFor);
    const scored = await Promise.all(
      neighbors.map(async ({ neighbor, relation }) => {
        const descriptor = this.buildLookForDescriptor(neighbor, relation);
        const lookForScore = similaritySource
          ? await similaritySource.calculateSimilarity(lookFor, descriptor)
          : jaccard(lookForTokens!, tokenizeToSet(descriptor));
        return { neighbor, relation, lookForScore };
      })
    );

    // Stable sort (Node's Array#sort): ties keep collection order.
    return scored.sort((a, b) => b.lookForScore - a.lookForScore);
  }

  /**
   * Build the descriptor string a neighbor is ranked by:
   * `name + relationType + first observation characters`.
   */
  private buildLookForDescriptor(neighborName: string, relation: Relation): string {
    const entity = this.storage.getEntityByName(neighborName);
    const observations = entity
      ? entity.observations.join(' ').slice(0, LOOKFOR_DESCRIPTOR_OBSERVATION_CHARS)
      : '';
    return `${neighborName} ${relation.relationType} ${observations}`.trim();
  }

  /**
   * Empty traversal result, returned when the start entity does not exist.
   *
   * @returns A result with no nodes, depths or parents.
   */
  private emptyTraversal(): TraversalResult {
    return { nodes: [], depths: new Map(), parents: new Map() };
  }

  /**
   * Shared setup for {@link bfs} and {@link dfs}: resolve options and allocate the result maps.
   *
   * Visit timing stays with the callers — BFS marks visited on enqueue, DFS on pop — so this
   * method only performs work that is identical for both and runs once per traversal call.
   *
   * @param startEntity - Entity name to start traversal from
   * @param options - Traversal options
   * @returns The resolved options and fresh result containers, or `null` when the start entity is unknown
   */
  private beginTraversal(
    startEntity: string,
    options: TraversalOptions,
  ): {
    filter: CompiledTraversalFilter;
    visited: Set<string>;
    nodes: string[];
    depths: Map<string, number>;
    parents: Map<string, string | null>;
  } | null {
    if (!this.storage.hasEntity(startEntity)) return null;
    return {
      filter: compileTraversalFilter(options),
      visited: new Set<string>(),
      nodes: [],
      depths: new Map<string, number>(),
      parents: new Map<string, string | null>(),
    };
  }

  /**
   * Breadth-First Search traversal starting from a given entity.
   *
   * @param startEntity - Entity name to start traversal from
   * @param options - Traversal options
   * @returns Traversal result with visited nodes, depths, and parent pointers
   */
  bfs(startEntity: string, options: TraversalOptions = {}): TraversalResult {
    const begin = this.beginTraversal(startEntity, options);
    if (begin === null) return this.emptyTraversal();
    const { filter, visited, nodes, depths, parents } = begin;
    const maxDepth = filter.maxDepth;

    const queueNodes: string[] = [startEntity];
    const queueDepths: number[] = [0];
    visited.add(startEntity);
    parents.set(startEntity, null);

    let queueHead = 0;
    while (queueHead < queueNodes.length) {
      const node = queueNodes[queueHead];
      const depth = queueDepths[queueHead];
      queueHead++;

      if (depth > maxDepth) continue;

      nodes.push(node);
      depths.set(node, depth);

      if (depth >= maxDepth) continue;

      const nextDepth = depth + 1;
      // Neighbors are claimed on enqueue, so each node keeps the first parent that reached it.
      this.forEachNeighbor(node, filter, (neighbor) => {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queueNodes.push(neighbor);
          queueDepths.push(nextDepth);
          parents.set(neighbor, node);
        }
      });
    }

    return { nodes, depths, parents };
  }

  /**
   * Depth-First Search traversal starting from a given entity.
   *
   * @param startEntity - Entity name to start traversal from
   * @param options - Traversal options
   * @returns Traversal result with visited nodes, depths, and parent pointers
   */
  dfs(startEntity: string, options: TraversalOptions = {}): TraversalResult {
    const begin = this.beginTraversal(startEntity, options);
    if (begin === null) return this.emptyTraversal();
    const { filter, visited, nodes, depths, parents } = begin;
    const maxDepth = filter.maxDepth;

    const stackNodes: string[] = [startEntity];
    const stackDepths: number[] = [0];
    parents.set(startEntity, null);

    while (stackNodes.length > 0) {
      const node = stackNodes.pop()!;
      const depth = stackDepths.pop()!;

      if (visited.has(node)) continue;
      if (depth > maxDepth) continue;

      visited.add(node);
      nodes.push(node);
      depths.set(node, depth);

      if (depth >= maxDepth) continue;

      const nextDepth = depth + 1;
      // Neighbors are pushed unclaimed; the first pop that reaches one keeps the parent.
      this.forEachNeighbor(node, filter, (neighbor) => {
        if (!visited.has(neighbor)) {
          stackNodes.push(neighbor);
          stackDepths.push(nextDepth);
          if (!parents.has(neighbor)) {
            parents.set(neighbor, node);
          }
        }
      });
    }

    return { nodes, depths, parents };
  }

  // ==================== Sprint 7: Path Finding Algorithms ====================

  /**
   * Find the shortest path between two entities using BFS.
   *
   * @param source - Source entity name
   * @param target - Target entity name
   * @param options - Traversal options (including optional access tracking)
   * @returns PathResult if path exists, null otherwise
   */
  async findShortestPath(
    source: string,
    target: string,
    options: TraversalOptionsWithTracking = {}
  ): Promise<PathResult | null> {
    // Ensure storage indexes are populated without copying/freezing the graph
    await this.ensureStorageLoaded();

    // Validate entities exist
    if (!this.storage.hasEntity(source) || !this.storage.hasEntity(target)) {
      return null;
    }

    // Same source and target
    if (source === target) {
      const result = { path: [source], length: 0, relations: [] };
      if (options.trackAccess && this.accessTracker) {
        await this.trackTraversalAccess(result.path, options);
      }
      return result;
    }

    const filter = compileTraversalFilter(options);
    const parents = new Map<string, { parent: string; relation: Relation } | null>();
    const queue: string[] = [source];
    parents.set(source, null);

    let queueHead = 0;
    let found = false;
    while (queueHead < queue.length && !found) {
      const current = queue[queueHead++]!;

      this.forEachNeighbor(current, filter, (neighbor, relation) => {
        if (found || parents.has(neighbor)) return;
        parents.set(neighbor, { parent: current, relation });
        if (neighbor === target) {
          found = true;
          return;
        }
        queue.push(neighbor);
      });
    }

    if (found) {
      const result = this.reconstructPath(source, target, parents);
      if (options.trackAccess && this.accessTracker) {
        await this.trackTraversalAccess(result.path, options);
      }
      return result;
    }

    // No path found
    return null;
  }

  /**
   * Reconstruct path from parent pointers.
   */
  private reconstructPath(
    _source: string,
    target: string,
    parents: Map<string, { parent: string; relation: Relation } | null>
  ): PathResult {
    const { nodes: path, relations } = walkParents(target, parents);

    return {
      path,
      length: path.length - 1,
      relations,
    };
  }

  /**
   * Find the shortest path between two entities within a bounded number of
   * hops (R2 evidence-path support).
   *
   * Depth-bounded BFS: identical semantics to {@link findShortestPath} but
   * stops exploring beyond `maxDepth` hops, so worst-case cost is bounded on
   * large graphs. Returns null when no path exists within the cap (a longer
   * path may still exist).
   *
   * @param source - Source entity name
   * @param target - Target entity name
   * @param maxDepth - Maximum path length in hops (default: 3)
   * @param options - Traversal options (including optional access tracking)
   * @returns PathResult if a path exists within maxDepth hops, null otherwise
   */
  async findPathWithin(
    source: string,
    target: string,
    maxDepth: number = 3,
    options: TraversalOptionsWithTracking = {}
  ): Promise<PathResult | null> {
    // Ensure storage indexes are populated without copying/freezing the graph
    await this.ensureStorageLoaded();

    if (!this.storage.hasEntity(source) || !this.storage.hasEntity(target)) {
      return null;
    }

    if (source === target) {
      const result = { path: [source], length: 0, relations: [] };
      if (options.trackAccess && this.accessTracker) {
        await this.trackTraversalAccess(result.path, options);
      }
      return result;
    }

    if (maxDepth < 1) return null;

    const filter = compileTraversalFilter(options);
    const parents = new Map<string, { parent: string; relation: Relation } | null>();
    parents.set(source, null);
    let frontier: string[] = [source];
    let depth = 0;
    let found = false;

    while (frontier.length > 0 && depth < maxDepth && !found) {
      const next: string[] = [];
      for (let i = 0; i < frontier.length && !found; i++) {
        const current = frontier[i];
        this.forEachNeighbor(current, filter, (neighbor, relation) => {
          if (found || parents.has(neighbor)) return;
          parents.set(neighbor, { parent: current, relation });
          if (neighbor === target) {
            found = true;
            return;
          }
          next.push(neighbor);
        });
      }
      frontier = next;
      depth++;
    }

    if (found) {
      const result = this.reconstructPath(source, target, parents);
      if (options.trackAccess && this.accessTracker) {
        await this.trackTraversalAccess(result.path, options);
      }
      return result;
    }

    return null;
  }

  /**
   * Find all paths between two entities up to a maximum depth.
   *
   * Phase 9B: Supports cancellation via AbortSignal in options.
   *
   * @param source - Source entity name
   * @param target - Target entity name
   * @param maxDepth - Maximum path length (default: 5)
   * @param options - Traversal options, resource caps, cancellation, and access tracking
   * @returns Array of PathResult objects for all found paths
   * @throws OperationCancelledError If operation is cancelled via signal (Phase 9B)
   */
  async findAllPaths(
    source: string,
    target: string,
    maxDepth: number = 5,
    options: FindAllPathsOptions = {}
  ): Promise<PathResult[]> {
    // Check for early cancellation
    const {
      signal,
      maxPaths: requestedMaxPaths,
      maxExpansions: requestedMaxExpansions,
      yieldEvery: requestedYieldEvery,
      ...traversalOptions
    } = options;
    const maxPaths = typeof requestedMaxPaths === 'number'
      && Number.isSafeInteger(requestedMaxPaths)
      && requestedMaxPaths >= 0
      ? requestedMaxPaths
      : DEFAULT_ALL_PATHS_MAX_PATHS;
    const maxExpansions =
      typeof requestedMaxExpansions === 'number'
      && Number.isSafeInteger(requestedMaxExpansions)
      && requestedMaxExpansions >= 0
        ? requestedMaxExpansions
        : DEFAULT_ALL_PATHS_MAX_EXPANSIONS;
    const yieldEvery = typeof requestedYieldEvery === 'number'
      && Number.isSafeInteger(requestedYieldEvery)
      && requestedYieldEvery > 0
      ? requestedYieldEvery
      : DEFAULT_ALL_PATHS_YIELD_EVERY;
    checkCancellation(signal, 'findAllPaths');

    // Ensure storage indexes are populated without copying/freezing the graph
    await this.ensureStorageLoaded();

    // Check for cancellation after load
    checkCancellation(signal, 'findAllPaths');

    // Validate entities exist
    if (!this.storage.hasEntity(source) || !this.storage.hasEntity(target)) {
      return [];
    }

    const filter = compileTraversalFilter(traversalOptions);
    const allPaths: PathResult[] = [];
    const currentPath: string[] = [source];
    const currentRelations: Relation[] = [];
    const visited = new Set<string>([source]);

    if (maxPaths === 0 || maxExpansions === 0) return [];

    // Track expansions for hard caps, cancellation checks, and cooperative
    // event-loop yielding on dense graphs.
    let expansionCount = 0;
    const CANCELLATION_CHECK_INTERVAL = 100;

    const dfsAllPaths = async (current: string, depth: number): Promise<void> => {
      // Periodic cancellation check
      if (expansionCount % CANCELLATION_CHECK_INTERVAL === 0) {
        checkCancellation(signal, 'findAllPaths');
      }

      if (depth > maxDepth) return;

      if (current === target && depth > 0) {
        allPaths.push({
          path: [...currentPath],
          length: currentPath.length - 1,
          relations: [...currentRelations],
        });
        if (allPaths.length >= maxPaths) return;
        return;
      }

      if (expansionCount >= maxExpansions || allPaths.length >= maxPaths) return;
      expansionCount++;
      if (expansionCount % yieldEvery === 0) {
        await new Promise<void>(resolve => setImmediate(resolve));
        checkCancellation(signal, 'findAllPaths');
      }

      const neighbors: Array<{ neighbor: string; relation: Relation }> = [];
      this.forEachNeighbor(current, filter, (neighbor, relation) => {
        if (!visited.has(neighbor)) {
          neighbors.push({ neighbor, relation });
        }
      });
      for (const { neighbor, relation } of neighbors) {
        if (expansionCount >= maxExpansions || allPaths.length >= maxPaths) break;
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          currentPath.push(neighbor);
          currentRelations.push(relation);

          await dfsAllPaths(neighbor, depth + 1);

          currentPath.pop();
          currentRelations.pop();
          visited.delete(neighbor);
        }
      }
    };

    await dfsAllPaths(source, 0);

    // Track access if enabled - collect unique nodes from all paths
    if (options.trackAccess && this.accessTracker && allPaths.length > 0) {
      const uniqueNodes = new Set<string>();
      for (const pathResult of allPaths) {
        for (const node of pathResult.path) {
          uniqueNodes.add(node);
        }
      }
      await this.trackTraversalAccess(Array.from(uniqueNodes), options);
    }

    return allPaths;
  }

  // ==================== Sprint 8: Connected Components ====================

  /**
   * Find all connected components in the graph.
   *
   * Uses BFS to find all weakly connected components (treating the graph as undirected).
   *
   * @returns ConnectedComponentsResult with all components
   */
  async findConnectedComponents(): Promise<ConnectedComponentsResult> {
    const graph = await this.loadReadOnlyGraph();
    const entities = graph.entities;
    const n = entities.length;
    if (n === 0) {
      return { components: [], count: 0, largestComponentSize: 0 };
    }

    // Fast path: single-pass Disjoint Set Union over dense integer IDs.
    const nameToId = new Map<string, number>();
    const names = new Array<string>(n);
    const parent = new Int32Array(n);
    const rank = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const name = entities[i].name;
      names[i] = name;
      nameToId.set(name, i);
      parent[i] = i;
    }

    const find = (x: number): number => {
      let root = x;
      while (parent[root] !== root) root = parent[root];
      let cur = x;
      while (cur !== root) {
        const next = parent[cur];
        parent[cur] = root;
        cur = next;
      }
      return root;
    };

    const relations = graph.relations;
    let hasDangling = false;
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      const v = nameToId.get(r.to);
      if (u === undefined || v === undefined) {
        hasDangling = true;
        break;
      }
      if (u === v) continue;
      const ru = find(u);
      const rv = find(v);
      if (ru !== rv) {
        if (rank[ru] < rank[rv]) {
          parent[ru] = rv;
        } else if (rank[ru] > rank[rv]) {
          parent[rv] = ru;
        } else {
          parent[rv] = ru;
          rank[ru]++;
        }
      }
    }

    let components: string[][];
    if (!hasDangling) {
      const rootToComp = new Int32Array(n).fill(-1);
      components = [];
      for (let i = 0; i < n; i++) {
        const root = find(i);
        let idx = rootToComp[root];
        if (idx === -1) {
          idx = components.length;
          rootToComp[root] = idx;
          components.push([names[i]]);
        } else {
          components[idx].push(names[i]);
        }
      }
    } else {
      // Fallback when dangling relation endpoints exist outside graph.entities
      const visited = new Set<string>();
      const bothFilter = compileTraversalFilter({ direction: 'both' });
      components = [];
      for (let i = 0; i < n; i++) {
        const startName = names[i];
        if (visited.has(startName)) continue;
        const component: string[] = [];
        const queue: string[] = [startName];
        visited.add(startName);
        let queueHead = 0;
        while (queueHead < queue.length) {
          const current = queue[queueHead++]!;
          component.push(current);
          this.forEachNeighbor(current, bothFilter, (neighbor) => {
            if (!visited.has(neighbor)) {
              visited.add(neighbor);
              queue.push(neighbor);
            }
          });
        }
        components.push(component);
      }
    }

    // Sort components by size (largest first)
    components.sort((a, b) => b.length - a.length);

    return {
      components,
      count: components.length,
      largestComponentSize: components.length > 0 ? components[0].length : 0,
    };
  }

  // ==================== Sprint 8: Centrality Algorithms ====================

  /**
   * Calculate degree centrality for all entities.
   *
   * Degree centrality is the number of connections an entity has,
   * normalized by the maximum possible connections.
   *
   * @param direction - Direction to count: 'in', 'out', or 'both' (default)
   * @param topN - Number of top entities to return (default: 10)
   * @returns CentralityResult with scores and top entities
   */
  async calculateDegreeCentrality(
    direction: 'in' | 'out' | 'both' = 'both',
    topN: number = 10
  ): Promise<CentralityResult> {
    const graph = await this.loadReadOnlyGraph();
    const scores = new Map<string, number>();
    const n = graph.entities.length;
    const invMax = n > 1 ? 1 / (n - 1) : 0;

    // Calculate degree for each entity
    for (let i = 0; i < n; i++) {
      const name = graph.entities[i].name;
      let degree = 0;

      if (direction === 'in' || direction === 'both') {
        degree += this.storage.getRelationsTo(name).length;
      }
      if (direction === 'out' || direction === 'both') {
        degree += this.storage.getRelationsFrom(name).length;
      }

      scores.set(name, degree * invMax);
    }

    const topEntities = this.getTopEntities(scores, topN);

    return {
      scores,
      topEntities,
      algorithm: 'degree',
    };
  }

  /**
   * Calculate betweenness centrality for all entities.
   *
   * Betweenness centrality measures how often a node appears on shortest paths
   * between other nodes. Uses Brandes' algorithm for efficiency.
   *
   * @param options - Configuration options
   * @param options.topN - Number of top entities to return (default: 10)
   * @param options.chunkSize - Yield control every N vertices (default: 50)
   * @param options.onProgress - Progress callback (0.0 to 1.0)
   * @param options.approximate - Use approximation for faster results (default: false)
   * @param options.sampleRate - Sample rate for approximation (default: 0.2)
   * @returns CentralityResult with scores and top entities
   */
  async calculateBetweennessCentrality(
    options: {
      topN?: number;
      chunkSize?: number;
      onProgress?: (progress: number) => void;
      approximate?: boolean;
      sampleRate?: number;
    } = {}
  ): Promise<CentralityResult> {
    const { topN = 10, chunkSize = 50, onProgress, approximate = false, sampleRate = 0.2 } = options;
    const graph = await this.loadReadOnlyGraph();
    const entities = graph.entities;
    const n = entities.length;

    if (n === 0) {
      if (onProgress) onProgress(1);
      return { scores: new Map(), topEntities: [], algorithm: 'betweenness' };
    }

    // Map entity names to dense integer IDs 0..n-1 and snapshot names.
    const names = new Array<string>(n);
    const nameToId = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      const name = entities[i].name;
      names[i] = name;
      nameToId.set(name, i);
    }

    // Build flat undirected CSR adjacency once from graph.relations (skipping
    // self-loops and endpoints absent from graph.entities, matching original
    // Brandes BFS semantics including multi-edge multiplicity).
    const relations = graph.relations;
    const deg = new Int32Array(n);
    let totalDirectedEdges = 0;
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      const v = nameToId.get(r.to);
      if (u === undefined || v === undefined || u === v) continue;
      deg[u]++;
      deg[v]++;
      totalDirectedEdges += 2;
    }

    const adjOffset = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      adjOffset[i + 1] = adjOffset[i] + deg[i];
    }
    const adjNodes = new Int32Array(totalDirectedEdges);
    const cursor = adjOffset.subarray(0, n).slice();
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      const v = nameToId.get(r.to);
      if (u === undefined || v === undefined || u === v) continue;
      adjNodes[cursor[u]++] = v;
      adjNodes[cursor[v]++] = u;
    }

    // Determine source vertex IDs (full or sampled)
    let sourceIds: Int32Array;
    if (approximate && n > 100) {
      const sampleSize = Math.max(10, Math.floor(n * sampleRate));
      sourceIds = this.sampleIndices(n, sampleSize);
    } else {
      sourceIds = new Int32Array(n);
      for (let i = 0; i < n; i++) sourceIds[i] = i;
    }

    // Reusable typed-array working buffers for Brandes' algorithm (zero per-source allocations).
    const rawScores = new Float64Array(n);
    const dist = new Int32Array(n).fill(-1);
    const sigma = new Float64Array(n);
    const delta = new Float64Array(n);
    const queue = new Int32Array(n);
    const stack = new Int32Array(n);
    const predHead = new Int32Array(n).fill(-1);
    const predNode = new Int32Array(totalDirectedEdges);
    const predNext = new Int32Array(totalDirectedEdges);

    const sourceCount = sourceIds.length;
    let processed = 0;

    for (let si = 0; si < sourceCount; si++) {
      const s = sourceIds[si];
      let predPtr = 0;
      let qHead = 0;
      let qTail = 0;
      let stackTop = 0;

      sigma[s] = 1;
      dist[s] = 0;
      queue[qTail++] = s;

      // BFS phase
      while (qHead < qTail) {
        const v = queue[qHead++];
        stack[stackTop++] = v;
        const dvNext = dist[v] + 1;
        const sigmaV = sigma[v];

        const edgeStart = adjOffset[v];
        const edgeEnd = adjOffset[v + 1];
        for (let e = edgeStart; e < edgeEnd; e++) {
          const w = adjNodes[e];
          const dw = dist[w];
          if (dw === -1) {
            dist[w] = dvNext;
            queue[qTail++] = w;
            sigma[w] += sigmaV;
            predNode[predPtr] = v;
            predNext[predPtr] = predHead[w];
            predHead[w] = predPtr++;
          } else if (dw === dvNext) {
            sigma[w] += sigmaV;
            predNode[predPtr] = v;
            predNext[predPtr] = predHead[w];
            predHead[w] = predPtr++;
          }
        }
      }

      // Accumulation phase + O(|visited|) buffer reset
      for (let k = stackTop - 1; k >= 0; k--) {
        const w = stack[k];
        const coeff = (1 + delta[w]) / sigma[w];
        for (let p = predHead[w]; p !== -1; p = predNext[p]) {
          const v = predNode[p];
          delta[v] += sigma[v] * coeff;
        }
        if (w !== s) {
          rawScores[w] += delta[w];
        }
        dist[w] = -1;
        sigma[w] = 0;
        delta[w] = 0;
        predHead[w] = -1;
      }

      // Yield control periodically to prevent blocking event loop
      processed++;
      if (processed % chunkSize === 0) {
        await new Promise(resolve => setImmediate(resolve));
        if (onProgress) {
          onProgress(processed / sourceCount);
        }
      }
    }

    // Final progress update
    if (onProgress) {
      onProgress(1);
    }

    // Apply approximation scaling and standard undirected normalization
    const scale = approximate && sampleRate < 1.0 ? 1 / sampleRate : 1;
    const normalization = (n > 2 ? 2 / ((n - 1) * (n - 2)) : 1) * scale;
    const scores = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      scores.set(names[i], rawScores[i] * normalization);
    }

    const topEntities = this.getTopEntities(scores, topN);

    return {
      scores,
      topEntities,
      algorithm: 'betweenness',
    };
  }

  /**
   * Sample `sampleSize` unique vertex indices uniformly without replacement.
   */
  private sampleIndices(n: number, sampleSize: number): Int32Array {
    const indices = new Int32Array(n);
    for (let i = 0; i < n; i++) indices[i] = i;
    // Fisher-Yates shuffle
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    return indices.subarray(0, sampleSize);
  }

  /**
   * Calculate PageRank centrality for all entities.
   *
   * PageRank measures importance based on incoming connections from
   * other important nodes. Uses iterative power method.
   *
   * @param dampingFactor - Damping factor (default: 0.85)
   * @param maxIterations - Maximum iterations (default: 100)
   * @param tolerance - Convergence tolerance (default: 1e-6)
   * @param topN - Number of top entities to return (default: 10)
   * @returns CentralityResult with scores and top entities
   */
  async calculatePageRank(
    dampingFactor: number = 0.85,
    maxIterations: number = 100,
    tolerance: number = 1e-6,
    topN: number = 10
  ): Promise<CentralityResult> {
    const graph = await this.loadReadOnlyGraph();
    const entities = graph.entities;
    const n = entities.length;

    if (n === 0) {
      return { scores: new Map(), topEntities: [], algorithm: 'pagerank' };
    }

    const names = new Array<string>(n);
    const nameToId = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      const name = entities[i].name;
      names[i] = name;
      nameToId.set(name, i);
    }

    // Build flat incoming CSR + out-degree vector once.
    const relations = graph.relations;
    const outDeg = new Int32Array(n);
    const inDeg = new Int32Array(n);
    let totalInEdges = 0;
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      if (u !== undefined) {
        outDeg[u]++;
        const v = nameToId.get(r.to);
        if (v !== undefined) {
          inDeg[v]++;
          totalInEdges++;
        }
      }
    }

    const inOffset = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      inOffset[i + 1] = inOffset[i] + inDeg[i];
    }
    const inSources = new Int32Array(totalInEdges);
    const inCursor = inOffset.subarray(0, n).slice();
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      if (u === undefined) continue;
      const v = nameToId.get(r.to);
      if (v === undefined) continue;
      inSources[inCursor[v]++] = u;
    }

    // Float64Array ping-pong buffers + pre-divided outgoing contributions.
    let curr = new Float64Array(n).fill(1 / n);
    let next = new Float64Array(n);
    const contrib = new Float64Array(n);
    const teleport = (1 - dampingFactor) / n;
    const danglingScale = dampingFactor / n;

    for (let iteration = 0; iteration < maxIterations; iteration++) {
      let danglingSum = 0;
      for (let u = 0; u < n; u++) {
        const d = outDeg[u];
        if (d === 0) {
          danglingSum += curr[u];
          contrib[u] = 0;
        } else {
          contrib[u] = curr[u] / d;
        }
      }
      const danglingContribution = danglingSum * danglingScale;

      let totalDiff = 0;
      for (let v = 0; v < n; v++) {
        let incomingScore = 0;
        const start = inOffset[v];
        const end = inOffset[v + 1];
        for (let e = start; e < end; e++) {
          incomingScore += contrib[inSources[e]];
        }
        const newScore = teleport + dampingFactor * incomingScore + danglingContribution;
        next[v] = newScore;
        totalDiff += Math.abs(newScore - curr[v]);
      }

      const tmp = curr;
      curr = next;
      next = tmp;

      if (totalDiff < tolerance) {
        break;
      }
    }

    const scores = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      scores.set(names[i], curr[i]);
    }

    const topEntities = this.getTopEntities(scores, topN);

    return {
      scores,
      topEntities,
      algorithm: 'pagerank',
    };
  }

  /**
   * Calculate HITS (Hyperlink-Induced Topic Search) hub and authority scores.
   *
   * Kleinberg's algorithm: a node has a high authority score when it is
   * pointed to by many high-hub nodes; it has a high hub score when it
   * points to many high-authority nodes. Reaches a fixed point via power
   * iteration with L2-norm normalisation each step.
   *
   * Useful for distinguishing "connector" entities (hubs) from "expert"
   * entities (authorities) — graphs where degree centrality conflates the
   * two will show different rankings between `hubs` and `authorities`.
   *
   * @param maxIter - Maximum iterations (default: 100)
   * @param tolerance - L2 convergence tolerance (default: 1e-6)
   * @param topN - Number of top entities to return per result (default: 10)
   * @returns `{ hubs, authorities, iterations, converged }`
   */
  async calculateHITS(
    maxIter: number = 100,
    tolerance: number = 1e-6,
    topN: number = 10,
  ): Promise<{
    hubs: CentralityResult;
    authorities: CentralityResult;
    iterations: number;
    converged: boolean;
  }> {
    const graph = await this.loadReadOnlyGraph();
    const entities = graph.entities;
    const n = entities.length;

    if (n === 0) {
      return {
        hubs: { scores: new Map(), topEntities: [], algorithm: 'hits-hubs' },
        authorities: { scores: new Map(), topEntities: [], algorithm: 'hits-authorities' },
        iterations: 0,
        converged: true,
      };
    }

    const names = new Array<string>(n);
    const nameToId = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      const name = entities[i].name;
      names[i] = name;
      nameToId.set(name, i);
    }

    const relations = graph.relations;
    const inDeg = new Int32Array(n);
    const outDeg = new Int32Array(n);
    let totalEdges = 0;
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      const v = nameToId.get(r.to);
      if (u === undefined || v === undefined) continue;
      outDeg[u]++;
      inDeg[v]++;
      totalEdges++;
    }

    const inOffset = new Int32Array(n + 1);
    const outOffset = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      inOffset[i + 1] = inOffset[i] + inDeg[i];
      outOffset[i + 1] = outOffset[i] + outDeg[i];
    }
    const inSources = new Int32Array(totalEdges);
    const outTargets = new Int32Array(totalEdges);
    const inCur = inOffset.subarray(0, n).slice();
    const outCur = outOffset.subarray(0, n).slice();
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = nameToId.get(r.from);
      const v = nameToId.get(r.to);
      if (u === undefined || v === undefined) continue;
      inSources[inCur[v]++] = u;
      outTargets[outCur[u]++] = v;
    }

    const initial = 1 / Math.sqrt(n);
    let hub = new Float64Array(n).fill(initial);
    let auth = new Float64Array(n).fill(initial);
    let newHub = new Float64Array(n);
    let newAuth = new Float64Array(n);

    let converged = false;
    let iterations = 0;
    for (let iter = 0; iter < maxIter; iter++) {
      iterations = iter + 1;

      // Authority update: sum of hub scores of nodes pointing to this node.
      let authNormSq = 0;
      for (let v = 0; v < n; v++) {
        let score = 0;
        const start = inOffset[v];
        const end = inOffset[v + 1];
        for (let e = start; e < end; e++) {
          score += hub[inSources[e]];
        }
        newAuth[v] = score;
        authNormSq += score * score;
      }

      // Hub update uses the *new* authority scores.
      let hubNormSq = 0;
      for (let u = 0; u < n; u++) {
        let score = 0;
        const start = outOffset[u];
        const end = outOffset[u + 1];
        for (let e = start; e < end; e++) {
          score += newAuth[outTargets[e]];
        }
        newHub[u] = score;
        hubNormSq += score * score;
      }

      // Normalise both vectors to unit L2 norm and compute delta in one pass.
      const invAuthNorm = 1 / (Math.sqrt(authNormSq) || 1);
      const invHubNorm = 1 / (Math.sqrt(hubNormSq) || 1);
      let delta = 0;
      for (let i = 0; i < n; i++) {
        const na = newAuth[i] * invAuthNorm;
        const nh = newHub[i] * invHubNorm;
        newAuth[i] = na;
        newHub[i] = nh;
        delta += Math.abs(nh - hub[i]) + Math.abs(na - auth[i]);
      }

      const tmpH = hub; hub = newHub; newHub = tmpH;
      const tmpA = auth; auth = newAuth; newAuth = tmpA;

      if (delta < tolerance) {
        converged = true;
        break;
      }
    }

    const hubMap = new Map<string, number>();
    const authMap = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      hubMap.set(names[i], hub[i]);
      authMap.set(names[i], auth[i]);
    }

    return {
      hubs: { scores: hubMap, topEntities: this.getTopEntities(hubMap, topN), algorithm: 'hits-hubs' },
      authorities: {
        scores: authMap,
        topEntities: this.getTopEntities(authMap, topN),
        algorithm: 'hits-authorities',
      },
      iterations,
      converged,
    };
  }

  /**
   * Find all maximal cliques in the (undirected projection of the) graph
   * via the Bron-Kerbosch algorithm with pivot selection.
   *
   * A clique is a set of entities where every pair is connected (the
   * undirected projection ignores edge direction — A→B or B→A both count).
   * "Maximal" means the set cannot be extended by adding another entity.
   *
   * @param options.minSize - Skip cliques smaller than this (default: 3)
   * @param options.maxCliques - Cap the result count (default: 1000)
   * @returns Array of cliques (each a sorted entity-name array), longest first
   */
  async findCliques(
    options: { minSize?: number; maxCliques?: number } = {},
  ): Promise<string[][]> {
    const minSize = options.minSize ?? 3;
    const maxCliques = options.maxCliques ?? 1000;

    const graph = await this.loadReadOnlyGraph();
    if (graph.entities.length === 0) return [];

    // Build undirected adjacency: A neighbours B if there's any edge between them.
    const adj = new Map<string, Set<string>>();
    for (const entity of graph.entities) {
      adj.set(entity.name, new Set());
    }
    for (const relation of graph.relations) {
      adj.get(relation.from)?.add(relation.to);
      adj.get(relation.to)?.add(relation.from);
    }

    const cliques: string[][] = [];
    const stop = { reached: false };
    const EMPTY_SET = new Set<string>();

    const countOverlap = (a: Set<string>, b: Set<string>): number => {
      const [small, large] = a.size <= b.size ? [a, b] : [b, a];
      let c = 0;
      for (const u of small) {
        if (large.has(u)) c++;
      }
      return c;
    };

    const intersectSets = (a: Set<string>, b: Set<string>): Set<string> => {
      const [small, large] = a.size <= b.size ? [a, b] : [b, a];
      const out = new Set<string>();
      for (const u of small) {
        if (large.has(u)) out.add(u);
      }
      return out;
    };

    const bronKerbosch = (R: Set<string>, P: Set<string>, X: Set<string>): void => {
      if (stop.reached) return;
      if (P.size === 0 && X.size === 0) {
        if (R.size >= minSize) {
          cliques.push([...R].sort());
          if (cliques.length >= maxCliques) stop.reached = true;
        }
        return;
      }

      // Pivot: pick the vertex in P ∪ X with the most connections in P without
      // allocating intermediate spread/filter arrays.
      let pivot: string | null = null;
      let pivotCount = -1;
      for (const v of P) {
        const vAdj = adj.get(v);
        const count = vAdj ? countOverlap(P, vAdj) : 0;
        if (count > pivotCount) {
          pivotCount = count;
          pivot = v;
        }
      }
      for (const v of X) {
        const vAdj = adj.get(v);
        const count = vAdj ? countOverlap(P, vAdj) : 0;
        if (count > pivotCount) {
          pivotCount = count;
          pivot = v;
        }
      }
      const pivotNeighbours = pivot !== null ? (adj.get(pivot) ?? EMPTY_SET) : EMPTY_SET;

      const candidates: string[] = [];
      for (const v of P) {
        if (!pivotNeighbours.has(v)) candidates.push(v);
      }

      for (let i = 0; i < candidates.length; i++) {
        const v = candidates[i];
        const vNeighbours = adj.get(v) ?? EMPTY_SET;
        R.add(v);
        bronKerbosch(R, intersectSets(P, vNeighbours), intersectSets(X, vNeighbours));
        R.delete(v);
        if (stop.reached) return;
        P.delete(v);
        X.add(v);
      }
    };

    const allVertices = new Set<string>();
    for (let i = 0; i < graph.entities.length; i++) {
      allVertices.add(graph.entities[i].name);
    }
    bronKerbosch(new Set(), allVertices, new Set());

    cliques.sort((a, b) => b.length - a.length);
    return cliques;
  }

  /**
   * Detect communities via the Louvain method (modularity maximisation).
   *
   * Operates on the undirected projection of the graph. Each entity ends
   * up assigned to a community ID; the modularity score Q ∈ [-1, 1]
   * indicates how well the partition separates densely-connected groups
   * from each other (Q > 0.3 is typically considered a meaningful cluster
   * structure).
   *
   * The implementation is the classic two-phase Louvain: phase 1 greedily
   * moves nodes to neighbouring communities while modularity gains are
   * positive; phase 2 contracts each community into a super-node and
   * repeats. Iterates until no further phase-1 improvement is possible.
   *
   * @param options.maxIter - Cap on phase-1 sweeps per level (default: 50)
   * @param options.tolerance - Stop a phase-1 sweep when the gain falls
   *   below this threshold (default: 1e-6)
   * @returns `{ communities, modularity, levels }` — `communities` maps
   *   each entity name to its final community ID; `levels` is the number
   *   of phase-1/phase-2 levels traversed.
   */
  async findCommunities(
    options: { maxIter?: number; tolerance?: number } = {},
  ): Promise<{
    communities: Map<string, number>;
    modularity: number;
    levels: number;
  }> {
    const maxIter = options.maxIter ?? 50;
    const tolerance = options.tolerance ?? 1e-6;

    const graph = await this.loadReadOnlyGraph();
    const entities = graph.entities;
    const n = entities.length;
    if (n === 0) {
      return { communities: new Map(), modularity: 0, levels: 0 };
    }

    // Build a node-id <-> name map for cheap integer keys.
    const names = new Array<string>(n);
    const idOf = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      const name = entities[i].name;
      names[i] = name;
      idOf.set(name, i);
    }

    // Build level-0 flat CSR undirected weighted graph.
    const relations = graph.relations;
    const degCount = new Int32Array(n);
    let totalWeight = 0;
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = idOf.get(r.from);
      const v = idOf.get(r.to);
      if (u === undefined || v === undefined) continue;
      degCount[u]++;
      degCount[v]++;
      totalWeight += 1;
    }

    if (totalWeight === 0) {
      const communities = new Map<string, number>();
      for (let i = 0; i < n; i++) communities.set(names[i], i);
      return { communities, modularity: 0, levels: 0 };
    }

    let nLocal = n;
    let adjOffset = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) adjOffset[i + 1] = adjOffset[i] + degCount[i];
    let adjTo = new Int32Array(totalWeight * 2);
    let adjWeight = new Float64Array(totalWeight * 2);
    const fillCur = adjOffset.subarray(0, n).slice();
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = idOf.get(r.from);
      const v = idOf.get(r.to);
      if (u === undefined || v === undefined) continue;
      const pu = fillCur[u]++;
      adjTo[pu] = v;
      adjWeight[pu] = 1;
      const pv = fillCur[v]++;
      adjTo[pv] = u;
      adjWeight[pv] = 1;
    }

    // Final mapping from node-id-at-level-0 to its current community.
    const nodeCommunity = new Int32Array(n);
    for (let i = 0; i < n; i++) nodeCommunity[i] = i;
    let levels = 0;
    const m2 = 2 * totalWeight; // 2m for modularity formula

    // Reusable scratch buffers for phase-1 neighbor community accumulation
    // (eliminates O(maxIter * V) per-node Map allocations).
    const commWeight = new Float64Array(n);
    const commStamp = new Int32Array(n);
    const touchedComms = new Int32Array(n);
    let stamp = 0;

    // Run Louvain levels until no improvement.
    for (;;) {
      // Phase 1: greedy local moves at the current level.
      const community = new Int32Array(nLocal);
      const degree = new Float64Array(nLocal);
      const communityDegree = new Float64Array(nLocal);
      for (let v = 0; v < nLocal; v++) {
        community[v] = v;
        let d = 0;
        const start = adjOffset[v];
        const end = adjOffset[v + 1];
        for (let e = start; e < end; e++) d += adjWeight[e];
        degree[v] = d;
        communityDegree[v] = d;
      }

      let improved = false;
      for (let sweep = 0; sweep < maxIter; sweep++) {
        let sweepGain = 0;
        for (let v = 0; v < nLocal; v++) {
          stamp++;
          if (stamp >= 0x7fffffff) {
            commStamp.fill(0);
            stamp = 1;
          }
          let touchedCount = 0;
          let weightToOwn = 0;
          const vCurrent = community[v];
          const start = adjOffset[v];
          const end = adjOffset[v + 1];
          for (let e = start; e < end; e++) {
            const to = adjTo[e];
            if (to === v) continue; // self-loop handled separately
            const w = adjWeight[e];
            const c = community[to];
            if (c === vCurrent) {
              weightToOwn += w;
            } else if (commStamp[c] === stamp) {
              commWeight[c] += w;
            } else {
              commStamp[c] = stamp;
              commWeight[c] = w;
              touchedComms[touchedCount++] = c;
            }
          }

          // Removing v from its current community.
          const kV = degree[v];
          communityDegree[vCurrent] -= kV;
          const kVOverM2 = kV / m2;

          // Pick the best community to join (including staying put).
          let best = vCurrent;
          let bestGain = 0; // gain relative to "stay solo" baseline
          for (let t = 0; t < touchedCount; t++) {
            const c = touchedComms[t];
            const gain = commWeight[c] - communityDegree[c] * kVOverM2;
            if (gain > bestGain) {
              bestGain = gain;
              best = c;
            }
          }
          // Also consider the original community.
          const stayGain = weightToOwn - communityDegree[vCurrent] * kVOverM2;
          if (stayGain > bestGain) {
            bestGain = stayGain;
            best = vCurrent;
          }

          community[v] = best;
          communityDegree[best] += kV;
          if (best !== vCurrent) {
            sweepGain += bestGain - stayGain;
            improved = true;
          }
        }
        if (Math.abs(sweepGain) < tolerance) break;
      }

      // Project current-level community ids back through nodeCommunity.
      const renamedComm = new Int32Array(nLocal).fill(-1);
      let nextId = 0;
      for (let i = 0; i < n; i++) {
        const localNode = nodeCommunity[i];
        const localComm = community[localNode];
        let renamed = renamedComm[localComm];
        if (renamed === -1) {
          renamed = nextId++;
          renamedComm[localComm] = renamed;
        }
        nodeCommunity[i] = renamed;
      }

      levels++;
      if (!improved) break;

      // Phase 2: contract communities into super-nodes.
      const newSize = nextId;
      const edgeAccum: Array<Map<number, number>> = Array.from({ length: newSize }, () => new Map());
      for (let v = 0; v < nLocal; v++) {
        const projected = renamedComm[community[v]];
        if (projected === -1) continue;
        const inner = edgeAccum[projected];
        const start = adjOffset[v];
        const end = adjOffset[v + 1];
        for (let e = start; e < end; e++) {
          const projectedU = renamedComm[community[adjTo[e]]];
          if (projectedU === -1) continue;
          inner.set(projectedU, (inner.get(projectedU) ?? 0) + adjWeight[e]);
        }
      }

      let newEdgeCount = 0;
      const newOffset = new Int32Array(newSize + 1);
      for (let from = 0; from < newSize; from++) {
        newEdgeCount += edgeAccum[from].size;
        newOffset[from + 1] = newEdgeCount;
      }
      const newTo = new Int32Array(newEdgeCount);
      const newWeight = new Float64Array(newEdgeCount);
      let ptr = 0;
      for (let from = 0; from < newSize; from++) {
        for (const [to, w] of edgeAccum[from]) {
          newTo[ptr] = to;
          newWeight[ptr] = from === to ? w / 2 : w;
          ptr++;
        }
      }

      nLocal = newSize;
      adjOffset = newOffset;
      adjTo = newTo;
      adjWeight = newWeight;
    }

    // Compute final modularity Q = sum_c [ (in_c / 2m) - (deg_c / 2m)^2 ]
    // using the original (level-0) graph.
    const finalCommunity = new Map<string, number>();
    let maxCommId = 0;
    for (let i = 0; i < n; i++) {
      const c = nodeCommunity[i];
      if (c > maxCommId) maxCommId = c;
      finalCommunity.set(names[i], c);
    }
    const commCount = maxCommId + 1;
    const inWeight = new Float64Array(commCount);
    const degByComm = new Float64Array(commCount);
    for (let i = 0; i < relations.length; i++) {
      const r = relations[i];
      const u = idOf.get(r.from);
      const v = idOf.get(r.to);
      if (u === undefined || v === undefined) continue;
      const cu = nodeCommunity[u];
      const cv = nodeCommunity[v];
      degByComm[cu] += 1;
      degByComm[cv] += 1;
      if (cu === cv) {
        inWeight[cu] += 2; // undirected double-count
      }
    }
    let modularity = 0;
    for (let c = 0; c < commCount; c++) {
      const dc = degByComm[c];
      if (dc === 0 && inWeight[c] === 0) continue;
      modularity += inWeight[c] / m2 - (dc / m2) ** 2;
    }

    return { communities: finalCommunity, modularity, levels };
  }

  /**
   * Get top N entities from a scores map (stable on equal scores).
   */
  private getTopEntities(
    scores: Map<string, number>,
    topN: number
  ): Array<{ name: string; score: number }> {
    if (topN <= 0 || scores.size === 0) return [];

    // Partial stable top-N selection avoids O(V log V) full sort when topN is small.
    if (topN <= 64 && topN < scores.size) {
      const top: Array<{ name: string; score: number }> = [];
      for (const [name, score] of scores) {
        if (top.length < topN) {
          let pos = top.length;
          while (pos > 0 && score > top[pos - 1].score) {
            pos--;
          }
          top.splice(pos, 0, { name, score });
        } else if (score > top[topN - 1].score) {
          let pos = topN - 1;
          while (pos > 0 && score > top[pos - 1].score) {
            pos--;
          }
          for (let j = topN - 1; j > pos; j--) {
            top[j] = top[j - 1];
          }
          top[pos] = { name, score };
        }
      }
      return top;
    }

    return Array.from(scores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([name, score]) => ({ name, score }));
  }
}
