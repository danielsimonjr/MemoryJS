[MemoryJS Reference](../../index.md) / [types](index.md) / SkillRecord

# SkillRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/skills.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L44)

**Usage**

```ts
interface SkillRecord
```

Persisted skill: an Agent-Skills-style unit of retrievable knowledge. `body` is the Markdown instruction text (the SKILL.md body).

## Import

```ts
import type { SkillRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillRecord
```

## Public Members

<a id="member-id"></a>
- `id: SkillId` — Stable skill identifier.
<a id="member-name"></a>
- `name: string` — Agent Skills `name` (human-readable, at most 80 characters).
<a id="member-description"></a>
- `description: string` — When to apply the skill; the primary retrieval key.
<a id="member-kind"></a>
- `kind: SkillKind` — Kind of knowledge captured.
<a id="member-scope"></a>
- `scope: { domains: string[]; tasks?: string[]; tools?: string[]; }` — Applicable scope used for matching.
<a id="member-uncertainty"></a>
- `uncertainty: number` — Self-assessed uncertainty in [0, 1].
<a id="member-body"></a>
- `body: string` — Markdown instructions (SKILL.md body).
<a id="member-resources"></a>
- `resources: SkillResource[]` — Bundled resources.
<a id="member-sources"></a>
- `sources: SkillSource[]` — Sources the skill was derived from.
<a id="member-lineage"></a>
- `lineage: { revisionId?: string; parentSkillId?: SkillId; learnedFromTaskIds?: string[]; producedBy?: 'leaf' | 'merge' | 'bootstrap' | 'manual'; }` — Lineage back to the revision and tasks that produced the skill.
<a id="member-stats"></a>
- `stats: { applied: number; helped: number; hurt: number; }` — Usage outcome counters.
<a id="member-retired"></a>
- `retired?: { at: IsoDateTime; reason: string; }` — Set when the skill is retired; retired skills are never deleted.
<a id="member-publishedhash"></a>
- `publishedHash?: string` — `skillContentHash` of the SKILL.md text from the last publish (spec RS-3).
<a id="member-extra"></a>
- `extra?: Record<string, unknown>` — Harness front-matter keys preserved verbatim (for example `allowed-tools`).
<a id="member-createdat"></a>
- `createdAt: IsoDateTime` — Creation timestamp.
<a id="member-lastupdatedat"></a>
- `lastUpdatedAt: IsoDateTime` — Last modification timestamp.

## See Also

[`CoverageEntity`](CoverageEntity.md) · [`CoverageRecord`](CoverageRecord.md) · [`InstructionSection`](InstructionSection.md) · [`InstructionSetEntity`](InstructionSetEntity.md) · [`InstructionSetRecord`](InstructionSetRecord.md) · [`InstructionSetRole`](InstructionSetRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/skills.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/skills.ts#L44)

<!-- END GENERATED -->
