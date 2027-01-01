[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionCheckpointData

# SessionCheckpointData

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionCheckpoint.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L56)

**Usage**

```ts
interface SessionCheckpointData
```

Data captured in a session checkpoint.

## Import

```ts
import type { SessionCheckpointData } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SessionCheckpointData
```

## Public Members

<a id="member-id"></a>
- `id: string` — Unique checkpoint ID: checkpoint_{sessionId}_{timestamp}
<a id="member-sessionid"></a>
- `sessionId: string` — Session this checkpoint belongs to
<a id="member-name"></a>
- `name?: string` — Optional user-provided label
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp of checkpoint creation
<a id="member-state"></a>
- `state: { workingMemories: string[]; decaySnapshot: Record<string, number>; metadata: Record<string, unknown>; }` — Captured state

## See Also

[`decodeLegacyCheckpoint`](decodeLegacyCheckpoint.md) · [`HAS_CHECKPOINT_RELATION`](HAS_CHECKPOINT_RELATION.md) · [`migrateLegacySessionCheckpoints`](migrateLegacySessionCheckpoints.md) · [`SESSION_CHECKPOINT_ENTITY_TYPE`](SESSION_CHECKPOINT_ENTITY_TYPE.md) · [`SessionCheckpointManager`](SessionCheckpointManager.md) · [`SNAPSHOTS_RELATION`](SNAPSHOTS_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionCheckpoint.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L56)

<!-- END GENERATED -->
