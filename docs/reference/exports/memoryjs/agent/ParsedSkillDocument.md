[MemoryJS Reference](../../index.md) / [agent](index.md) / ParsedSkillDocument

# ParsedSkillDocument

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillFormat.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L47)

**Usage**

```ts
interface ParsedSkillDocument
```

Fields a SKILL.md file carries. Identifiers, stats and timestamps stay on the entity.

## Import

```ts
import type { ParsedSkillDocument } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ParsedSkillDocument
```

## Public Members

<a id="member-name"></a>
- `name: string` — Agent Skills `name`.
<a id="member-description"></a>
- `description: string` — When to apply the skill.
<a id="member-kind"></a>
- `kind: SkillKind` — Kind of knowledge.
<a id="member-scope"></a>
- `scope: { domains: string[]; tasks?: string[]; tools?: string[]; }` — Applicable scope.
<a id="member-uncertainty"></a>
- `uncertainty: number` — Self-assessed uncertainty in [0, 1].
<a id="member-sources"></a>
- `sources: SkillSource[]` — Provenance links.
<a id="member-resources"></a>
- `resources: SkillResource[]` — Bundled resources.
<a id="member-lineage"></a>
- `lineage: { revisionId?: string; parentSkillId?: SkillId; learnedFromTaskIds?: string[]; producedBy?: 'leaf' | 'merge' | 'bootstrap' | 'manual'; }` — Lineage links (only the fields a file may carry).
<a id="member-body"></a>
- `body: string` — Markdown body after the closing `---`.
<a id="member-extra"></a>
- `extra?: Record<string, unknown>` — Unknown front-matter keys, kept only on the full-YAML path.

## See Also

[`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) · [`loadOptionalYaml`](loadOptionalYaml.md) · [`parseSkillMarkdown`](parseSkillMarkdown.md) · [`ParseSkillOptions`](ParseSkillOptions.md) · [`renderSkillSection`](renderSkillSection.md) · [`serializeSkillMarkdown`](serializeSkillMarkdown.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillFormat.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillFormat.ts#L47)

<!-- END GENERATED -->
