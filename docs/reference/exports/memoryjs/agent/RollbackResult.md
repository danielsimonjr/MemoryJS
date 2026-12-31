[MemoryJS Reference](../../index.md) / [agent](index.md) / RollbackResult

# RollbackResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L134)

**Usage**

```ts
type RollbackResult
```

Result of {@link KnowledgeRepository.rollbackTo}.

## Import

```ts
import type { RollbackResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RollbackResult =
  | { status: 'restored'; snapshotId: string }
  | { status: 'not-found' }
  | { status: 'rejected'; reason: string };
```

## See Also

[`ApplyResult`](ApplyResult.md) · [`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/KnowledgeRepository.ts#L134)

<!-- END GENERATED -->
