[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafStartOptions

# LeafStartOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerOptions.ts:117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L117)

**Usage**

```ts
type LeafStartOptions
```

Input of LeafLearner.start and LeafLearner.learn.

## Import

```ts
import type { LeafStartOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/learning/LeafLearnerOptions.ts#L117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearnerOptions.ts#L117)

<!-- END GENERATED -->
