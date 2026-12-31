[MemoryJS Reference](../../index.md) / [agent](index.md) / WorldStateSnapshot

# WorldStateSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/world/WorldStateSnapshot.ts:43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldStateSnapshot.ts#L43)

**Usage**

```ts
new WorldStateSnapshot(entities, takenAt?)
```

Immutable set of entity states at one time, indexed by entity name.

## Import

```ts
import { WorldStateSnapshot } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class WorldStateSnapshot
new WorldStateSnapshot(entities: ReadonlyArray<WorldStateEntity>, takenAt?: string): WorldStateSnapshot
```

## Public Members

<a id="member-static-fromjson"></a>
- `static fromJSON(json: { takenAt: string; entities: WorldStateEntity[]; }): WorldStateSnapshot` — Reconstruct from `toJSON()` output.
<a id="member-takenat"></a>
- `readonly takenAt: string` — ISO 8601 timestamp this snapshot was taken.
<a id="member-entitiesbyname"></a>
- `readonly entitiesByName: ReadonlyMap<string, WorldStateEntity>` — Map keyed by entity name.
<a id="member-size"></a>
- `size: number` — Number of entities in the snapshot.
<a id="member-entities"></a>
- `entities(): ReadonlyArray<WorldStateEntity>` — All entities, in insertion order.
<a id="member-diffto"></a>
- `diffTo(next: WorldStateSnapshot): WorldStateChange` — Pure: compute the diff to a `next` snapshot. Returns added / removed / modified breakdown. An entity counts as "modified" when any of `importance`, `confidence`, `observationCount`, `tags`, or `lastModified` differs.
<a id="member-tojson"></a>
- `toJSON(): { takenAt: string; entities: WorldStateEntity[]; }` — JSON-serializable form.

## See Also

[`WorldStateChange`](WorldStateChange.md) · [`WorldStateEntity`](WorldStateEntity.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/world/WorldStateSnapshot.ts#L43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldStateSnapshot.ts#L43)

<!-- END GENERATED -->
