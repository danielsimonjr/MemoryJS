[MemoryJS Reference](../../index.md) / [types](index.md) / KnowledgeSnapshotRecord

# KnowledgeSnapshotRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:213`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L213)

**Usage**

```ts
interface KnowledgeSnapshotRecord
```

Full-payload snapshot of the knowledge repository `K`. `digest` is a SHA-256 over the canonical JSON of `instructionSets` and `skills`.

## Import

```ts
import type { KnowledgeSnapshotRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface KnowledgeSnapshotRecord
```

## Public Members

<a id="member-id"></a>
- `id: string` — Snapshot identifier (`K-<n>`).
<a id="member-label"></a>
- `label?: string` — Optional human-readable label (metadata only).
<a id="member-createdat"></a>
- `createdAt: IsoDateTime` — Creation timestamp.
<a id="member-instructionsets"></a>
- `instructionSets: InstructionSetRecord[]` — Complete instruction-set payload.
<a id="member-skills"></a>
- `skills: SkillRecord[]` — Complete skill payload.
<a id="member-memoryrefs"></a>
- `memoryRefs: { heuristicIds: string[]; failureIds: string[]; reflectionIds: string[]; }` — References to non-skill memory.
<a id="member-digest"></a>
- `digest: string` — SHA-256 digest of the canonical payload.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L213`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L213)

<!-- END GENERATED -->
