[MemoryJS Reference](../../index.md) / [agent](index.md) / DeterministicJudge

# DeterministicJudge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:214`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L214)

**Usage**

```ts
new DeterministicJudge()
```

Rule-based {@link RubricJudge}. Never passes `free` criteria.

## Import

```ts
import { DeterministicJudge } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class DeterministicJudge
new DeterministicJudge(): DeterministicJudge
```

## Public Members

<a id="member-judge"></a>
- `judge(task: TaskRecord, answer: string, _signal?: AbortSignal): Promise<CriterionResult[]>` — Judge every criterion of the task with the deterministic rules.

## See Also

[`extractFirstNumber`](extractFirstNumber.md) · [`extractSet`](extractSet.md) · [`judgeCriterion`](judgeCriterion.md) · [`normalizeText`](normalizeText.md) · [`RubricJudge`](RubricJudge.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/DeterministicJudge.ts#L214`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/DeterministicJudge.ts#L214)

<!-- END GENERATED -->
