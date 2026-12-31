[MemoryJS Reference](../../index.md) / [types](index.md) / SessionEntity

# SessionEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:652`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L652)

**Usage**

```ts
interface SessionEntity
```

Entity representing a conversation or task session.

## Import

```ts
import type { SessionEntity } from '@danielsimonjr/memoryjs';
```

## Details

- Sessions group working memories and provide context for: - Memory scoping (all memories in a session) - Consolidation triggers (end of session) - Context continuity (linked sessions) - Goal tracking (task metadata)

## TypeScript Signatures

```ts
interface SessionEntity
```

## Public Members

<a id="member-entitytype"></a>
- `entityType: "session"` — Fixed entity type for sessions
<a id="member-memorytype"></a>
- `memoryType: "episodic"` — Sessions are episodic memory
<a id="member-startedat"></a>
- `startedAt: string` — ISO 8601 timestamp when session started
<a id="member-endedat"></a>
- `endedAt?: string` — ISO 8601 timestamp when session ended
<a id="member-status"></a>
- `status: SessionStatus` — Current session status
<a id="member-goaldescription"></a>
- `goalDescription?: string` — Description of the session's goal or purpose
<a id="member-tasktype"></a>
- `taskType?: string` — Type of task being performed
<a id="member-userintent"></a>
- `userIntent?: string` — Detected user intent for the session
<a id="member-memorycount"></a>
- `memoryCount: number` — Count of memories created during this session
<a id="member-consolidatedcount"></a>
- `consolidatedCount: number` — Count of memories promoted to long-term storage
<a id="member-previoussessionid"></a>
- `previousSessionId?: string` — ID of previous session if this is a continuation
<a id="member-relatedsessionids"></a>
- `relatedSessionIds?: string[]` — IDs of related sessions
<a id="member-outcome"></a>
- `outcome?: SessionOutcome` — Outcome of the session (set when session ends)
<a id="member-failurecauses"></a>
- `failureCauses?: string[]` — Reasons for failure if outcome is 'failure'
<a id="member-sessionid"></a>
- `sessionId?: string` — Session ID grouping related memories
<a id="member-conversationid"></a>
- `conversationId?: string` — Specific conversation identifier
<a id="member-taskid"></a>
- `taskId?: string` — Associated task or goal identifier
<a id="member-expiresat"></a>
- `expiresAt?: string` — ISO 8601 timestamp for auto-cleanup (working memory)
<a id="member-isworkingmemory"></a>
- `isWorkingMemory?: boolean` — Flag indicating temporary working memory
<a id="member-promotedat"></a>
- `promotedAt?: string` — ISO 8601 timestamp when promoted to long-term
<a id="member-promotedfrom"></a>
- `promotedFrom?: string` — Source session or entity ID if promoted
<a id="member-markedforpromotion"></a>
- `markedForPromotion?: boolean` — Flag indicating memory is marked for promotion consideration
<a id="member-accesscount"></a>
- `accessCount: number` — Total number of times this memory was retrieved
<a id="member-lastaccessedat"></a>
- `lastAccessedAt?: string` — ISO 8601 timestamp of most recent access
<a id="member-accesspattern"></a>
- `accessPattern?: AccessPattern` — Classified access frequency pattern
<a id="member-confidence"></a>
- `confidence: number` — Belief strength / certainty (0.0-1.0)
<a id="member-confirmationcount"></a>
- `confirmationCount: number` — Number of times this memory was verified/reinforced
<a id="member-decayrate"></a>
- `decayRate?: number` — Custom decay rate multiplier (default 1.0)
<a id="member-agentid"></a>
- `agentId?: string` — Owning agent identifier
<a id="member-visibility"></a>
- `visibility: MemoryVisibility` — Visibility level for multi-agent access
<a id="member-source"></a>
- `source?: MemorySource` — Provenance tracking for memory origin
<a id="member-allowedroles"></a>
- `allowedRoles?: string[]` — Optional role gate. When set, requesting agents whose `AgentMetadata.role` is NOT in this list are denied access — even if the visibility level would otherwise grant it. AND-combined with the level check; this tightens, never widens.  Free-form strings; aligns with the five built-in `RoleProfiles` (`researcher`/`planner`/`executor`/`reviewer`/`coordinator`) but accepts any caller-defined role.
<a id="member-visiblefrom"></a>
- `visibleFrom?: string` — ISO 8601 — memory becomes visible at this instant. Absent ⇒ visible since creation. Evaluated FIRST in the resolver, before owner/level rules: a memory whose `visibleFrom` is in the future is unreachable even by its owner until then.
<a id="member-visibleuntil"></a>
- `visibleUntil?: string` — ISO 8601 — memory stops being visible at this instant. Absent ⇒ visible indefinitely. Useful for shared drafts that should expire on a known handoff date — the entity is still stored, just hidden after.
<a id="member-interactionaddr"></a>
- `interactionAddr?: string` — Address (`e<n>`) of the InteractionLog record this entity was derived from; consumed by the EvictionIndex hook in `ContextWindowManager` spillover.
<a id="member-name"></a>
- `name: string` — Unique name identifying the entity
<a id="member-id"></a>
- `id?: string` — Stable opaque identifier (UUID), assigned at creation by `EntityManager.createEntities` and preserved across renames (`renameEntity` never touches it). NOT yet used as a reference key — `name` remains the public primary key; `id` is forward-compat infrastructure for v2 stable-id references.
<a id="member-observations"></a>
- `observations: string[]` — Array of observation strings describing facts about the entity
<a id="member-createdat"></a>
- `createdAt?: string` — ISO 8601 timestamp when entity was created
<a id="member-lastmodified"></a>
- `lastModified?: string` — ISO 8601 timestamp when entity was last modified
<a id="member-tags"></a>
- `tags?: string[]` — Array of lowercase tags for categorization
<a id="member-importance"></a>
- `importance?: number` — Importance level from 0 (low) to 10 (high)
<a id="member-parentid"></a>
- `parentId?: string` — Optional parent entity name for hierarchical nesting
<a id="member-ttl"></a>
- `ttl?: number` — Time-to-live in milliseconds. When set, the entity expires at createdAt + ttl. Entities without ttl never expire based on TTL alone.
<a id="member-freshnessscore"></a>
- `freshnessScore?: number` — Computed freshness score (0.0-1.0). 1.0 = very fresh (just created), approaches 0 as entity ages. Set by FreshnessManager; not persisted to storage.
<a id="member-projectid"></a>
- `projectId?: string` — Project/container scope identifier. Undefined = global/unscoped.
<a id="member-version"></a>
- `version?: number` — Version number in the contradiction-resolution chain. Starts at 1.
<a id="member-parententityname"></a>
- `parentEntityName?: string` — Name of the immediate parent version (previous version).
<a id="member-rootentityname"></a>
- `rootEntityName?: string` — Name of the root entity in the version chain.
<a id="member-islatest"></a>
- `isLatest?: boolean` — Whether this is the latest version in its chain. Default: true.
<a id="member-supersededby"></a>
- `supersededBy?: string` — Name of the entity that superseded this one.
<a id="member-causedbyfailureid"></a>
- `causedByFailureId?: string` — `FailureRecord.id` when this version was created by `applyGuardedEdit`. Absent on entities written before this field existed.
<a id="member-contenthash"></a>
- `contentHash?: string` — SHA-256 of raw content (pre-role-prefix). Populated by MemoryEngine for conversation turns to enable O(1) Tier 1 exact-equality dedup. Other entity types leave this undefined.
<a id="member-lifecyclestatus"></a>
- `lifecycleStatus?: EntityStatus` — Lifecycle state. `'draft'` is in-flight / pre-publish, `'published'` is the live default, `'archived'` is removed from default search. Undefined is treated as `'published'` for back-compat with entities created before this field existed.  Named `lifecycleStatus` (not `status`) to avoid a name clash with the pre-existing `SessionEntity.status` (`SessionStatus` union), which is a different concept on a subtype.  Allowed transitions: `draft → published`, `published → archived`, `archived → published` (un-archive). See `EntityStateMachine`.
<a id="member-validfrom"></a>
- `validFrom?: string` — ISO 8601 — entity is valid from this instant. Absent ⇒ always-valid since creation. Orthogonal to `version`/`supersededBy` (those answer "which version is current?"; this answers "was the entity true at time T?").
<a id="member-validuntil"></a>
- `validUntil?: string` — ISO 8601 — entity is valid until this instant. Absent ⇒ still valid. Set by `EntityManager.invalidateEntity` to mark an entity as no longer valid without deleting it.
<a id="member-observationmeta"></a>
- `observationMeta?: { content: string; validFrom?: string; validUntil?: string; recordedAt?: string; sourceRef?: string; meta?: Record<string, string[]>; }[]` — Per-observation temporal validity, indexed parallel to `observations[]` by content match. Absent or partial ⇒ those observations are unbounded (always-valid) — preserves backwards-compat with entities that don't use the bitemporal axis.

## Examples

**In[1]:=**
```ts
const session: SessionEntity = {
  name: 'session_trip_planning_2024_01_15',
  entityType: 'session',
  observations: ['Planning trip to Japan'],
  memoryType: 'episodic',
  status: 'active',
  startedAt: '2024-01-15T10:00:00Z',
  goalDescription: 'Help user plan a 2-week trip to Japan',
  taskType: 'travel_planning',
  memoryCount: 15,
  consolidatedCount: 0,
  accessCount: 0,
  confidence: 1.0,
  confirmationCount: 0,
  visibility: 'private'
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L652`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L652)

<!-- END GENERATED -->
