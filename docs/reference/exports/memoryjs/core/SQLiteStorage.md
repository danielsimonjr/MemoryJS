[MemoryJS Reference](../../index.md) / [core](index.md) / SQLiteStorage

# SQLiteStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/SQLiteStorage.ts:209`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/SQLiteStorage.ts#L209)

**Usage**

```ts
new SQLiteStorage(dbFilePath)
```

SQLiteStorage manages persistence of the knowledge graph using native SQLite.

## Import

```ts
import { SQLiteStorage } from '@danielsimonjr/memoryjs';
```

## Details

- Uses `node:sqlite` (Node 22.16+) with full FTS5 support, referential integrity, and proper ACID transactions.

## TypeScript Signatures

```ts
class SQLiteStorage
new SQLiteStorage(dbFilePath: string): SQLiteStorage
```

## Public Members

<a id="member-whenwritessettled"></a>
- `whenWritesSettled(): Promise<void>` — Wait until every write call that started before this call has settled. Opens nothing.
<a id="member-graphmutex"></a>
- `readonly graphMutex: AsyncMutex` — Application-level mutex for managers to serialize validate+mutate+save. Mirrors `GraphStorage.graphMutex` — `EntityManager` / `RelationManager` / `ObservationManager` acquire it around their read-modify-write cycles, so it must exist on every backend those managers can be handed. (Previously missing here, which made manager-level batch mutations crash on the SQLite backend.)
<a id="member-cachedgraph"></a>
- `cachedGraph: KnowledgeGraph` — Public read-only view of the in-memory cache. Side-effect-free — does NOT force a load. Returns null when the cache has not been populated yet. Mirrors `GraphStorage.cachedGraph` so observability code (`ctx.diagnostics`) works uniformly across both backends.  Ownership: this is the LIVE cache in every environment (never copied or frozen, updated in place). Do not mutate it or keep it as a snapshot; use `getGraphForMutation()` for an independent copy.
<a id="member-events"></a>
- `events: GraphEventEmitter` — Get the event emitter for subscribing to graph changes.  Emission parity with `GraphStorage` (one-for-one at the equivalent mutation points): - `graph:loaded` — after `loadCache()` populates the in-memory cache - `graph:saved` — after `saveGraph()` commits a full-graph write - `entity:created` — `appendEntity()` - `relation:created` — `appendRelation()` - `entity:updated` — `updateEntity()` (with `previousValues`) - rename events (`entity:renamed` → `entity:deleted` → `entity:created`)   are emitted by `EntityManager.renameEntity` (manager level, same as   the JSONL path) — `renameEntity()` here intentionally emits nothing   so each event fires exactly once.
<a id="member-loadgraph"></a>
- `loadGraph(): Promise<ReadonlyKnowledgeGraph>` — Load the knowledge graph (read-only access).  Ownership: the result is a READ-ONLY BORROWED VIEW. Do not mutate it or any nested object, and do not keep it across writes. In production it is the live cache (O(1), no copy). Outside production (`NODE_ENV !== 'production'`) it is a deep-frozen copy, so a mutation throws a TypeError. To change data, use getGraphForMutation().
<a id="member-getgraphformutation"></a>
- `getGraphForMutation(): Promise<KnowledgeGraph>` — Get a mutable copy of the graph for write operations.  Ownership: the result is a fully independent deep copy. The caller owns every nested object, and edits never reach the live cache.
<a id="member-isloaded"></a>
- `isLoaded(): boolean` — Report whether the database is open and the cache is loaded.
<a id="member-ensureloaded"></a>
- `ensureLoaded(): Promise<void>` — Ensure the storage is loaded/initialized.
<a id="member-savegraph"></a>
- `saveGraph(callerGraph: KnowledgeGraph): Promise<void>` — Save the entire knowledge graph to storage.  THREAD-SAFE: Uses mutex to prevent concurrent write operations. The storage saves and caches a copy of the graph, so a later change to the caller's graph does not reach the cache.
<a id="member-appendentity"></a>
- `appendEntity(entity: Entity): Promise<void>` — Append a single entity to storage.  THREAD-SAFE: Uses mutex to prevent concurrent write operations. The cache keeps a copy of the entity, not the caller's object.
<a id="member-appendentities"></a>
- `appendEntities(entities: Entity[]): Promise<void>` — Append multiple entities in a single transaction (S2 delta persistence). One transaction, one cached prepared statement — O(changed) instead of the previous manager-level DELETE-all + reinsert-all `saveGraph`. Emits `entity:created` exactly once per entity; no `graph:saved` (reserved for true full-graph writes). The cache keeps copies of the entities, not the caller's objects.
<a id="member-appendrelation"></a>
- `appendRelation(relation: Relation): Promise<void>` — Append a single relation to storage.  THREAD-SAFE: Uses mutex to prevent concurrent write operations. The cache keeps a copy of the relation, not the caller's object.
<a id="member-appendrelations"></a>
- `appendRelations(relations: Relation[]): Promise<void>` — Append multiple relations in a single transaction (S2 delta persistence). Emits `relation:created` exactly once per relation; no `graph:saved`. The cache keeps copies of the relations.
<a id="member-updateentity"></a>
- `updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean>` — Update an entity in storage.  THREAD-SAFE: Uses mutex to prevent concurrent write operations.
<a id="member-updateentities"></a>
- `updateEntities(batch: Array<{ name: string; updates: Partial<Entity>; }>, options?: { timestamp?: string; }): Promise<Entity[]>` — Update multiple entities in a single transaction (S2 delta persistence).  Validates that every named entity exists **before** applying anything (all-or-nothing, matching the atomicity of the previous full-graph-save path). Emits `entity:updated` exactly once per entity (with `previousValues`); no `graph:saved`.  Timestamp semantics: an explicit `updates.lastModified` wins; otherwise `options.timestamp`; otherwise the current time.
<a id="member-deleteentities"></a>
- `deleteEntities(names: string[]): Promise<{ deletedEntities: Entity[]; deletedRelations: Relation[]; }>` — Delete entities with targeted row operations (S2 delta persistence).  Runs one transaction that deletes the named entity rows, every relation touching them, and their embedding rows (when the embeddings table exists). Foreign keys are toggled OFF around the transaction to preserve the historical cascade semantics of the previous `saveGraph`-based delete path: children of a deleted parent keep their (dangling) `parentId`, exactly as the JSONL backend does — with FK ON, SQLite's `ON DELETE SET NULL` would silently null them out, a behavior change. Relations are therefore deleted explicitly rather than via the FK cascade. The FTS5 `entities_ad` trigger still fires per deleted row, keeping the full-text index clean.  Emits `entity:deleted` once per deleted entity and `relation:deleted` once per cascaded relation; no `graph:saved`. Unknown names are silently ignored; a call that deletes nothing performs no writes and emits nothing.
<a id="member-deleterelations"></a>
- `deleteRelations(keys: Array<Pick<Relation, "from" | "to" | "relationType">>, options?: { touchEntities?: string[]; timestamp?: string; }): Promise<Relation[]>` — Delete relations by composite key with targeted row operations (S2 delta persistence).  `options.touchEntities` bumps `lastModified` on the named entities in the same transaction (preserving `RelationManager`'s historical "affected entities get a timestamp bump" semantics); unknown names are ignored.  Emits `relation:deleted` once per actually-deleted relation and `entity:updated` (changes = `{ lastModified }`) once per touched entity; no `graph:saved`. A call that deletes nothing and touches nothing performs no writes and emits nothing.
<a id="member-renameentity"></a>
- `renameEntity(oldName: string, newName: string): Promise<Entity>` — Atomically rename an entity, rewriting every stored reference to the old name inside a single SQLite transaction: - `entities.name` (+ `lastModified` bump on the renamed row) - `relations.fromEntity` / `relations.toEntity` - other entities' `parentId` - version-chain columns (`parentEntityName`, `rootEntityName`,   `supersededBy` — all native columns, not JSON fields) - `embeddings.entityName` (when the embeddings table exists)  FTS5 stays in sync automatically: the `entities_au` AFTER UPDATE trigger re-indexes each touched row (delete old values / insert new).  Foreign keys are toggled OFF around the transaction (same pattern as `saveGraph`): `relations.fromEntity/toEntity` and `entities.parentId` reference `entities(name)` with no ON UPDATE action, so renaming the parent key first would otherwise fail the FK check mid-flight.  Referencing rows keep their own timestamps (a rename is a pure reference rewrite; their content did not change).  Does NOT emit entity events itself — `EntityManager.renameEntity` emits `entity:renamed` + `entity:deleted` + `entity:created` after the storage write succeeds (same division of responsibility as the JSONL path). Emitting here as well would double-fire those events. Unlike `GraphStorage.renameEntity` (which routes through `saveGraphInternal` and therefore also emits `graph:saved` as an implementation artifact of the full-file rewrite), this targeted SQL transaction emits no `graph:saved` — no full-graph write happens.
<a id="member-compact"></a>
- `compact(): Promise<void>` — Compact the storage (runs VACUUM to reclaim space).  THREAD-SAFE: Uses mutex to prevent concurrent operations.
<a id="member-clearcache"></a>
- `clearCache(): void` — Clear any in-memory cache.
<a id="member-getentitybyname"></a>
- `getEntityByName(name: string): Entity | undefined` — Get an entity by name in O(1) time.  OPTIMIZED: Uses NameIndex for constant-time lookup.
<a id="member-hasentity"></a>
- `hasEntity(name: string): boolean` — Check if an entity exists by name in O(1) time.
<a id="member-getentitiesbytype"></a>
- `getEntitiesByType(entityType: string): Entity[]` — Get all entities of a given type in O(1) time.  OPTIMIZED: Uses TypeIndex for constant-time lookup of entity names, then uses NameIndex for O(1) entity retrieval.
<a id="member-getentitytypes"></a>
- `getEntityTypes(): string[]` — Get all unique entity types in the graph.
<a id="member-getlowercased"></a>
- `getLowercased(entityName: string): LowercaseData | undefined` — Get pre-computed lowercase data for an entity.
<a id="member-getentitiesbycontenthash"></a>
- `getEntitiesByContentHash(contentHash: string): Entity[]` — Use the native contentHash index for exact MemoryEngine dedup.
<a id="member-getsessionentities"></a>
- `getSessionEntities(sessionId: string, options?: { limit?: number; role?: "user" | "assistant" | "system"; order?: "asc" | "desc"; }): Entity[]` — Query only the rows belonging to one agent-memory session. The expression matches idx_entities_session_created_at.
<a id="member-countsessionentities"></a>
- `countSessionEntities(sessionId: string): number` — Count session turns without materializing or sorting them.
<a id="member-fulltextsearch"></a>
- `fullTextSearch(query: string, options?: { limit?: number; rank?: boolean; }): Array<{ name: string; score: number; }>` — Perform full-text search using FTS5.
<a id="member-simplesearch"></a>
- `simpleSearch(searchTerm: string): string[]` — Perform a simple text search (LIKE-based, case-insensitive).
<a id="member-getfilepath"></a>
- `getFilePath(): string` — Get the storage path/location.
<a id="member-getpendingappends"></a>
- `getPendingAppends(): number` — Get the current pending changes count.
<a id="member-flush"></a>
- `flush(): Promise<void>` — Force persistence to disk (SQLite writes immediately; this checkpoints WAL).
<a id="member-close"></a>
- `close(): void` — Close the database connection (and any pooled read connections).
<a id="member-recordfilter"></a>
- `recordFilter(observation: FilterObservation): void` — Record a search-filter observation for the partial-index advisor. Deprecated (DES-9): counts only, when `MEMORY_SQLITE_AUTO_INDEX` is set. No DDL is issued; no index is created.
<a id="member-partialindexadvisorsnapshot"></a>
- `partialIndexAdvisorSnapshot(): ReturnType<PartialIndexAdvisor["snapshot"]>` — Read-only snapshot of the advisor's current state.
<a id="member-hascachedrelation"></a>
- `hasCachedRelation(relation: Relation): boolean` — Exact membership against the loaded relation index.
<a id="member-getrelationsfrom"></a>
- `getRelationsFrom(entityName: string): Relation[]` — Get all relations where the entity is the source (outgoing relations).  OPTIMIZED: Uses SQLite index on fromEntity for O(log n) lookup.
<a id="member-getrelationsto"></a>
- `getRelationsTo(entityName: string): Relation[]` — Get all relations where the entity is the target (incoming relations).  OPTIMIZED: Uses SQLite index on toEntity for O(log n) lookup.
<a id="member-getrelationsfor"></a>
- `getRelationsFor(entityName: string): Relation[]` — Get all relations involving the entity (both incoming and outgoing).  OPTIMIZED: Phase 4 Sprint 1 - Uses bidirectional cache for O(1) repeated lookups.
<a id="member-getrelationsingraphorder"></a>
- `getRelationsInGraphOrder(entityName: string): Relation[]` — Incident relations in loaded graph order, with each self-loop included once.
<a id="member-hasrelations"></a>
- `hasRelations(entityName: string): boolean` — Check if an entity has any relations.
<a id="member-storeembedding"></a>
- `storeEmbedding(entityName: string, vector: number[], model: string, contentHash?: string): void` — Phase 4 Sprint 11: Store an embedding for an entity.
<a id="member-getembedding"></a>
- `getEmbedding(entityName: string): number[] | null` — Phase 4 Sprint 11: Get an embedding for an entity.
<a id="member-loadallembeddings"></a>
- `loadAllEmbeddings(): Promise<[string, number[]][]>` — Phase 4 Sprint 11: Load all embeddings from storage.
<a id="member-loadembeddingmetadata"></a>
- `loadEmbeddingMetadata(): Promise<Array<{ entityName: string; embeddingModel: string; contentHash: string | null; }>>` — Load the metadata of every stored embedding, without the vectors.
<a id="member-removeembedding"></a>
- `removeEmbedding(entityName: string): void` — Phase 4 Sprint 11: Remove an embedding for an entity.
<a id="member-clearallembeddings"></a>
- `clearAllEmbeddings(): void` — Phase 4 Sprint 11: Clear all embeddings from storage.
<a id="member-hasembedding"></a>
- `hasEmbedding(entityName: string): boolean` — Phase 4 Sprint 11: Check if an entity has an embedding.
<a id="member-getembeddingstats"></a>
- `getEmbeddingStats(): { count: number; models: string[]; }` — Phase 4 Sprint 11: Get embedding statistics.

## Examples

**In[1]:=**
```ts
const storage = new SQLiteStorage('/path/to/memory.db');
await storage.ensureLoaded();
const graph = await storage.loadGraph();
```
*Not executed during generation.*

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/SQLiteStorage.ts#L209`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/SQLiteStorage.ts#L209)

<!-- END GENERATED -->
