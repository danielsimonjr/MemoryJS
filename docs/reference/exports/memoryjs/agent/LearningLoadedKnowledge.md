[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningLoadedKnowledge

# LearningLoadedKnowledge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:158`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L158)

**Usage**

```ts
interface LearningLoadedKnowledge
```

Result of {@link KnowledgeRepository.loadForContext}.

## Import

```ts
import type { LearningLoadedKnowledge } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L158`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L158)

<!-- END GENERATED -->
