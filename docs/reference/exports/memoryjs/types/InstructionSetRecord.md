[MemoryJS Reference](../../index.md) / [types](index.md) / InstructionSetRecord

# InstructionSetRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L109)

**Usage**

```ts
interface InstructionSetRecord
```

Editable, versioned, source-linked instructions for a role.

## Import

```ts
import type { InstructionSetRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InstructionSetRecord
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable identifier (`instructions-<role>-<shortId>`).
<a id="member-role"></a>
- `role: InstructionSetRole` — Role the instructions apply to.
<a id="member-sections"></a>
- `sections: InstructionSection[]` — Ordered sections.
<a id="member-createdat"></a>
- `createdAt: IsoDateTime` — Creation timestamp.
<a id="member-lastupdatedat"></a>
- `lastUpdatedAt: IsoDateTime` — Last modification timestamp.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRole`](InstructionSetRole.md) · [`KnowledgeRevisionEntity`](KnowledgeRevisionEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L109)

<!-- END GENERATED -->
