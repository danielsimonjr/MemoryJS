[MemoryJS Reference](../../index.md) / [agent](index.md) / StepRequest

# StepRequest

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/types.ts:70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L70)

**Usage**

```ts
type StepRequest
```

One unit of external work requested from a harness by a resumable learner (spec RS-18). `done` carries the final result; `solve` and `judge` ask the caller to do work and `submit` it.

## Import

```ts
import type { StepRequest } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type StepRequest =
  | { kind: 'solve'; tasks: Array<{ task: TaskRecord; knowledge: LoadedKnowledge }> }
  | { kind: 'judge'; answers: JudgeAnswer[] }
  | { kind: 'done'; result: LearnResult };
```

## See Also

[`JudgeAnswer`](JudgeAnswer.md) · [`LearningDeps`](LearningDeps.md) · [`LearningSolver`](LearningSolver.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/types.ts#L70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L70)

<!-- END GENERATED -->
