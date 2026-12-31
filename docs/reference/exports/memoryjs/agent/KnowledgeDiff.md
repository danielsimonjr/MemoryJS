[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeDiff

# KnowledgeDiff

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:147`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L147)

**Usage**

```ts
interface KnowledgeDiff
```

Difference between two knowledge snapshots, read as "source a to target b". `diffSnapshots(b, a)` is the exact mirror: every `added` becomes `removed`, and every `retired` becomes `restored`. `updated` and `changed` are symmetric.

## Import

```ts
import type { KnowledgeDiff } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface KnowledgeDiff
```

## Public Members

<a id="member-skills"></a>
- `skills: { added: SkillId[]; removed: SkillId[]; updated: SkillId[]; retired: SkillId[]; restored: SkillId[]; }` — Skill-level changes (ids).
<a id="member-sections"></a>
- `sections: { added: string[]; removed: string[]; changed: string[]; }` — Instruction-section changes, keyed `<setId>#<heading>`.
<a id="member-instructionsets"></a>
- `instructionSets: IdDelta` — Instruction-set membership changes (ids).
<a id="member-memoryrefs"></a>
- `memoryRefs: { heuristicIds: IdDelta; failureIds: IdDelta; reflectionIds: IdDelta; }` — Changes to the non-skill memory references.

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L147`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L147)

<!-- END GENERATED -->
