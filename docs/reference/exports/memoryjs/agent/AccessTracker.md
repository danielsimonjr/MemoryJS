[MemoryJS Reference](../../index.md) / [agent](index.md) / AccessTracker

# AccessTracker

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/AccessTracker.ts:86`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AccessTracker.ts#L86)

**Usage**

```ts
new AccessTracker(storage, config)
```

Tracks memory access patterns for decay and retrieval ranking.

## Import

```ts
import { AccessTracker } from '@danielsimonjr/memoryjs';
```

## Details

- The AccessTracker records every memory access and provides: - Access statistics (frequency, recency, patterns) - Recency scoring using exponential decay - Retrieval of frequently/recently accessed entities

## TypeScript Signatures

```ts
class AccessTracker
new AccessTracker(storage: IGraphStorage, config?: AccessTrackerConfig): AccessTracker
```

## Public Members

<a id="member-static-calculaterecencyscorefromtimestamp"></a>
- `static calculateRecencyScoreFromTimestamp(lastAccessedAt: string, halfLifeHours?: number): number` — Calculate recency score for a given timestamp. Static utility for use without AccessTracker instance.
<a id="member-recordaccess"></a>
- `recordAccess(entityName: string, context?: AccessContext): Promise<void>` — Record an access to an entity.  Updates access counts, timestamps, and maintains the history buffer. Optionally updates the entity's access fields in storage.
<a id="member-recordaccessbatch"></a>
- `recordAccessBatch(names: readonly string[], context: AccessContext): Promise<void>` — Records the same access context for many entity names.  With delta-capable storage the access fields of every existing entity are written in one `updateEntities` call. If that write fails, each entity is retried on the per-entity path. Without delta primitives the names are recorded in parallel with `recordAccess`.
<a id="member-getaccessstats"></a>
- `getAccessStats(entityName: string): AccessStats` — Get access statistics for an entity.
<a id="member-calculaterecencyscore"></a>
- `calculateRecencyScore(entityName: string, halfLifeHours?: number): number` — Calculate recency score based on time since last access.  Uses exponential decay: e^(-ln(2) * hours_since_access / half_life) - Score of 1.0 for just-accessed memories - Score of 0.5 after one half-life - Score approaches 0 for very old accesses
<a id="member-getfrequentlyaccessed"></a>
- `getFrequentlyAccessed(limit: number, timeWindowHours?: number): Promise<AgentEntity[]>` — Get most frequently accessed entities.
<a id="member-getrecentlyaccessed"></a>
- `getRecentlyAccessed(limit: number, withinHours?: number): Promise<AgentEntity[]>` — Get most recently accessed entities.
<a id="member-flush"></a>
- `flush(): void` — Persist all dirty access records to storage. Call periodically or on shutdown.
<a id="member-isdirty"></a>
- `isDirty(): boolean` — Check if there are unsaved changes.
<a id="member-gettrackedentities"></a>
- `getTrackedEntities(): string[]` — Get all tracked entity names.
<a id="member-clearaccessrecords"></a>
- `clearAccessRecords(entityName: string): void` — Clear access records for an entity.
<a id="member-clearallaccessrecords"></a>
- `clearAllAccessRecords(): void` — Clear all access records.

## Examples

**In[1]:=**
```ts
const tracker = new AccessTracker(storage);
await tracker.recordAccess('entity_name', { sessionId: 'session_1' });
const stats = tracker.getAccessStats('entity_name');
console.log(stats.accessPattern); // 'frequent', 'occasional', or 'rare'
```
*Not executed during generation.*

## See Also

[`AccessStats`](AccessStats.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccountantState`](AccountantState.md) · [`Action`](Action.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AccessTracker.ts#L86`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AccessTracker.ts#L86)

<!-- END GENERATED -->
