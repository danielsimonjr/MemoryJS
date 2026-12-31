[MemoryJS Reference](../../index.md) / core

# core

<!-- BEGIN GENERATED (api-docs-gen) -->

40 public exports in category **core**.

| Export | Kind | Description |
| --- | --- | --- |
| [`BatchTransaction`](BatchTransaction.md) | class | Fluent API for building and executing batch transactions. |
| [`canTransition`](canTransition.md) | function | Whether `from → to` is a legal status transition. |
| [`createStorage`](createStorage.md) | function | Create a storage instance based on configuration. |
| [`createStorageFromPath`](createStorageFromPath.md) | function | Create a storage instance from a file path. |
| [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) | const | Default status for entities that predate the state-machine field. |
| [`DeltaCapableStorage`](DeltaCapableStorage.md) | type | Storage whose five batch delta primitives are all present. |
| [`effectiveStatus`](effectiveStatus.md) | function | Coerce a possibly-undefined status (e.g. from a pre-Phase-1 entity) to a concrete `EntityStatus`. Centralised so back-compat behaviour can b |
| [`EntityManager`](EntityManager.md) | class | Creates, reads and lists the entities of a knowledge graph, and updates their stored fields. |
| [`EntityManagerOptions`](EntityManagerOptions.md) | interface | Options for constructing an EntityManager. |
| [`EntityStateMachine`](EntityStateMachine.md) | class | Stateless validator for entity status transitions. Stateless on purpose — the source of truth for an entity's status lives in storage; this  |
| [`GraphEventEmitter`](GraphEventEmitter.md) | class | Phase 10 Sprint 2: Event emitter for graph change notifications. |
| [`GraphStorage`](GraphStorage.md) | class | GraphStorage manages persistence of the knowledge graph to disk. |
| [`GraphTraversal`](GraphTraversal.md) | class | Graph traversal algorithms for knowledge graph analysis. |
| [`hasDeltaPrimitives`](hasDeltaPrimitives.md) | function | True when the storage implements all five batch delta primitives. Both first-party backends do; minimal fakes typically do not. |
| [`hasWriteLock`](hasWriteLock.md) | function | True when the storage exposes a `graphMutex` with an `acquire` method. |
| [`HierarchyManager`](HierarchyManager.md) | class | Manages hierarchical relationships between entities. |
| [`IllegalStatusTransitionError`](IllegalStatusTransitionError.md) | class | Thrown when `EntityStateMachine.transition` rejects an illegal transition. |
| [`KnowledgeGraphManager`](KnowledgeGraphManager.md) | class | Holds every manager instance; each is built on first read, apart from the storage, the cache-pressure coordinator, the facades and the obser |
| [`ManagerContext`](ManagerContext.md) | class | Holds the storage and the manager instances for one knowledge graph. Each manager is built on first read, apart from the storage, the cache- |
| [`ManagerContextOptions`](ManagerContextOptions.md) | interface | Options for constructing a {@link ManagerContext}. |
| [`ObservationManager`](ObservationManager.md) | class | Manages observation operations for entities in the knowledge graph. |
| [`ObservationStore`](ObservationStore.md) | class | Content-addressable string store with reference counting. |
| [`ObservationStoreStats`](ObservationStoreStats.md) | interface | Statistics snapshot. |
| [`OperationType`](OperationType.md) | enum | *Unverified: no doc comment* |
| [`preloadSQLiteStorage`](preloadSQLiteStorage.md) | function | Explicitly load and register the SQLiteStorage backend via dynamic `import()`. |
| [`ProceduralGraphConfig`](ProceduralGraphConfig.md) | interface | Config of `createProceduralGraph`: a backing spec (built and owned) or an injected backing (not owned). |
| [`RefEntry`](RefEntry.md) | interface | A single registered alias entry. |
| [`RefIndex`](RefIndex.md) | class | Maintains the alias → entity-name map with O(1) lookups. |
| [`RefIndexStats`](RefIndexStats.md) | interface | Statistics about the ref index. |
| [`RelationManager`](RelationManager.md) | class | Manages relation operations with automatic timestamp handling. |
| [`SQLiteStorage`](SQLiteStorage.md) | class | SQLiteStorage manages persistence of the knowledge graph using native SQLite. |
| [`TransactionManager`](TransactionManager.md) | class | Manages atomic transactions with backup-based rollback. |
| [`TransactionManagerOptions`](TransactionManagerOptions.md) | interface | Options of a {@link TransactionManager}. |
| [`TransactionOperation`](TransactionOperation.md) | type | One staged operation in a {@link TransactionManager} transaction. |
| [`TransactionResult`](TransactionResult.md) | interface | Outcome of {@link TransactionManager.commit}. |
| [`TransitionEvent`](TransitionEvent.md) | interface | Represents a single state transition event in the ledger. |
| [`TransitionFilter`](TransitionFilter.md) | interface | Filter criteria for querying transition events. |
| [`TransitionLedger`](TransitionLedger.md) | class | Append-only audit trail for knowledge graph state changes. |
| [`withStorageWriteLock`](withStorageWriteLock.md) | function | Run `fn` while holding the storage's manager-level write lock. Storages without `graphMutex` run `fn` directly. The lock is released in `fin |
| [`WriteLockableStorage`](WriteLockableStorage.md) | type | Storage that exposes a manager-level write lock. |

<!-- END GENERATED -->
