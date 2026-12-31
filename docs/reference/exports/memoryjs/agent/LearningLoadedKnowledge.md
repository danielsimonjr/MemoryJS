[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningLoadedKnowledge

# LearningLoadedKnowledge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:158`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L158)

**Usage**

```ts
interface LearningLoadedKnowledge
```

Result of KnowledgeRepository.loadForContext.

## Import

```ts
import type { LearningLoadedKnowledge } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningLoadedKnowledge
```

## Public Members

<a id="member-markdown"></a>
- `markdown: string` — Markdown: instructions, then skills, then failure lessons, trimmed to the budget.
<a id="member-skillids"></a>
- `skillIds: SkillId[]` — Skills included.
<a id="member-instructionsetids"></a>
- `instructionSetIds: string[]` — Instruction sets with at least one included section.
<a id="member-failureids"></a>
- `failureIds: string[]` — Failure records included.
<a id="member-tokens"></a>
- `tokens: number` — Estimated tokens of `markdown`.

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LoadedKnowledge`](LoadedKnowledge.md) · [`LoadForContextOptions`](LoadForContextOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L158`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L158)

<!-- END GENERATED -->
