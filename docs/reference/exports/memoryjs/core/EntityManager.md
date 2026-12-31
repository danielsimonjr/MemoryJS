[MemoryJS Reference](../../index.md) / [core](index.md) / EntityManager

# EntityManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/EntityManager.ts:253`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/EntityManager.ts#L253)

**Usage**

```ts
new EntityManager(storage, options)
```

Creates, reads and lists the entities of a knowledge graph, and updates their stored fields.

## Import

```ts
import { EntityManager } from '@danielsimonjr/memoryjs';
```

## Details

- `createEntities` stores the given entities and returns the stored entities.
- `listEntities({ entityType })` returns the entities whose `entityType` matches.
- `setImportance` throws `EntityNotFoundError` when no entity has the given name.

## TypeScript Signatures

```ts
class EntityManager
new EntityManager(storage: GraphStorage, options?: EntityManagerOptions): EntityManager
```

## Public Members

<a id="member-setaccesstracker"></a>
- `setAccessTracker(tracker: AccessTracker): void` — Set the AccessTracker for optional access tracking. When set, getEntity can track access to retrieved entities.
<a id="member-setrefindex"></a>
- `setRefIndex(index: RefIndex): void` — Set the RefIndex for stable alias dereferencing.
<a id="member-setgovernancehooks"></a>
- `setGovernanceHooks(hooks: GovernanceHooks | undefined): void` — Inject governance enforcement hooks (Sec1 chokepoint).  When set, every mutation on this manager consults the corresponding policy check first (`createEntities` → `canCreate` per entity, `updateEntity` / `batchUpdate` → `canUpdate(existing, updates)`, `deleteEntities` → `canDelete`, `renameEntity` → `canUpdate`) and throws {@link GovernanceError} naming the denied entity when a check returns false. After each successful mutation the `audit` hook is invoked fire-and-forget (failures swallowed + warned — see {@link GovernanceHooks}).  Default (never called / called with `undefined`): zero behavioral change and zero overhead — no hook object means no checks and no audit calls on any path.
<a id="member-resolveref"></a>
- `resolveRef(ref: string): Promise<Entity | null>` — Resolve a stable alias (ref) to the full entity it points to.
<a id="member-registerref"></a>
- `registerRef(ref: string, entityName: string, description?: string): Promise<RefEntry>` — Register a stable alias pointing to an entity.
<a id="member-deregisterref"></a>
- `deregisterRef(ref: string): Promise<void>` — Remove a stable alias.
<a id="member-listrefs"></a>
- `listRefs(entityName?: string): Promise<RefEntry[]>` — List all registered aliases, optionally filtered to one entity.
<a id="member-createentities"></a>
- `createEntities(entities: Entity[], options?: LongRunningOperationOptions): Promise<Entity[]>` — Create multiple entities in a single batch operation.  This method performs the following operations: - Filters out entities that already exist (duplicate names) - Automatically adds createdAt and lastModified timestamps - Normalizes all tags to lowercase for consistent searching - Validates importance values (must be between 0-10)  Phase 9B: Supports progress tracking and cancellation via LongRunningOperationOptions.
<a id="member-deleteentities"></a>
- `deleteEntities(entityNames: string[]): Promise<void>` — Delete multiple entities by name in a single batch operation.  This method performs cascading deletion: - Removes all specified entities from the graph - Automatically removes all relations where these entities are source or target - Silently ignores entity names that don't exist (no error thrown)
<a id="member-getentity"></a>
- `getEntity(name: string, options?: GetEntityOptions): Promise<Entity | null>` — Retrieve a single entity by its unique name.  This is a read-only operation that does not modify the graph. Entity names are case-sensitive.
<a id="member-listentities"></a>
- `listEntities(filter?: { entityType?: string; }): Promise<Entity[]>` — List all entities in the graph, optionally filtered by entity type.  This is the public bulk-enumeration API — use it instead of reaching into the storage layer (`entityManager['storage'].loadGraph()`).  Performance: when an `entityType` filter is given, the storage layer's TypeIndex fast path (`getEntitiesByType`) resolves matches in O(k) for k matching entities. Without a filter the full graph is loaded — O(n) in graph size — so avoid unfiltered calls in hot paths on large graphs.  The returned array is always a fresh copy (safe to sort/mutate), but the Entity objects inside are the storage layer's live references — treat them as read-only, same as `getEntity` results.
<a id="member-listprojects"></a>
- `listProjects(): Promise<string[]>` — List all distinct project IDs in the graph (excluding global entities).  Scans all entities and collects unique projectId values, excluding entities that lack a projectId (global/unscoped entities).
<a id="member-getversionchain"></a>
- `getVersionChain(entityName: string): Promise<Entity[]>` — Return all entities in a version chain sorted by version ascending. Accepts any entity in the chain; resolves to the root via rootEntityName.
<a id="member-getlatestversion"></a>
- `getLatestVersion(entityName: string): Promise<Entity | null>` — Return the latest version of an entity.
<a id="member-getlatestpublished"></a>
- `getLatestPublished(entityName: string): Promise<Entity | null>` — Newest entity in the version chain whose effective status is `published`. Undefined `lifecycleStatus` counts as published. Returns null when the name is unknown or every version is draft or archived. The head is returned when the head is published.
<a id="member-updateentity"></a>
- `updateEntity(name: string, updates: Partial<Entity>, options?: { expectedVersion?: number; }): Promise<Entity>` — Update an entity with optional optimistic-concurrency-control (η.5.5.c).  Pass `options.expectedVersion` to enforce OCC: the caller asserts the live entity has a specific `version`. If it differs (because another agent / consolidation pass / contradiction-resolution incremented it since the caller fetched), `VersionConflictError` is thrown with the expected and actual versions. Omit `expectedVersion` for legacy last-write-wins semantics (the default — backwards-compat).  On a successful OCC-guarded write, `version` is auto-incremented: `(entity.version ?? 1) + 1`. This makes OCC composable with the existing v1.8.0 supersession-driven version increments.  **Caveat**: a `ConsolidationScheduler` running in the background can increment `version` between caller fetch and update, producing spurious conflicts. Don't cache `expectedVersion` across scheduler cycles — fetch immediately before writing.
<a id="member-renameentity"></a>
- `renameEntity(oldName: string, newName: string): Promise<Entity>` — Rename an entity, atomically rewriting every core-graph reference to the old name.  Delegates to the storage-level `renameEntity` primitive (implemented by both `GraphStorage` and `SQLiteStorage`), which rewrites: - `Relation.from` / `Relation.to` - other entities' `parentId` - version-chain fields (`parentEntityName`, `rootEntityName`,   `supersededBy`)  The entity's `id`, `createdAt`, and all other fields are preserved; `lastModified` is bumped. Registered `RefIndex` aliases pointing at the old name are remapped to the new name (when a RefIndex is configured via `setRefIndex` — `ManagerContext` wires this automatically).  **Events**: on backends with an event emitter (JSONL `GraphStorage`), emits a typed `entity:renamed` event, followed by `entity:deleted` (old name) and `entity:created` (renamed entity) so create/delete-only derived views (TF-IDF event sync, rank priors, embedding caches) stay consistent without learning the new event type. Listeners therefore observe: `entity:renamed`, `entity:deleted`, `entity:created`. Both first-party backends expose an emitter (`storage.events`), so this sequence fires on JSONL and SQLite alike; the guard below only protects third-party storage implementations without one.  **Known limitations (intentionally out of scope)**: - Archived snapshots (`ArchiveManager` compressed archives) keep the   old name — they are point-in-time exports, not live references. - The audit log is immutable by design; historical records keep the   old name. - Agent-memory soft references stored inside `agentMetadata` blobs or   observation text (e.g. `promotedFrom`, `previousSessionId`,   free-text mentions) are not rewritten. - JSONL-backend vector-store sidecars are not rewritten; the emitted   delete+create events let embedding caches re-index the new name.
<a id="member-batchupdate"></a>
- `batchUpdate(updates: Array<{ name: string; updates: Partial<Entity>; expectedVersion?: number; }>): Promise<Entity[]>` — Update multiple entities in a single batch operation.  This method is more efficient than calling updateEntity multiple times as it loads and saves the graph only once. All updates are applied atomically. The lastModified timestamp is automatically updated for all entities.
<a id="member-addtags"></a>
- `addTags(entityName: string, tags: string[]): Promise<{ entityName: string; addedTags: string[]; }>` — Add tags to an entity.  Tags are normalized to lowercase and duplicates are filtered out.
<a id="member-removetags"></a>
- `removeTags(entityName: string, tags: string[]): Promise<{ entityName: string; removedTags: string[]; }>` — Remove tags from an entity.
<a id="member-setimportance"></a>
- `setImportance(entityName: string, importance: number): Promise<{ entityName: string; importance: number; }>` — Set importance level for an entity.
<a id="member-addtagstomultipleentities"></a>
- `addTagsToMultipleEntities(entityNames: string[], tags: string[]): Promise<{ entityName: string; addedTags: string[]; }[]>` — Add tags to multiple entities in a single operation.  OPTIMIZED: Uses Map for O(1) entity lookups instead of O(n) find() per entity.
<a id="member-replacetag"></a>
- `replaceTag(oldTag: string, newTag: string): Promise<{ affectedEntities: string[]; count: number; }>` — Replace a tag with a new tag across all entities (rename tag).
<a id="member-mergetags"></a>
- `mergeTags(tag1: string, tag2: string, targetTag: string): Promise<{ affectedEntities: string[]; count: number; }>` — Merge two tags into one target tag across all entities.  Combines tag1 and tag2 into targetTag. Any entity with either tag1 or tag2 will have both removed and targetTag added (if not already present).
<a id="member-invalidateentity"></a>
- `invalidateEntity(name: string, ended?: string): Promise<void>` — Mark an entity as no longer valid by setting `validUntil`. Idempotent: a second call updates the existing `validUntil`. Does not delete the entity — `entityAsOf` still returns it for past asOf timestamps.
<a id="member-entityasof"></a>
- `entityAsOf(name: string, asOf: string): Promise<Entity | null>` — Return the entity at a given point in time, or null if it didn't exist (or was already invalidated) then. An entity is valid at `asOf` when: - `validFrom` is undefined OR `validFrom` <= asOf - `validUntil` is undefined OR `validUntil` >= asOf
<a id="member-entitytimeline"></a>
- `entityTimeline(name: string): Promise<Entity[]>` — Return all temporal versions of an entity in chronological order (by `validFrom`, with unbounded entities last). When `name` matches a member of a v1.8.0 supersession chain, returns the full chain sorted by `validFrom`. Otherwise returns just the named entity (or []).

## Examples

### Create entities and list one type

**In[1]:=**
```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext({ storagePath: 'memory.jsonl', storageType: 'jsonl' });
const created = await ctx.entityManager.createEntities([
  { name: 'TypeScript', entityType: 'language', observations: ['A typed superset of JavaScript'], importance: 8 },
  { name: 'Node.js', entityType: 'runtime', observations: ['JavaScript runtime built on V8'] },
]);
created.map((e) => e.name);
await ctx.closeAsync();
```
**Out[1]=**
```text
["TypeScript","Node.js"]
```

### Filter by entity type

**In[2]:=**
```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext({ storagePath: 'memory.jsonl', storageType: 'jsonl' });
await ctx.entityManager.createEntities([
  { name: 'TypeScript', entityType: 'language', observations: ['A typed superset of JavaScript'], importance: 8 },
  { name: 'Node.js', entityType: 'runtime', observations: ['JavaScript runtime built on V8'] },
]);
const languages = await ctx.entityManager.listEntities({ entityType: 'language' });
languages.map((e) => e.name);
await ctx.closeAsync();
```
**Out[2]=**
```text
["TypeScript"]
```

### Missing entity

**In[3]:=**
```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext({ storagePath: 'memory.jsonl', storageType: 'jsonl' });
await ctx.entityManager.createEntities([
  { name: 'TypeScript', entityType: 'language', observations: ['A typed superset of JavaScript'], importance: 8 },
  { name: 'Node.js', entityType: 'runtime', observations: ['JavaScript runtime built on V8'] },
]);
await ctx.entityManager.setImportance('Missing', 5);
await ctx.closeAsync();
```
**Out[3]=**
```text
EntityNotFoundError: Entity "Missing" not found
```

## See Also

[`ManagerContext`](ManagerContext.md) · [`EntityManager.createEntities`](EntityManager.md#member-createentities) · [`EntityManager.listEntities`](EntityManager.md#member-listentities) · [`EntityNotFoundError`](../utils/EntityNotFoundError.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/EntityManager.ts#L253`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/EntityManager.ts#L253)

<!-- END GENERATED -->
