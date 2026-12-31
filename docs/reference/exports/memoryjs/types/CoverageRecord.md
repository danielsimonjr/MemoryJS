[MemoryJS Reference](../../index.md) / [types](index.md) / CoverageRecord

# CoverageRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:267`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L267)

**Usage**

```ts
interface CoverageRecord
```

Recorded coverage status of a region of the corpus.

## Import

```ts
import type { CoverageRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CoverageRecord
```

## Public Members

<a id="member-region"></a>
- `region: string` — Region name or slug.
<a id="member-status"></a>
- `status: "absent" | "partial" | "present"` — Whether the material is present, absent or only partly present.
<a id="member-evidence"></a>
- `evidence: SkillSource[]` — Sources supporting the status.
<a id="member-note"></a>
- `note: string` — Free-form note.
<a id="member-recordedat"></a>
- `recordedAt: IsoDateTime` — When the status was recorded.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md) · [`KnowledgeRevisionEntity`](KnowledgeRevisionEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L267`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L267)

<!-- END GENERATED -->
