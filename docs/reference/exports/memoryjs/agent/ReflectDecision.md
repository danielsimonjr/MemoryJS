[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectDecision

# ReflectDecision

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L117)

**Usage**

```ts
interface ReflectDecision
```

Outcome of {@link RecursiveLearner.reflect}.

## Import

```ts
import type { ReflectDecision } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ReflectDecision
```

## Public Members

<a id="member-decision"></a>
- `decision: "done" | "continue"` — Whether the run continues with another round or is done.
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
- Source [`src/agent/learning/RecursiveLearner.ts#L117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RecursiveLearner.ts#L117)

<!-- END GENERATED -->
