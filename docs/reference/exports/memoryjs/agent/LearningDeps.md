[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningDeps

# LearningDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/types.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/types.ts#L40)

**Usage**

```ts
interface LearningDeps
```

Dependencies injected into a learner.

## Import

```ts
import type { LearningDeps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LearningDeps
```

## Public Members

<a id="member-solver"></a>
- `solver: LearningSolver` — Solver used for every solve step.
<a id="member-judge"></a>
- `judge?: RubricJudge` — Judge used to produce feedback; without one, feedback must come from elsewhere.
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM used for diagnosis and editing (deterministic fallbacks when absent).
<a id="member-subagentrunner"></a>
- `subagentRunner?: SubagentRunner` — Optional runner for child learners.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal for the whole run.

## See Also

[`JudgeAnswer`](JudgeAnswer.md) · [`LearningSolver`](LearningSolver.md) · [`StepRequest`](StepRequest.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/types.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/types.ts#L40)

<!-- END GENERATED -->
