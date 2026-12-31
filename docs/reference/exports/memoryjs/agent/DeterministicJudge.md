[MemoryJS Reference](../../index.md) / [agent](index.md) / DeterministicJudge

# DeterministicJudge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/DeterministicJudge.ts:214`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/DeterministicJudge.ts#L214)

**Usage**

```ts
new DeterministicJudge()
```

Rule-based RubricJudge. Never passes `free` criteria.

## Import

```ts
import { DeterministicJudge } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/evaluation/DeterministicJudge.ts#L214`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/DeterministicJudge.ts#L214)

<!-- END GENERATED -->
