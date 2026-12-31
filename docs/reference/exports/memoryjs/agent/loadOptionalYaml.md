[MemoryJS Reference](../../index.md) / [agent](index.md) / loadOptionalYaml

# loadOptionalYaml

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillFormat.ts#L100)

**Usage**

```ts
loadOptionalYaml()
```

Load the optional `yaml` package. Resolves to `undefined` when it is not installed. The specifier is a variable so bundlers do not try to resolve it at build time.

## Import

```ts
import { loadOptionalYaml } from '@danielsimonjr/memoryjs';
```

## Details

- **Returns:** The `yaml` module, or `undefined` when absent.

## TypeScript Signatures

```ts
function loadOptionalYaml(): Promise<YamlModuleLike | undefined>
```

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md) · [`serializeSkillMarkdown`](serializeSkillMarkdown.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L100`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillFormat.ts#L100)

<!-- END GENERATED -->
