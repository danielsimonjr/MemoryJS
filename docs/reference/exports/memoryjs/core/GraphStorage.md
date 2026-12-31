[MemoryJS Reference](../../index.md) / [core](index.md) / GraphStorage

# GraphStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/GraphStorage.ts:250`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/GraphStorage.ts#L250)

**Usage**

```ts
new GraphStorage(memoryFilePath)
```

GraphStorage manages persistence of the knowledge graph to disk.

## Import

```ts
import { GraphStorage } from '@danielsimonjr/memoryjs';
```

## Details

- Uses JSONL (JSON Lines) format where each line is a separate JSON object representing either an entity or a relation.
- OPTIMIZED: Implements in-memory caching to avoid repeated disk reads. Cache is invalidated on every write operation to ensure consistency.

## TypeScript Signatures

```ts
class GraphStorage
new GraphStorage(memoryFilePath: string): GraphStorage
```

## Public Members

<a id="member-graphmutex"></a>
- `readonly graphMutex: AsyncMutex` — Application-level write lock: serializes the whole read-validate-mutate-commit interval of managers, `BatchTransaction` and `TransactionManager` that use this storage instance.  **Single-process only.** An in-process mutex cannot coordinate another process. Two processes that open the same JSONL file can lose each other's writes; give each JSONL file exactly one owning process.
<a id="member-close"></a>
- `close(): Promise<void>` — Wait for the writes that were called before this call. The storage keeps no file handle, so nothing is released, and a later read or write still works. Idempotent.
<a id="member-events"></a>
- `events: GraphEventEmitter` — Get the event emitter for subscribing to graph changes.
<a id="member-cachedgraph"></a>
- `cachedGraph: ReadonlyKnowledgeGraph` — Synchronous access to the in-memory cached graph. Returns `null` if the cache is not yet warm — in which case consumers should call `loadGraph()` once to populate it and then use this accessor on subsequent reads.  Intended for integrations that need a synchronous read path backed by `GraphStorage`'s already-materialized cache (e.g., the `ObservableDataModel` adapter consumed by JSON-UI's `DataProvider`, which must supply a synchronous `snapshot()` to React's `useSyncExternalStore`). Most callers should prefer `loadGraph()`, which lazy-loads on first call.  Ownership: the returned reference is the LIVE cache object in every environment. It is never copied or frozen (unlike `loadGraph()` outside production), and writes update it in place. Do NOT mutate it or keep it as a snapshot. Use `getGraphForMutation()` for an independent copy.
<a id="member-loadgraph"></a>
- `loadGraph(): Promise<ReadonlyKnowledgeGraph>` — Load the knowledge graph from disk (read-only access).  Ownership: the result is a READ-ONLY BORROWED VIEW. Do not mutate it or any nested object, and do not keep it across writes. In production it is the live cache (O(1), no copy). Outside production (`NODE_ENV !== 'production'`) it is a deep-frozen copy, so a mutation throws a TypeError. To change data, use getGraphForMutation().  A line that is not valid JSON, or that cannot be sanitized, does not stop the load. The load skips the line and counts it. The load then writes one warning with the number of skipped lines. In segment mode, `FileSegmentStorage` writes one warning for each segment that skipped lines.
<a id="member-getgraphformutation"></a>
- `getGraphForMutation(): Promise<KnowledgeGraph>` — Get a mutable copy of the graph for write operations.  Ownership: the result is a fully independent deep copy. The caller owns every nested object (for example `metadata`), and edits never reach the live cache until the graph is saved.
<a id="member-isloaded"></a>
- `isLoaded(): boolean` — Report whether the cache is loaded.
<a id="member-ensureloaded"></a>
- `ensureLoaded(): Promise<void>` — Ensure the cache is loaded from disk. Concurrent callers share the same in-flight promise so `loadFromDisk` runs at most once per cold-cache window. On error, the in-flight promise is cleared (not the cache) so the next caller retries from disk.
<a id="member-savegraph"></a>
- `saveGraph(graph: KnowledgeGraph): Promise<void>` — Save the knowledge graph to disk.  OPTIMIZED: Updates cache directly after write to avoid re-reading. THREAD-SAFE: Uses mutex to prevent concurrent write operations.  Writes the graph to JSONL format, with one JSON object per line. The storage saves and caches a copy of the graph, so a later change to the caller's graph does not reach the cache.
<a id="member-appendentity"></a>
- `appendEntity(entity: Entity): Promise<void>` — Append a single entity to the file (O(1) write operation).  OPTIMIZED: Uses file append instead of full rewrite. THREAD-SAFE: Uses mutex to prevent concurrent write operations. Updates cache in-place and triggers compaction when threshold is reached. The cache keeps a copy of the entity, not the caller's object.
<a id="member-appendentities"></a>
- `appendEntities(entities: Entity[]): Promise<void>` — Append multiple entities in a single write (S2 delta persistence).  One serialized block, one fsync — O(changed) instead of the previous manager-level full-graph rewrite. Cache/index maintenance and event emission are per-entity (`entity:created` fires exactly once per entity; no `graph:saved` — that event is reserved for true full-graph writes).  Duplicate names follow the same upsert semantics as `appendEntity`. The cache keeps copies of the entities, not the caller's objects.  Segment mode (`MEMORY_STORAGE_SEGMENT_COUNT >= 2`) falls back to a single full `saveAll` for the whole batch (documented segment-mode limitation; single-file mode stays O(changed)).
<a id="member-appendrelation"></a>
- `appendRelation(relation: Relation): Promise<void>` — Append a single relation to the file (O(1) write operation).  OPTIMIZED: Uses file append instead of full rewrite. THREAD-SAFE: Uses mutex to prevent concurrent write operations. Updates cache in-place and triggers compaction when threshold is reached. The cache keeps a copy of the relation, not the caller's object.
<a id="member-appendrelations"></a>
- `appendRelations(relations: Relation[]): Promise<void>` — Append multiple relations in a single write (S2 delta persistence).  One serialized block, one fsync. Emits `relation:created` exactly once per relation; no `graph:saved`. Duplicate keys follow the same upsert semantics as `appendRelation`. The cache keeps copies of the relations.  Segment mode falls back to a single full `saveAll` for the batch.
<a id="member-compact"></a>
- `compact(): Promise<void>` — Compact the file by rewriting it with only current cache contents.  THREAD-SAFE: Uses mutex to prevent concurrent operations. Removes duplicate entries and cleans up the file. Resets pending appends counter.
<a id="member-getpendingappends"></a>
- `getPendingAppends(): number` — Get the current pending appends count.  Useful for testing compaction behavior.
<a id="member-updateentity"></a>
- `updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean>` — Update an entity in-place in the cache and append to file.  OPTIMIZED: Modifies cache directly and appends updated version to file. THREAD-SAFE: Uses mutex to prevent concurrent write operations. Does not rewrite the entire file - compaction handles deduplication later.
<a id="member-updateentities"></a>
- `updateEntities(batch: Array<{ name: string; updates: Partial<Entity>; }>, options?: { timestamp?: string; }): Promise<Entity[]>` — Update multiple entities in a single write (S2 delta persistence).  Validates that every named entity exists **before** applying anything (all-or-nothing, preserving the atomic semantics of the previous full-graph-save path), then appends one updated JSONL line per entity with a single fsync. Emits `entity:updated` exactly once per entity (with `previousValues`); no `graph:saved`.  Timestamp semantics: an explicit `updates.lastModified` wins; otherwise `options.timestamp` (letting callers stamp a whole batch uniformly); otherwise the current time.  Segment mode falls back to a single full `saveAll` for the batch.
<a id="member-deleteentities"></a>
- `deleteEntities(names: string[]): Promise<{ deletedEntities: Entity[]; deletedRelations: Relation[]; }>` — Delete entities (and cascade-delete every relation touching them) as a targeted storage operation (S2 delta persistence).  **JSONL delete strategy (documented):** JSONL is append-only, so a delete cannot be expressed as an appended line — the file is rewritten **once per call** from the filtered in-memory state (O(graph) for deletes, while creates/updates stay O(changed)). Cache and index maintenance is incremental (O(deleted)); `pendingAppends` resets to 0 because the rewrite doubles as a compaction.  Emits `entity:deleted` once per deleted entity and `relation:deleted` once per cascaded relation; no `graph:saved` (reserved for true full-graph writes). Names that don't exist are silently ignored; a call that deletes nothing performs no write and emits nothing.  Segment mode rewrites one segment when all deleted entities and cascaded relations share an owner; otherwise it uses `saveAll`.
<a id="member-deleterelations"></a>
- `deleteRelations(keys: Array<Pick<Relation, "from" | "to" | "relationType">>, options?: { touchEntities?: string[]; timestamp?: string; }): Promise<Relation[]>` — Delete relations by composite key as a targeted storage operation (S2 delta persistence).  **JSONL delete strategy (documented):** as with `deleteEntities`, a relation delete rewrites the file once per call (O(graph)); cache and index maintenance is O(deleted). When only `touchEntities` timestamp bumps apply (no relation actually matched), the write degrades to a cheap O(touched) line append instead of a rewrite.  `options.touchEntities` bumps `lastModified` on the named entities in the **same atomic write** — preserving `RelationManager`'s historical "affected entities get a timestamp bump" semantics. Non-existent entity names in `touchEntities` are ignored.  Emits `relation:deleted` once per actually-deleted relation and `entity:updated` (changes = `{ lastModified }`) once per touched entity; no `graph:saved`. A call that deletes nothing and touches nothing performs no write and emits nothing.  Segment mode rewrites one segment when the relation owners and touched entities share it; otherwise it uses `saveAll`.
<a id="member-renameentity"></a>
- `renameEntity(oldName: string, newName: string): Promise<Entity>` — Atomically rename an entity, rewriting every stored reference to the old name: - `Relation.from` / `Relation.to` - other entities' `parentId` - version-chain fields on all entities (`parentEntityName`,   `rootEntityName`, `supersededBy`) — including self-references on   the renamed entity itself.  The entity's `id`, `createdAt`, and all other fields are preserved; only `lastModified` is bumped. Referencing entities/relations keep their own timestamps (a rename is a pure reference rewrite, their content did not change).  Implementation: load-mutate-save via `saveGraphInternal`, which fully rewrites the file and rebuilds every in-memory index (NameIndex / TypeIndex / LowercaseCache / RelationIndex / ObservationIndex) — the same pattern other bulk mutations use. This also makes segment mode (`MEMORY_STORAGE_SEGMENT_COUNT >= 2`) correct for free: `saveAll` re-routes every entity through `fnv1a32(name) % N`, so the renamed entity migrates to its new owning segment atomically (manifest-based multi-file commit).  Does NOT emit entity events itself — `EntityManager.renameEntity` emits `entity:renamed` + `entity:deleted` + `entity:created` after the storage write succeeds. (`saveGraphInternal` still emits its usual `graph:saved`.)
<a id="member-clearcache"></a>
- `clearCache(): void` — Manually clear the cache.  Useful for testing or when external processes modify the file.
<a id="member-getfilepath"></a>
- `getFilePath(): string` — Get the file path being used for storage.
<a id="member-getentitybyname"></a>
- `getEntityByName(name: string): Entity | undefined` — Get an entity by name in O(1) time.  OPTIMIZED: Uses NameIndex for constant-time lookup.
<a id="member-hasentity"></a>
- `hasEntity(name: string): boolean` — Check if an entity exists by name in O(1) time.
<a id="member-getentitiesbytype"></a>
- `getEntitiesByType(entityType: string): Entity[]` — Get all entities of a given type in O(1) time.  OPTIMIZED: Uses TypeIndex for constant-time lookup of entity names, then uses NameIndex for O(1) entity retrieval.
<a id="member-getlowercased"></a>
- `getLowercased(entityName: string): LowercaseData | undefined` — Get pre-computed lowercase data for an entity.  OPTIMIZED: Avoids repeated toLowerCase() calls during search.
<a id="member-getentitytypes"></a>
- `getEntityTypes(): string[]` — Get all unique entity types in the graph.
<a id="member-hascachedrelation"></a>
- `hasCachedRelation(relation: Relation): boolean` — Exact membership against the loaded relation index.
<a id="member-getrelationsfrom"></a>
- `getRelationsFrom(entityName: string): Relation[]` — Get all relations where the entity is the source (outgoing relations) in O(1) time.  OPTIMIZED: Uses RelationIndex for constant-time lookup.
<a id="member-getrelationsto"></a>
- `getRelationsTo(entityName: string): Relation[]` — Get all relations where the entity is the target (incoming relations) in O(1) time.  OPTIMIZED: Uses RelationIndex for constant-time lookup.
<a id="member-getrelationsfor"></a>
- `getRelationsFor(entityName: string): Relation[]` — Get all relations involving the entity (both incoming and outgoing) in O(1) time.  OPTIMIZED: Uses RelationIndex for constant-time lookup.
<a id="member-getrelationsingraphorder"></a>
- `getRelationsInGraphOrder(entityName: string): Relation[]` — Incident relations in loaded graph order, with each self-loop included once.
<a id="member-hasrelations"></a>
- `hasRelations(entityName: string): boolean` — Check if an entity has any relations.
<a id="member-getentitiesbyobservationword"></a>
- `getEntitiesByObservationWord(word: string): Set<string>` — Get entities that have observations containing the given word. Uses the observation index for O(1) lookup.  OPTIMIZED: Uses ObservationIndex for constant-time lookup instead of linear scan through all entities and their observations.
<a id="member-getentitiesbyanyobservationword"></a>
- `getEntitiesByAnyObservationWord(words: string[]): Set<string>` — Get entities that have observations containing ANY of the given words (union). Uses the observation index for O(1) lookup per word.  OPTIMIZED: Uses ObservationIndex for constant-time lookups.
<a id="member-getentitiesbyallobservationwords"></a>
- `getEntitiesByAllObservationWords(words: string[]): Set<string>` — Get entities that have observations containing ALL of the given words (intersection). Uses the observation index for O(1) lookup per word.  OPTIMIZED: Uses ObservationIndex for constant-time lookups and set intersection.
<a id="member-getobservationindexstats"></a>
- `getObservationIndexStats(): { wordCount: number; entityCount: number; }` — Get statistics about the observation index.
<a id="member-transaction"></a>
- `transaction(): BatchTransaction` — Create a new batch transaction for atomic operations.  Returns a BatchTransaction instance that can be used to queue multiple operations and execute them atomically with a single save operation.

## Examples

**In[1]:=**
```ts
const storage = new GraphStorage('/path/to/memory.jsonl');
const graph = await storage.loadGraph();
graph.entities.push(newEntity);
await storage.saveGraph(graph);
```
*Not executed during generation.*

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/GraphStorage.ts#L250`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/GraphStorage.ts#L250)

<!-- END GENERATED -->
