[MemoryJS Reference](../../index.md) / [agent](index.md) / RoleAssignmentStore

# RoleAssignmentStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/rbac/RoleAssignmentStore.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/RoleAssignmentStore.ts#L78)

**Usage**

```ts
new RoleAssignmentStore(options)
```

Registry of agent role assignments.

## Import

```ts
import { RoleAssignmentStore } from '@danielsimonjr/memoryjs';
```

## Details

- When `persistencePath` is set, each assign and revoke appends one JSONL line. `hydrate` replays that file to rebuild the registry.

## TypeScript Signatures

```ts
class RoleAssignmentStore
new RoleAssignmentStore(options?: RoleAssignmentStoreOptions): RoleAssignmentStore
```

## Public Members

<a id="member-corruptlinecount"></a>
- `corruptLineCount: number` — Number of corrupt lines detected during the most recent {@link hydrate} call (`0` before any hydrate, or when the file is clean).
<a id="member-integrityvalid"></a>
- `integrityValid: boolean` — Whether persisted assignments were fully and successfully replayed.
<a id="member-hydrate"></a>
- `hydrate(): Promise<void>` — Replay the JSONL persistence file (if configured) into the in-memory map. Idempotent — safe to call multiple times. No-op when no path is set or the file does not exist.  Corrupt or malformed lines abort hydration, clear all replayed grants, and leave {@link integrityValid} false so authorization fails closed.
<a id="member-assign"></a>
- `assign(assignment: RoleAssignment): Promise<void>` — Add an assignment. Multiple grants per agent are allowed (e.g. one agent may be a `reader` for entities and a `writer` for relations). Persists if configured.
<a id="member-revoke"></a>
- `revoke(agentId: string, role: Role, resourceType?: ResourceType): Promise<void>` — Remove a specific assignment. Matching is by `agentId + role + resourceType` (the resourceType match is exact, including undefined).
<a id="member-list"></a>
- `list(agentId: string): RoleAssignment[]` — All assignments for the given agent (active and inactive).
<a id="member-listactive"></a>
- `listActive(agentId: string, now?: string): RoleAssignment[]` — Active assignments for the given agent at the supplied time. Default is current time. An assignment is active when `validFrom <= now <= validUntil` (with absent bounds treated as unbounded).

## See Also

[`RoleAssignmentStoreOptions`](RoleAssignmentStoreOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RoleAssignmentStore.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/RoleAssignmentStore.ts#L78)

<!-- END GENERATED -->
