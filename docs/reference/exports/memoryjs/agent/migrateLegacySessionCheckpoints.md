[MemoryJS Reference](../../index.md) / [agent](index.md) / migrateLegacySessionCheckpoints

# migrateLegacySessionCheckpoints

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/SessionCheckpoint.ts:484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L484)

**Usage**

```ts
migrateLegacySessionCheckpoints(entityManager, relationManager)
```

Scan every session entity and migrate any legacy `[CHECKPOINT] {json}` blob observations to the decomposed graph shape (checkpoint entities + `has_checkpoint` / `snapshots` relations), mirroring `migrateLegacyProcedures`.

## Import

```ts
import { migrateLegacySessionCheckpoints } from '@danielsimonjr/memoryjs';
```

## Details

- **Returns:** Number of checkpoints migrated.

### TypeScript signatures

```ts
function migrateLegacySessionCheckpoints(entityManager: EntityManager, relationManager: RelationManager): Promise<number>
```

## See Also

[`decodeLegacyCheckpoint`](decodeLegacyCheckpoint.md) · [`HAS_CHECKPOINT_RELATION`](HAS_CHECKPOINT_RELATION.md) · [`SESSION_CHECKPOINT_ENTITY_TYPE`](SESSION_CHECKPOINT_ENTITY_TYPE.md) · [`SessionCheckpointData`](SessionCheckpointData.md) · [`SessionCheckpointManager`](SessionCheckpointManager.md) · [`SNAPSHOTS_RELATION`](SNAPSHOTS_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionCheckpoint.ts#L484`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionCheckpoint.ts#L484)

<!-- END GENERATED -->
