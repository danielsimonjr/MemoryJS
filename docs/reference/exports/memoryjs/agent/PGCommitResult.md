[MemoryJS Reference](../../index.md) / [agent](index.md) / PGCommitResult

# PGCommitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32)

**Usage**

```ts
type PGCommitResult
```

Result of a head change. `conflict` means the head version did not match the expected version.

## Import

```ts
import type { PGCommitResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L32)

<!-- END GENERATED -->
