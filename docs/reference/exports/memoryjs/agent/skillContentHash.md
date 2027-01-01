[MemoryJS Reference](../../index.md) / [agent](index.md) / skillContentHash

# skillContentHash

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:176`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L176)

**Usage**

```ts
skillContentHash(text)
```

Stable SHA-256 of a skill's serialized file text. Used as the publish and import baseline.

## Import

```ts
import { skillContentHash } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Serialized SKILL.md text.
- **Returns:** Lowercase hex digest.

### TypeScript signatures

```ts
function skillContentHash(text: string): string
```

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L176`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L176)

<!-- END GENERATED -->
