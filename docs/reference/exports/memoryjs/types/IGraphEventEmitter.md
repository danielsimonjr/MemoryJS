[MemoryJS Reference](../../index.md) / [types](index.md) / IGraphEventEmitter

# IGraphEventEmitter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2325`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2325)

**Usage**

```ts
interface IGraphEventEmitter
```

Structural contract of the graph event emitter (S10 — types-layer leaf).

## Import

```ts
import type { IGraphEventEmitter } from '@danielsimonjr/memoryjs';
```

## Details

- Mirrors the public API of `core/GraphEventEmitter.ts` (which declares `implements IGraphEventEmitter`), so the storage interface can type its `events` member without the types layer importing implementation code. All parameter/return types already live in this module.

### TypeScript signatures

```ts
interface IGraphEventEmitter
```

## Public Members

<a id="member-on"></a>
- `on<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): () => void` — Subscribe to a specific event type. Returns an unsubscribe function.
<a id="member-off"></a>
- `off<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): void` — Unsubscribe from a specific event type.
<a id="member-onany"></a>
- `onAny(listener: GraphEventListener<GraphEvent>): () => void` — Subscribe to all event types. Returns an unsubscribe function.
<a id="member-offany"></a>
- `offAny(listener: GraphEventListener<GraphEvent>): void` — Unsubscribe a wildcard listener.
<a id="member-once"></a>
- `once<K extends GraphEventType>(eventType: K, listener: GraphEventListener<GraphEventMap[K]>): () => void` — Subscribe to the first occurrence of an event type.
<a id="member-removealllisteners"></a>
- `removeAllListeners(): void` — Remove all listeners for all event types.
<a id="member-listenercount"></a>
- `listenerCount(eventType?: GraphEventType): number` — Count listeners (for one event type, or all when omitted).
<a id="member-emit"></a>
- `emit(event: GraphEvent): void` — Emit an event to all registered listeners.
<a id="member-emitentitycreated"></a>
- `emitEntityCreated(entity: Entity): void` — *Unverified: no doc comment*
<a id="member-emitentityupdated"></a>
- `emitEntityUpdated(entityName: string, changes: Partial<Entity>, previousValues?: Partial<Entity>): void` — *Unverified: no doc comment*
<a id="member-emitentitydeleted"></a>
- `emitEntityDeleted(entityName: string, entity?: Entity): void` — *Unverified: no doc comment*
<a id="member-emitentityrenamed"></a>
- `emitEntityRenamed(oldName: string, newName: string, entity: Entity): void` — *Unverified: no doc comment*
<a id="member-emitrelationcreated"></a>
- `emitRelationCreated(relation: Relation): void` — *Unverified: no doc comment*
<a id="member-emitrelationdeleted"></a>
- `emitRelationDeleted(from: string, to: string, relationType: string): void` — *Unverified: no doc comment*
<a id="member-emitobservationadded"></a>
- `emitObservationAdded(entityName: string, observations: string[]): void` — *Unverified: no doc comment*
<a id="member-emitobservationdeleted"></a>
- `emitObservationDeleted(entityName: string, observations: string[]): void` — *Unverified: no doc comment*
<a id="member-emitgraphsaved"></a>
- `emitGraphSaved(entityCount: number, relationCount: number): void` — *Unverified: no doc comment*
<a id="member-emitgraphloaded"></a>
- `emitGraphLoaded(entityCount: number, relationCount: number): void` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2325`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2325)

<!-- END GENERATED -->
