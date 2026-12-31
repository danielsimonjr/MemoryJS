[MemoryJS Reference](../../index.md) / [agent](index.md) / PGCommitInput

# PGCommitInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts:24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L24)

**Usage**

```ts
interface PGCommitInput
```

Input to commit a retained revision: the expected head version, the revision, its validation report, and the round record.

## Import

```ts
import type { PGCommitInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGCommitInput
```

## Public Members

<a id="member-expectedheadversion"></a>
- `expectedHeadVersion: number` — *Unverified: no doc comment*
<a id="member-revision"></a>
- `revision: PGSnapshot` — *Unverified: no doc comment*
<a id="member-validation"></a>
- `validation: PGEvaluationReport` — *Unverified: no doc comment*
<a id="member-round"></a>
- `round: PGRoundRecord` — *Unverified: no doc comment*

## See Also

[`createProceduralGraphBacking`](createProceduralGraphBacking.md) · [`IProceduralGraphBacking`](IProceduralGraphBacking.md) · [`PGCommitResult`](PGCommitResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L24`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L24)

<!-- END GENERATED -->
