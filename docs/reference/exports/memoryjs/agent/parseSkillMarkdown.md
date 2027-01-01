[MemoryJS Reference](../../index.md) / [agent](index.md) / parseSkillMarkdown

# parseSkillMarkdown

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:151`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L151)

**Usage**

```ts
parseSkillMarkdown(text, options?)
```

Parse SKILL.md text. Returns `{ ok: false, line, reason }` for the first construct the active grammar cannot accept; never throws on bad input.

## Import

```ts
import { parseSkillMarkdown } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Complete file text.
- **Param:** options - Pass `yaml` to use the full-YAML path for front matter.
- **Returns:** The parsed document or the first failure.

### TypeScript signatures

```ts
function parseSkillMarkdown(text: string, options?: ParseSkillOptions): SkillParseResult
```

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md) · [`serializeSkillMarkdown`](serializeSkillMarkdown.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L151`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L151)

<!-- END GENERATED -->
