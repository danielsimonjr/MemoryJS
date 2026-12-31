[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureLookupLike

# FailureLookupLike

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/KnowledgeRepository.ts:100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L100)

**Usage**

```ts
interface FailureLookupLike
```

Structural view of `FailureManager.lookupForTask`. Failures are returned newest-relevant first; the default status filter is `'open'`.

## Import

```ts
import type { FailureLookupLike } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureLookupLike
```

## Public Members

<a id="member-lookupfortask"></a>
- `lookupForTask(taskContext: string, options?: { limit?: number; status?: 'open' | 'resolved' | 'all'; }): Promise<FailureRecord[]>` — Failure lessons whose applicability matches the task context.

## See Also

[`ApplyResult`](ApplyResult.md) · [`KnowledgeRepository`](KnowledgeRepository.md) · [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) · [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) · [`LoadedKnowledge`](LoadedKnowledge.md) · [`LoadForContextOptions`](LoadForContextOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/KnowledgeRepository.ts#L100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/KnowledgeRepository.ts#L100)

<!-- END GENERATED -->
