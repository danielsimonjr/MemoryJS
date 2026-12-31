[MemoryJS Reference](../../index.md) / [agent](index.md) / fitSkillSectionToBudget

# fitSkillSectionToBudget

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:402`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L402)

**Usage**

```ts
fitSkillSectionToBudget(skill, remaining, multiplier)
```

Largest word prefix of the body whose section fits `remaining`.

## Import

```ts
import { fitSkillSectionToBudget } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** skill - Skill to render.
- **Param:** remaining - Token budget left.
- **Param:** multiplier - Tokens per word.
- **Returns:** The cut section, or `undefined` when even an empty body does not fit.

### TypeScript signatures

```ts
function fitSkillSectionToBudget(skill: SkillRecord, remaining: number, multiplier: number): string | undefined
```

## See Also

[`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md) · [`serializeSkillMarkdown`](serializeSkillMarkdown.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L402`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L402)

<!-- END GENERATED -->
