[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningSolver

# LearningSolver

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/types.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L27)

**Usage**

```ts
interface LearningSolver
```

Answers one solver call per task; the solver never sees the rubric. Named `LearningSolver` because the evaluation module's `Solver` is a plain function type.

## Import

```ts
import type { LearningSolver } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningSolver
```

## Public Members

<a id="member-solve"></a>
- `solve(task: TaskRecord, knowledge: LoadedKnowledge, signal?: AbortSignal): Promise<SolveResult>` — Solve one task with the given knowledge.

## See Also

[`JudgeAnswer`](JudgeAnswer.md) · [`LearningDeps`](LearningDeps.md) · [`StepRequest`](StepRequest.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/types.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L27)

<!-- END GENERATED -->
