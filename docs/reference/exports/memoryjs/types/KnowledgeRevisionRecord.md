[MemoryJS Reference](../../index.md) / [types](index.md) / KnowledgeRevisionRecord

# KnowledgeRevisionRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:184`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L184)

**Usage**

```ts
interface KnowledgeRevisionRecord
```

A proposed, validated batch of edits to the knowledge repository.

## Import

```ts
import type { KnowledgeRevisionRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface KnowledgeRevisionRecord
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable identifier (`revision-<shortId>`).
<a id="member-basesnapshotid"></a>
- `baseSnapshotId: string` — Snapshot the revision was derived from.
<a id="member-ops"></a>
- `ops: RevisionOp[]` — Ordered edits.
<a id="member-rationale"></a>
- `rationale: string` — Human-readable justification.
<a id="member-diagnosedfailureids"></a>
- `diagnosedFailureIds: string[]` — Failure records the revision addresses.
<a id="member-producedby"></a>
- `producedBy: "bootstrap" | "leaf" | "manual" | "merge"` — Origin of the revision.
<a id="member-createdat"></a>
- `createdAt: IsoDateTime` — Creation timestamp.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L184`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L184)

<!-- END GENERATED -->
