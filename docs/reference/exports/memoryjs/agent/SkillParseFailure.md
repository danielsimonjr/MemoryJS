[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillParseFailure

# SkillParseFailure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:71`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillFormat.ts#L71)

**Usage**

```ts
interface SkillParseFailure
```

Failed parse: the first construct the parser cannot accept.

## Import

```ts
import type { SkillParseFailure } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillParseFailure
```

## Public Members

<a id="member-ok"></a>
- `ok: false` — *Unverified: no doc comment*
<a id="member-line"></a>
- `line: number` — 1-based line number in the source text.
<a id="member-reason"></a>
- `reason: string` — Plain-language reason naming the unsupported construct.

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`ParsedSkillDocument`](ParsedSkillDocument.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L71`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillFormat.ts#L71)

<!-- END GENERATED -->
