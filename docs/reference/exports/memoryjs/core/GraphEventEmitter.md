[MemoryJS Reference](../../index.md) / [core](index.md) / GraphEventEmitter

# GraphEventEmitter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/GraphEventEmitter.ts:82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/GraphEventEmitter.ts#L82)

**Usage**

```ts
new GraphEventEmitter(options)
```

Phase 10 Sprint 2: Event emitter for graph change notifications.

## Import

```ts
import { GraphEventEmitter } from '@danielsimonjr/memoryjs';
```

## Details

- Provides a type-safe event system for subscribing to and emitting graph change events. Supports wildcard listeners for all events.
- ## Event contract (S2 delta persistence)
- Since manager mutations became delta operations, per-item events fire **exactly once per logical change** for every mutation path — including batch mutations that previously only emitted `graph:saved`:
- `entity:created`   — per entity, from `appendEntity`/`appendEntities`   (also fired for an INSERT-OR-REPLACE style upsert of an existing name) - `entity:updated`   — per entity, from `updateEntity`/`updateEntities`   and from relation deletes that bump an affected entity's   `lastModified` (changes = `{ lastModified }`) - `entity:deleted`   — per entity, from storage `deleteEntities` - `relation:created` — per relation, from   `appendRelation`/`appendRelations` (including upserts, e.g.   `RelationManager.invalidateRelation`) - `relation:deleted` — per relation, from storage `deleteRelations` and   per cascaded relation from `deleteEntities` - `entity:renamed` → `entity:deleted` → `entity:created` — emitted by   `EntityManager.renameEntity` (manager level, both backends)
- `graph:saved` fires **only** for true full-graph writes: explicit `saveGraph` callers (import/restore, transactions, legacy bulk paths) and the JSONL backend's internal compaction / rename rewrites. Derived views (TF-IDF sync, rank priors, columnar stores) should treat `graph:saved` as a "resync everything" signal and the per-item events as targeted invalidations.

## TypeScript Signatures

```ts
class GraphEventEmitter
new GraphEventEmitter(options?: { suppressListenerErrors?: boolean; }): GraphEventEmitter
```

## Public Members

<a id="member-on"></a>
- `on<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): () => void` — Subscribe to a specific event type.
<a id="member-off"></a>
- `off<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): void` — Unsubscribe from a specific event type.
<a id="member-onany"></a>
- `onAny(listener: GraphEventListener<GraphEvent>): () => void` — Subscribe to all event types.
<a id="member-offany"></a>
- `offAny(listener: GraphEventListener<GraphEvent>): void` — Unsubscribe from all events.
<a id="member-once"></a>
- `once<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): () => void` — Subscribe to an event type, but only receive the first occurrence.
<a id="member-removealllisteners"></a>
- `removeAllListeners(): void` — Remove all listeners for all event types.
<a id="member-listenercount"></a>
- `listenerCount(eventType?: GraphEventType): number` — Get the count of listeners for a specific event type.
<a id="member-emit"></a>
- `emit(event: GraphEvent): void` — Emit an event to all registered listeners.
<a id="member-emitentitycreated"></a>
- `emitEntityCreated(entity: Entity): void` — Emit an entity:created event.
<a id="member-emitentityupdated"></a>
- `emitEntityUpdated(entityName: string, changes: Partial<Entity>, previousValues?: Partial<Entity>): void` — Emit an entity:updated event.
<a id="member-emitentitydeleted"></a>
- `emitEntityDeleted(entityName: string, entity?: Entity): void` — Emit an entity:deleted event.
<a id="member-emitentityrenamed"></a>
- `emitEntityRenamed(oldName: string, newName: string, entity: Entity): void` — Emit an entity:renamed event.  Note: `EntityManager.renameEntity` also emits `entity:deleted` (old name) + `entity:created` (renamed entity) immediately after this event so create/delete-only derived views stay consistent.
<a id="member-emitrelationcreated"></a>
- `emitRelationCreated(relation: Relation): void` — Emit a relation:created event.
<a id="member-emitrelationdeleted"></a>
- `emitRelationDeleted(from: string, to: string, relationType: string): void` — Emit a relation:deleted event.
<a id="member-emitobservationadded"></a>
- `emitObservationAdded(entityName: string, observations: string[]): void` — Emit an observation:added event.
<a id="member-emitobservationdeleted"></a>
- `emitObservationDeleted(entityName: string, observations: string[]): void` — Emit an observation:deleted event.
<a id="member-emitgraphsaved"></a>
- `emitGraphSaved(entityCount: number, relationCount: number): void` — Emit a graph:saved event.
<a id="member-emitgraphloaded"></a>
- `emitGraphLoaded(entityCount: number, relationCount: number): void` — Emit a graph:loaded event.

## Examples

**In[1]:=**
```ts
const emitter = new GraphEventEmitter();

// Listen to specific event types
emitter.on('entity:created', (event) => {
  console.log(`Entity ${event.entity.name} created`);
});

// Listen to all events
emitter.onAny((event) => {
  console.log(`Event: ${event.type}`);
});

// Emit an event
emitter.emitEntityCreated(entity);

// Remove listener
const unsubscribe = emitter.on('entity:deleted', handler);
unsubscribe();
```
*Not executed during generation.*

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/GraphEventEmitter.ts#L82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/GraphEventEmitter.ts#L82)

<!-- END GENERATED -->
