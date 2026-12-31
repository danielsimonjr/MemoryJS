[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillMatchLike

# SkillMatchLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:63`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L63)

**Usage**

```ts
interface SkillMatchLike
```

A skill retrieved for a task, as returned by `SkillManager.match`.

## Import

```ts
import type { SkillMatchLike } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillMatchLike
```

## Public Members

<a id="member-skill"></a>
- `skill: SkillRecord` — Matched skill record.
<a id="member-score"></a>
- `score: number` — Retrieval score.
<a id="member-matched"></a>
- `matched: string[]` — Matched tokens.

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L63`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L63)

<!-- END GENERATED -->
