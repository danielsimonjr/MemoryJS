[MemoryJS Reference](../../index.md) / [agent](index.md) / renderSkillSection

# renderSkillSection

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:380`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L380)

**Usage**

```ts
renderSkillSection(skill, body)
```

Render one skill as a `###` heading and a fenced Markdown block.

## Import

```ts
import { renderSkillSection } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** skill - Skill whose name, uncertainty and sources form the heading.
- **Param:** body - Body text to place in the fence.
- **Returns:** Section text ending in a newline.

### TypeScript signatures

```ts
function renderSkillSection(skill: SkillRecord, body: string): string
```

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`serializeSkillMarkdown`](serializeSkillMarkdown.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L380`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L380)

<!-- END GENERATED -->
