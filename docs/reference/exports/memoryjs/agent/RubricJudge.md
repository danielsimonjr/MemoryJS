[MemoryJS Reference](../../index.md) / [agent](index.md) / RubricJudge

# RubricJudge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L27)

**Usage**

```ts
interface RubricJudge
```

Judge of one answer against a task's rubric.

## Import

```ts
import type { RubricJudge } from '@danielsimonjr/memoryjs';
```

## Details

- Implementations return one result per criterion they could judge. Missing criteria are treated as failing by the {@link Evaluator }.

## TypeScript Signatures

```ts
interface RubricJudge
```

## Public Members

<a id="member-judge"></a>
- `judge(task: TaskRecord, answer: string, signal?: AbortSignal): Promise<CriterionResult[]>` — Judge an answer against every criterion of the task.

## See Also

[`DeterministicJudge`](DeterministicJudge.md) · [`extractFirstNumber`](extractFirstNumber.md) · [`extractSet`](extractSet.md) · [`judgeCriterion`](judgeCriterion.md) · [`normalizeText`](normalizeText.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L27`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L27)

<!-- END GENERATED -->
