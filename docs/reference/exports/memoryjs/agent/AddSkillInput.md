[MemoryJS Reference](../../index.md) / [agent](index.md) / AddSkillInput

# AddSkillInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillManager.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L51)

**Usage**

```ts
interface AddSkillInput
```

Input for SkillManager.add.

## Import

```ts
import type { AddSkillInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AddSkillInput
```

## Public Members

<a id="member-name"></a>
- `name: string` — Human-readable name (1 to 80 characters).
<a id="member-description"></a>
- `description: string` — When to apply the skill.
<a id="member-kind"></a>
- `kind: SkillKind` — Kind of knowledge.
<a id="member-scope"></a>
- `scope: { domains: string[]; tasks?: string[]; tools?: string[]; }` — Applicable scope; `domains` must be non-empty.
<a id="member-uncertainty"></a>
- `uncertainty: number` — Self-assessed uncertainty in [0, 1].
<a id="member-body"></a>
- `body: string` — Markdown instructions.
<a id="member-resources"></a>
- `resources?: SkillResource[]` — Bundled resources.
<a id="member-sources"></a>
- `sources?: SkillSource[]` — Provenance links.
<a id="member-lineage"></a>
- `lineage?: { revisionId?: string; parentSkillId?: SkillId; learnedFromTaskIds?: string[]; producedBy?: 'leaf' | 'merge' | 'bootstrap' | 'manual'; }` — Lineage links.
<a id="member-extra"></a>
- `extra?: Record<string, unknown>` — Unknown harness front-matter keys preserved verbatim.
<a id="member-agentid"></a>
- `agentId?: string` — Owning agent.
<a id="member-importance"></a>
- `importance?: number` — Entity importance (default 5).

## See Also

[`SkillContextOptions`](SkillContextOptions.md) · [`SkillListOptions`](SkillListOptions.md) · [`SkillManager`](SkillManager.md) · [`SkillMatch`](SkillMatch.md) · [`SkillMatchOptions`](SkillMatchOptions.md) · [`SkillOutcome`](SkillOutcome.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillManager.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillManager.ts#L51)

<!-- END GENERATED -->
