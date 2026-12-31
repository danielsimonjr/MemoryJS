[MemoryJS Reference](../../index.md) / [agent](index.md) / RecursiveStartOptions

# RecursiveStartOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L77)

**Usage**

```ts
type RecursiveStartOptions
```

Input of {@link RecursiveLearner.start} and {@link RecursiveLearner.learn}.

## Import

```ts
import type { RecursiveStartOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RecursiveStartOptions = LearnOptions & {
  /** Task records of the run. */
  tasks: TaskRecord[];
  /** Optional session id (recorded only). */
  sessionId?: string;
  /** Recursion depth of this run (root is 0). */
  depth?: number;
  /** Parent trace id when nested. */
  parentTraceId?: string;
  /** Subset label when nested. */
  subsetLabel?: string;
};
```

## See Also

[`MergeDeps`](MergeDeps.md) · [`MergeOutcome`](MergeOutcome.md) · [`RecursiveLearner`](RecursiveLearner.md) · [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) · [`ReflectDecision`](ReflectDecision.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L77)

<!-- END GENERATED -->
