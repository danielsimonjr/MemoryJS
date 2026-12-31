[MemoryJS Reference](../../index.md) / [types](index.md) / LearningBudget

# LearningBudget

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L19)

**Usage**

```ts
interface LearningBudget
```

Resource limits for a learning run.

## Import

```ts
import type { LearningBudget } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LearningBudget
```

## Public Members

<a id="member-maxrounds"></a>
- `maxRounds: number` — Maximum number of learning rounds.
<a id="member-maxtokens"></a>
- `maxTokens?: number` — Optional token ceiling across all phases.
<a id="member-maxwallclockms"></a>
- `maxWallClockMs?: number` — Optional wall-clock ceiling in milliseconds.
<a id="member-maxchildren"></a>
- `maxChildren?: number` — Optional ceiling on child learners per round.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L19`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L19)

<!-- END GENERATED -->
