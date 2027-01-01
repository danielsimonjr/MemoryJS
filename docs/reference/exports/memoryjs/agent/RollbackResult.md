[MemoryJS Reference](../../index.md) / [agent](index.md) / RollbackResult

# RollbackResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:134`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L134)

**Usage**

```ts
type RollbackResult
```

Result of KnowledgeRepository.rollbackTo.

## Import

```ts
import type { RollbackResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L134`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L134)

<!-- END GENERATED -->
