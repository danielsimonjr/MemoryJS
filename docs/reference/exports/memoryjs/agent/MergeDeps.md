[MemoryJS Reference](../../index.md) / [agent](index.md) / MergeDeps

# MergeDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:91`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L91)

**Usage**

```ts
interface MergeDeps
```

Solver and judge used to validate a merged revision (and to drive leaf children in-process).

## Import

```ts
import type { MergeDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface MergeDeps
```

## Public Members

<a id="member-solver"></a>
- `solver?: LearningSolver` — Solver for the validation solve calls.
<a id="member-judge"></a>
- `judge?: RubricJudge` — Judge for the validation judge calls.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Abort signal.

## See Also

[`MergeOutcome`](MergeOutcome.md) · [`RecursiveLearner`](RecursiveLearner.md) · [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) · [`RecursiveStartOptions`](RecursiveStartOptions.md) · [`ReflectDecision`](ReflectDecision.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L91`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L91)

<!-- END GENERATED -->
