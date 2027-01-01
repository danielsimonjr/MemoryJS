[MemoryJS Reference](../../index.md) / [types](index.md) / IGraphStorage

# IGraphStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1208)

**Usage**

```ts
interface IGraphStorage
```

Interface for graph storage implementations.

## Import

```ts
import type { IGraphStorage } from '@danielsimonjr/memoryjs';
```

## Details

- This abstraction allows for different storage backends:
- JSONLStorage (current implementation)
- SQLiteStorage (future implementation)
- MemoryStorage (for testing)
- All implementations must maintain the same semantics for data persistence and retrieval.

### TypeScript signatures

```ts
interface IGraphStorage
```

## Public Members

<a id="member-loadgraph"></a>
- `loadGraph(): Promise<ReadonlyKnowledgeGraph>` — Load the knowledge graph from storage (read-only access). Ownership contract: the result is a READ-ONLY BORROWED VIEW of the storage cache. Callers must not mutate it or any nested object. Implementations may return the live cache in production. Outside production they return a deep-frozen copy, so a mutation throws.
<a id="member-getgraphformutation"></a>
- `getGraphForMutation(): Promise<KnowledgeGraph>` — Get a mutable copy of the graph for write operations. Ownership contract: the result is a fully independent deep copy. No nested object is shared with the storage cache.
<a id="member-ensureloaded"></a>
- `ensureLoaded(): Promise<void>` — Ensure the storage is loaded/initialized.
<a id="member-isloaded"></a>
- `isLoaded?(): boolean` — Report whether the storage has loaded, so a caller can skip the `ensureLoaded()` await on a warm storage. Optional: a storage without it is treated as not loaded, and the caller awaits `ensureLoaded()`.
<a id="member-cachedgraph"></a>
- `readonly cachedGraph: ReadonlyKnowledgeGraph | null` — In-memory cached graph if one is currently loaded, else null. Side-effect-free getter — does NOT trigger a load. Used by `Diagnostics` and similar observability surfaces that want a cheap peek at the current state without forcing I/O. Ownership contract: the result is the LIVE cache in every environment. Unlike `loadGraph()`, it is never copied or frozen, and storages update it in place. Callers must not mutate it or keep it as a snapshot. For an independent snapshot, use `getGraphForMutation()`.
<a id="member-savegraph"></a>
- `saveGraph(graph: KnowledgeGraph): Promise<void>` — Save the entire knowledge graph to storage. Ownership contract: the storage saves and caches a copy of `graph`. The caller keeps its objects. A later change to them does not reach the cache, and no later write changes them.
<a id="member-appendentity"></a>
- `appendEntity(entity: Entity): Promise<void>` — Append a single entity to storage (O(1) write operation). Ownership contract: the storage caches a copy of `entity`, as for `saveGraph`.
<a id="member-appendrelation"></a>
- `appendRelation(relation: Relation): Promise<void>` — Append a single relation to storage (O(1) write operation). Ownership contract: the storage caches a copy of `relation`, as for `saveGraph`.
<a id="member-updateentity"></a>
- `updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean>` — Update an entity in storage.
<a id="member-renameentity"></a>
- `renameEntity?(oldName: string, newName: string): Promise<Entity>` — Atomically rename an entity, rewriting every stored reference to the old name: `Relation.from`/`Relation.to`, other entities' `parentId`, and the version-chain fields (`parentEntityName`, `rootEntityName`, `supersededBy`). The entity's `id`, `createdAt`, and all other fields are preserved; `lastModified` is updated. OPTIONAL member: kept optional so pre-existing third-party / test implementations of this interface remain valid without changes. Both first-party backends (`GraphStorage`, `SQLiteStorage`) implement it; `EntityManager.renameEntity` requires it.
<a id="member-appendentities"></a>
- `appendEntities?(entities: Entity[]): Promise<void>` — Append a batch of entities in one storage operation.
<a id="member-appendrelations"></a>
- `appendRelations?(relations: Relation[]): Promise<void>` — Append a batch of relations in one storage operation.
<a id="member-updateentities"></a>
- `updateEntities?(batch: Array<{ name: string; updates: Partial<Entity>; }>, options?: { timestamp?: string; }): Promise<Entity[]>` — Update a batch of entities all-or-nothing; resolves to the updated entities.
<a id="member-deleteentities"></a>
- `deleteEntities?(names: string[]): Promise<{ deletedEntities: Entity[]; deletedRelations: Relation[]; }>` — Delete entities by name, cascading to their relations.
<a id="member-deleterelations"></a>
- `deleteRelations?(keys: Array<Pick<Relation, 'from' | 'to' | 'relationType'>>, options?: { touchEntities?: string[]; timestamp?: string; }): Promise<Relation[]>` — Delete relations by key; `touchEntities` get their `lastModified` bumped.
<a id="member-graphmutex"></a>
- `readonly graphMutex?: { acquire(options?: { signal?: AbortSignal; }): Promise<() => void>; }` — Manager-level write lock (see `GraphStorage.graphMutex`). Structural mirror of `utils/AsyncMutex.acquire`; `types/` must not import it. Optional so third-party fakes without a lock still compose.
<a id="member-events"></a>
- `readonly events?: IGraphEventEmitter` — Graph event emitter powering event-driven derived views (TF-IDF sync, rank priors, embedding caches, columnar observation mirroring). OPTIONAL member: kept optional so pre-existing third-party / test implementations of this interface remain valid without changes (same precedent as `renameEntity`). Both first-party backends (`GraphStorage`, `SQLiteStorage`) expose one; derived views no-op gracefully when it is absent. Typed via the structural `IGraphEventEmitter` contract (declared later in this module) so the types layer stays a leaf (S10). The concrete `core/GraphEventEmitter.ts` class declares `implements IGraphEventEmitter`.
<a id="member-compact"></a>
- `compact(): Promise<void>` — Compact the storage by removing duplicates.
<a id="member-clearcache"></a>
- `clearCache(): void` — Clear any in-memory cache.
<a id="member-getentitybyname"></a>
- `getEntityByName(name: string): Entity | undefined` — Get an entity by name in O(1) time.
<a id="member-hasentity"></a>
- `hasEntity(name: string): boolean` — Check if an entity exists by name.
<a id="member-getentitiesbytype"></a>
- `getEntitiesByType(entityType: string): Entity[]` — Get all entities of a given type.
<a id="member-getentitytypes"></a>
- `getEntityTypes(): string[]` — Get all unique entity types in the storage.
<a id="member-getlowercased"></a>
- `getLowercased(entityName: string): LowercaseData | undefined` — Get pre-computed lowercase data for an entity.
<a id="member-fulltextsearch"></a>
- `fullTextSearch?(query: string, options?: { limit?: number; rank?: boolean; }): Array<{ name: string; score: number; }> | Promise<Array<{ name: string; score: number; }>>` — Optional storage-native lexical candidate retrieval. Indexed backends expose BM25/FTS-ranked entity names; in-memory backends may omit it. `rank: false` requests matching names only. The backend performs no scoring and no ordering, and every score is 0. The option serves a caller that scores the candidates itself. That caller needs the whole set, so it passes a `limit` of at least the corpus size. A backend that cannot skip ranking ignores the option.
<a id="member-getentitiesbycontenthash"></a>
- `getEntitiesByContentHash?(contentHash: string): Entity[] | Promise<Entity[]>` — Optional indexed lookup for exact MemoryEngine content-hash dedup.
<a id="member-getsessionentities"></a>
- `getSessionEntities?(sessionId: string, options?: { limit?: number; role?: 'user' | 'assistant' | 'system'; order?: 'asc' | 'desc'; }): Entity[] | Promise<Entity[]>` — Optional targeted session-turn query for agent-memory backends.
<a id="member-countsessionentities"></a>
- `countSessionEntities?(sessionId: string): number | Promise<number>` — Optional targeted session cardinality query.
<a id="member-getrelationsfrom"></a>
- `getRelationsFrom(entityName: string): Relation[]` — Get all relations where the entity is the source (outgoing relations) in O(1) time.
<a id="member-hascachedrelation"></a>
- `hasCachedRelation?(relation: Relation): boolean` — Check exact membership after loading the graph.
<a id="member-getrelationsto"></a>
- `getRelationsTo(entityName: string): Relation[]` — Get all relations where the entity is the target (incoming relations) in O(1) time.
<a id="member-getrelationsfor"></a>
- `getRelationsFor(entityName: string): Relation[]` — Get all relations involving the entity (both incoming and outgoing) in O(1) time.
<a id="member-getrelationsingraphorder"></a>
- `getRelationsInGraphOrder?(entityName: string): Relation[]` — Incident relations in loaded graph order, with each self-loop included once.
<a id="member-hasrelations"></a>
- `hasRelations(entityName: string): boolean` — Check if an entity has any relations.
<a id="member-getfilepath"></a>
- `getFilePath(): string` — Get the storage path/location.
<a id="member-getpendingappends"></a>
- `getPendingAppends(): number` — Get the current pending appends count.

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1208)

<!-- END GENERATED -->
