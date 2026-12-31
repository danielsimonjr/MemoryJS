[MemoryJS Reference](../../index.md) / [agent](index.md) / decodeLegacyCheckpoint

# decodeLegacyCheckpoint

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/SessionCheckpoint.ts:672`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L672)

**Usage**

```ts
decodeLegacyCheckpoint(observation)
```

Pure decoder for a single legacy `[CHECKPOINT] {json}` observation line. Returns null when the line is not a well-formed legacy blob.

## Import

```ts
import { decodeLegacyCheckpoint } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** Legacy decoder — kept for reading pre-decomposition observations. `SessionCheckpointManager` auto-migrates such blobs on read; new code should go through `SessionCheckpointManager`.

### TypeScript signatures

```ts
function decodeLegacyCheckpoint(observation: string): SessionCheckpointData | null
```

## See Also

[`HAS_CHECKPOINT_RELATION`](HAS_CHECKPOINT_RELATION.md) · [`migrateLegacySessionCheckpoints`](migrateLegacySessionCheckpoints.md) · [`SESSION_CHECKPOINT_ENTITY_TYPE`](SESSION_CHECKPOINT_ENTITY_TYPE.md) · [`SessionCheckpointData`](SessionCheckpointData.md) · [`SessionCheckpointManager`](SessionCheckpointManager.md) · [`SNAPSHOTS_RELATION`](SNAPSHOTS_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionCheckpoint.ts#L672`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L672)

<!-- END GENERATED -->
