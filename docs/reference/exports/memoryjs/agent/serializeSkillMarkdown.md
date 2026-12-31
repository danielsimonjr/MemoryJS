[MemoryJS Reference](../../index.md) / [agent](index.md) / serializeSkillMarkdown

# serializeSkillMarkdown

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L120)

**Usage**

```ts
serializeSkillMarkdown(skill)
```

Serialize a skill to SKILL.md text using the subset grammar. Empty optional lists and absent lineage are omitted. `extra` is not written.

## Import

```ts
import { serializeSkillMarkdown } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** skill - Skill fields to write (identifiers and stats are ignored).
- **Returns:** Complete file text ending in a newline.

### TypeScript signatures

```ts
function serializeSkillMarkdown(skill: Pick<SkillRecord, 'name' | 'description' | 'kind' | 'scope' | 'uncertainty' | 'sources' | 'resources' | 'lineage' | 'body'>): string
```

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L120)

<!-- END GENERATED -->
