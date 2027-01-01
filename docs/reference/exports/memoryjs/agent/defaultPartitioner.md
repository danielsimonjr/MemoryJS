[MemoryJS Reference](../../index.md) / [agent](index.md) / defaultPartitioner

# defaultPartitioner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/bootstrap/bootstrapShared.ts:124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/bootstrapShared.ts#L124)

**Usage**

```ts
defaultPartitioner(shardSize)
```

Default partitioner: one shard per `metadata.group` value when any source carries a group (ungrouped sources share one shard), otherwise fixed-size chunks of `shardSize`.

## Import

```ts
import { defaultPartitioner } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** shardSize - Chunk size for the fallback.
- **Returns:** Partitioner over any sources.

### TypeScript signatures

```ts
function defaultPartitioner<T extends PartitionableSource>(shardSize: number): (sources: T[]) => T[][]
```

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/bootstrapShared.ts#L124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/bootstrapShared.ts#L124)

<!-- END GENERATED -->
