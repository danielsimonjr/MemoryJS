[MemoryJS Reference](../../index.md) / [agent](index.md) / LLMRubricJudgeOptions

# LLMRubricJudgeOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/LLMRubricJudge.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/LLMRubricJudge.ts#L29)

**Usage**

```ts
interface LLMRubricJudgeOptions
```

Options for {@link LLMRubricJudge}.

## Import

```ts
import type { LLMRubricJudgeOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LLMRubricJudgeOptions
```

## Public Members

<a id="member-provider"></a>
- `provider: PGCompletionProvider` — Completion provider used to ask for verdicts.
<a id="member-fallback"></a>
- `fallback?: RubricJudge` — Judge used for every criterion the model does not validly judge. Defaults to {@link DeterministicJudge}.

## See Also

[`buildJudgePrompt`](buildJudgePrompt.md) · [`LLMRubricJudge`](LLMRubricJudge.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/LLMRubricJudge.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/LLMRubricJudge.ts#L29)

<!-- END GENERATED -->
