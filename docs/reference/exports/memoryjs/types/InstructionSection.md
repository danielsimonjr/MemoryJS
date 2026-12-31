[MemoryJS Reference](../../index.md) / [types](index.md) / InstructionSection

# InstructionSection

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L97)

**Usage**

```ts
interface InstructionSection
```

One heading-addressed section of an instruction set.

## Import

```ts
import type { InstructionSection } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface InstructionSection
```

## Public Members

<a id="member-heading"></a>
- `heading: string` — Section heading (unique within the set).
<a id="member-text"></a>
- `text: string` — Section body text.
<a id="member-sources"></a>
- `sources: SkillSource[]` — Sources supporting the section.
<a id="member-uncertainty"></a>
- `uncertainty: number` — Self-assessed uncertainty in [0, 1].

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md) · [`KnowledgeRevisionEntity`](KnowledgeRevisionEntity.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L97)

<!-- END GENERATED -->
