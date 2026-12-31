[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionCheckpointManager

# SessionCheckpointManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SessionCheckpoint.ts:130`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionCheckpoint.ts#L130)

**Usage**

```ts
new SessionCheckpointManager(storage, workingMemoryManager, decayEngine, entityManager, relationManager)
```

Manages session checkpoints for crash recovery and sleep/wake.

## Import

```ts
import { SessionCheckpointManager } from '@danielsimonjr/memoryjs';
```

## Details

- Persists each checkpoint as a dedicated `session-checkpoint` entity linked to its session via a `has_checkpoint` relation (see the module doc for the full decomposed schema). Legacy JSON-blob checkpoints stored as `[CHECKPOINT]` observations on session entities are auto-migrated on read.

## TypeScript Signatures

```ts
class SessionCheckpointManager
new SessionCheckpointManager(storage: IGraphStorage, workingMemoryManager: WorkingMemoryManager, decayEngine: DecayEngine, entityManager: EntityManager, relationManager: RelationManager): SessionCheckpointManager
```

## Public Members

<a id="member-checkpoint"></a>
- `checkpoint(sessionId: string, name?: string): Promise<SessionCheckpointData>` — Create a checkpoint for a session.  Captures the current working memory entity names and their importance values, persisting them as a dedicated `session-checkpoint` entity plus linking relations.
<a id="member-restore"></a>
- `restore(checkpointId: string): Promise<void>` — Restore from a checkpoint.  For each working memory in the checkpoint that still exists, reinforces it via the decay engine to restore importance. For working memories that expired, attempts to recreate them if their content can be recovered.
<a id="member-listcheckpoints"></a>
- `listCheckpoints(sessionId: string): Promise<SessionCheckpointData[]>` — List all checkpoints for a session.  Collects `session-checkpoint` entities linked to the session via `has_checkpoint` relations and returns them sorted by creation time (newest first). Legacy `[CHECKPOINT]` blob observations found on the session entity are auto-migrated to the decomposed shape first.
<a id="member-detectabnormalendings"></a>
- `detectAbnormalEndings(thresholdMs?: number): Promise<SessionEntity[]>` — Detect sessions that ended abnormally.  Finds sessions with 'active' status that have not been updated within the threshold period, indicating a possible crash or ungraceful termination.
<a id="member-sleep"></a>
- `sleep(sessionId: string): Promise<string>` — Sleep a session: create checkpoint and suspend.  Creates a checkpoint of the current session state and then updates the session status to 'suspended'.
<a id="member-wake"></a>
- `wake(sessionId: string, checkpointId?: string): Promise<void>` — Wake a session: restore from checkpoint and reactivate.  Restores state from the most recent checkpoint (or a specified one) and sets the session status back to 'active'.

## Examples

**In[1]:=**
```ts
const mgr = new SessionCheckpointManager(
  storage, workingMemory, decayEngine, entityManager, relationManager
);

// Create a checkpoint
const cp = await mgr.checkpoint('session_123', 'before-experiment');

// Sleep a session (checkpoint + suspend)
const cpId = await mgr.sleep('session_123');

// Wake a session (restore + reactivate)
await mgr.wake('session_123');

// Detect crashed sessions
const stale = await mgr.detectAbnormalEndings();
```
*Not executed during generation.*

## See Also

[`decodeLegacyCheckpoint`](decodeLegacyCheckpoint.md) · [`HAS_CHECKPOINT_RELATION`](HAS_CHECKPOINT_RELATION.md) · [`migrateLegacySessionCheckpoints`](migrateLegacySessionCheckpoints.md) · [`SESSION_CHECKPOINT_ENTITY_TYPE`](SESSION_CHECKPOINT_ENTITY_TYPE.md) · [`SessionCheckpointData`](SessionCheckpointData.md) · [`SNAPSHOTS_RELATION`](SNAPSHOTS_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionCheckpoint.ts#L130`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionCheckpoint.ts#L130)

<!-- END GENERATED -->
