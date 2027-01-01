[MemoryJS Reference](../../index.md) / [agent](index.md) / EventManager

# EventManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/events/EventManager.ts:137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/events/EventManager.ts#L137)

**Usage**

```ts
new EventManager(entityManager, relationManager, config?)
```

Records and queries reified events. Constructor-injected `EntityManager` / `RelationManager` (ProcedureManager house style).

## Import

```ts
import { EventManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class EventManager
new EventManager(entityManager: EntityManager, relationManager: RelationManager, config?: EventManagerConfig): EventManager
```

## Public Members

<a id="member-recordevent"></a>
- `recordEvent(input: RecordEventInput): Promise<EventRecord>` — Reify one action as an event hub entity + role-typed relations. Missing endpoints are auto-created as `'concept'` stubs (default) or rejected up front — see `EventManagerConfig.autoCreateEndpoints`.
<a id="member-getevent"></a>
- `getEvent(name: string): Promise<EventRecord | null>` — Load one event by name, joining the hub entity with its role-typed relation endpoints. Returns null for unknown names or non-event entities.
<a id="member-queryevents"></a>
- `queryEvents(filter?: EventQueryFilter): Promise<EventRecord[]>` — Query events by any combination of actor, target, action, flowKey, and time range. Results are chronologically ordered (by `occurredAt` ?? `createdAt`, unknown times last) and truncated to `limit` when given. Candidate selection uses the RelationIndex when an `actor` or `target` filter is present (O(degree)), otherwise the TypeIndex for `'event'` (O(k)) — never a full-graph scan.
<a id="member-getflow"></a>
- `getFlow(flowKey: string): Promise<EventRecord[]>` — All events sharing the `flow:<flowKey>` tag, chronologically ordered. Flow keys are case-insensitive (tag normalization lowercases them).
<a id="member-whodidwhat"></a>
- `whoDidWhat(filter?: WhoDidWhatFilter): Promise<WhoDidWhatEntry[]>` — Convenience join answering "who did what (to `target` / in `context` / within `timeRange`)?". Events without a resolvable actor (actor entity or relation deleted) are omitted. Chronologically ordered.

## Examples

**In[1]:=**
```ts
const events = new EventManager(ctx.entityManager, ctx.relationManager);
await events.recordEvent({
  action: 'deployed',
  actor: 'alice',
  target: 'api-service',
  context: 'production',
  occurredAt: '2026-07-24T12:00:00Z',
  flowKey: 'release-42',
});
const flow = await events.getFlow('release-42');
const who = await events.whoDidWhat({ target: 'api-service' });
```
*Not executed during generation.*

## See Also

[`ACTOR_OF_RELATION`](ACTOR_OF_RELATION.md) · [`EVENT_ENTITY_TYPE`](EVENT_ENTITY_TYPE.md) · [`EVENT_STUB_ENTITY_TYPE`](EVENT_STUB_ENTITY_TYPE.md) · [`EVENT_TAG`](EVENT_TAG.md) · [`eventEntityName`](eventEntityName.md) · [`EventManagerConfig`](EventManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/events/EventManager.ts#L137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/events/EventManager.ts#L137)

<!-- END GENERATED -->
