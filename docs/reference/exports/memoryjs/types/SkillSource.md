[MemoryJS Reference](../../index.md) / [types](index.md) / SkillSource

# SkillSource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L21)

**Usage**

```ts
interface SkillSource
```

Provenance link retained by every skill, instruction section and navigation node.

## Import

```ts
import type { SkillSource } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillSource
```

## Public Members

<a id="member-ref"></a>
- `ref: string` — Stable reference to the origin (document ref, entity name, URL, trace address or `task:<id>`).
<a id="member-kind"></a>
- `kind: "document" | "entity" | "task" | "trace" | "url"` — Category of the origin.
<a id="member-excerpt"></a>
- `excerpt?: string` — Optional short quotation supporting the entry.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L21)

<!-- END GENERATED -->
