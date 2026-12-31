[MemoryJS Reference](../../index.md) / [types](index.md) / SkillResource

# SkillResource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:31`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L31)

**Usage**

```ts
interface SkillResource
```

A bundled file that accompanies a skill (script, reference doc or template).

## Import

```ts
import type { SkillResource } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillResource
```

## Public Members

<a id="member-name"></a>
- `name: string` — File name as it appears in the skill directory.
<a id="member-ref"></a>
- `ref: string` — Location of the resource content.
<a id="member-kind"></a>
- `kind: "script" | "reference" | "template"` — Role of the resource.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L31`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/skills.ts#L31)

<!-- END GENERATED -->
