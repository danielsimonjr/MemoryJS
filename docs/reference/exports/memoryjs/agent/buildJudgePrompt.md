[MemoryJS Reference](../../index.md) / [agent](index.md) / buildJudgePrompt

# buildJudgePrompt

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/LLMRubricJudge.ts:43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/LLMRubricJudge.ts#L43)

**Usage**

```ts
buildJudgePrompt(task, answer)
```

Build the judge prompt. Task, answer and criteria are fenced as untrusted data.

## Import

```ts
import { buildJudgePrompt } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** task - Task being judged
- **Param:** answer - Solver answer
- **Returns:** Prompt text

## TypeScript Signatures

```ts
function buildJudgePrompt(task: TaskRecord, answer: string): string
```

## See Also

[`LLMRubricJudge`](LLMRubricJudge.md) · [`LLMRubricJudgeOptions`](LLMRubricJudgeOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/LLMRubricJudge.ts#L43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/LLMRubricJudge.ts#L43)

<!-- END GENERATED -->
