[MemoryJS Reference](../../index.md) / [agent](index.md) / PGCommitResult

# PGCommitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts:32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32)

**Usage**

```ts
type PGCommitResult
```

Result of a head change. `conflict` means the head version did not match the expected version.

## Import

```ts
import type { PGCommitResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type PGCommitResult =
  | { status: 'committed'; head: PGHead }
  | { status: 'conflict'; currentHead: PGHead | undefined };
```

## See Also

[`createProceduralGraphBacking`](createProceduralGraphBacking.md) · [`IProceduralGraphBacking`](IProceduralGraphBacking.md) · [`PGCommitInput`](PGCommitInput.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32)

<!-- END GENERATED -->
