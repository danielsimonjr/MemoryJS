[MemoryJS Reference](../../index.md) / [agent](index.md) / ApplyResult

# ApplyResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L128)

**Usage**

```ts
type ApplyResult
```

Result of KnowledgeRepository.applyRevision. Never thrown. `conflict` also covers an unknown `expectedSnapshotId`.

## Import

```ts
import type { ApplyResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ApplyResult =
  | { status: 'applied'; snapshotId: string }
  | { status: 'conflict'; currentSnapshotId: string }
  | { status: 'rejected'; failedOpIndex: number; reason: string };
```

## See Also

[`FailureLookupLike`](FailureLookupLike.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md) · [`LoadForContextOptions`](LoadForContextOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L128)

<!-- END GENERATED -->
