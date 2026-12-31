[MemoryJS Reference](../../index.md) / [agent](index.md) / LLMRubricJudge

# LLMRubricJudge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/LLMRubricJudge.ts:155`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/LLMRubricJudge.ts#L155)

**Usage**

```ts
new LLMRubricJudge(options)
```

RubricJudge that asks an LLM for verdicts and falls back per criterion.

## Import

```ts
import { LLMRubricJudge } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class LLMRubricJudge
new LLMRubricJudge(options: LLMRubricJudgeOptions): LLMRubricJudge
```

## Public Members

<a id="member-judge"></a>
- `judge(task: TaskRecord, answer: string, signal?: AbortSignal): Promise<CriterionResult[]>` — Judge the answer. Criteria without a valid model verdict use the fallback judge, with a note.

## See Also

[`buildJudgePrompt`](buildJudgePrompt.md) · [`LLMRubricJudgeOptions`](LLMRubricJudgeOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/LLMRubricJudge.ts#L155`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/LLMRubricJudge.ts#L155)

<!-- END GENERATED -->
