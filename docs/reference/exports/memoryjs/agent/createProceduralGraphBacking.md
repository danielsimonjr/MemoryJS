[MemoryJS Reference](../../index.md) / [agent](index.md) / createProceduralGraphBacking

# createProceduralGraphBacking

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L78)

**Usage**

```ts
createProceduralGraphBacking(config)
```

Construct the requested PG backing. The `type` field is authoritative — this function does not read `MEMORY_STORAGE_TYPE`.

## Import

```ts
import { createProceduralGraphBacking } from '@danielsimonjr/memoryjs';
```

## Details

- File paths get the same traversal check `ManagerContext` applies to its own storage path (`..` segments rejected; absolute paths allowed), so a caller-supplied PG path cannot escape via traversal any more than the primary storage path can.

## TypeScript Signatures

```ts
function createProceduralGraphBacking(config: { type: "jsonl" | "sqlite" | "memory"; path?: string; }): Promise<IProceduralGraphBacking>
```

## See Also

[`IProceduralGraphBacking`](IProceduralGraphBacking.md) · [`PGCommitInput`](PGCommitInput.md) · [`PGCommitResult`](PGCommitResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L78)

<!-- END GENERATED -->
