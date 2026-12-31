[MemoryJS Reference](../../index.md) / [agent](index.md) / judgeCriterion

# judgeCriterion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:194`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L194)

**Usage**

```ts
judgeCriterion(criterion, answer)
```

Judge one criterion by its kind.

## Import

```ts
import { judgeCriterion } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** criterion - Criterion to judge
- **Param:** answer - Solver answer text
- **Returns:** Criterion result

## TypeScript Signatures

```ts
function judgeCriterion(criterion: Criterion, answer: string): CriterionResult
```

## See Also

[`DeterministicJudge`](DeterministicJudge.md) · [`extractFirstNumber`](extractFirstNumber.md) · [`extractSet`](extractSet.md) · [`normalizeText`](normalizeText.md) · [`RubricJudge`](RubricJudge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L194`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L194)

<!-- END GENERATED -->
