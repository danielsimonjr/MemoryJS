[MemoryJS Reference](../../index.md) / [agent](index.md) / JudgeAnswer

# JudgeAnswer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/types.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L54)

**Usage**

```ts
interface JudgeAnswer
```

Answer produced by the solver, handed to the judge in a `judge` step.

## Import

```ts
import type { JudgeAnswer } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface JudgeAnswer
```

## Public Members

<a id="member-task"></a>
- `task: TaskRecord` — Task that was solved.
<a id="member-answer"></a>
- `answer: string` — Solver answer text.
<a id="member-truncated"></a>
- `truncated?: boolean` — `true` when `answer` is the capped copy (a reopened run no longer holds the full text). The judge should treat such an answer as possibly incomplete.

## See Also

[`LearningDeps`](LearningDeps.md) · [`LearningSolver`](LearningSolver.md) · [`StepRequest`](StepRequest.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/types.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/types.ts#L54)

<!-- END GENERATED -->
