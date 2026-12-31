[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafStartOptions

# LeafStartOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L117)

**Usage**

```ts
type LeafStartOptions
```

Input of {@link LeafLearner.start } and {@link LeafLearner.learn }.

## Import

```ts
import type { LeafStartOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type LeafStartOptions = LearnOptions & {
  tasks: TaskRecord[];
  sessionId?: string;
  /** Parent trace (recursive learner child); written as a `child_of` link. */
  parentTraceId?: string;
  /** Label of the subset this run learns (default `all`). */
  subsetLabel?: string;
};
```

## See Also

[`DiagnoserLike`](DiagnoserLike.md) · [`KnowledgeEditorLike`](KnowledgeEditorLike.md) · [`LeafCallContext`](LeafCallContext.md) · [`LeafLearnerOptions`](LeafLearnerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerOptions.ts#L117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerOptions.ts#L117)

<!-- END GENERATED -->
