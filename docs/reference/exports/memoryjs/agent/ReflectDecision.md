[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectDecision

# ReflectDecision

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L117)

**Usage**

```ts
interface ReflectDecision
```

Outcome of RecursiveLearner.reflect.

## Import

```ts
import type { ReflectDecision } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReflectDecision
```

## Public Members

<a id="member-decision"></a>
- `decision: "continue" | "done"` — Whether the run continues with another round or is done.
<a id="member-stop"></a>
- `stop?: LearnStopReason` — Stop reason, when done.
<a id="member-reflectionid"></a>
- `reflectionId: string` — Reflection written for the round.
<a id="member-keyinsights"></a>
- `keyInsights: string[]` — Insights passed to the next round.
<a id="member-improvedshare"></a>
- `improvedShare: number` — Share of children that improved.

## See Also

[`MergeDeps`](MergeDeps.md) · [`MergeOutcome`](MergeOutcome.md) · [`RecursiveLearner`](RecursiveLearner.md) · [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) · [`RecursiveStartOptions`](RecursiveStartOptions.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L117)

<!-- END GENERATED -->
