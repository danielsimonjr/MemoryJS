[MemoryJS Reference](../../index.md) / [agent](index.md) / DiagnoseItem

# DiagnoseItem

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L74)

**Usage**

```ts
interface DiagnoseItem
```

One failed task with its solve result and judged feedback.

## Import

```ts
import type { DiagnoseItem } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DiagnoseItem
```

## Public Members

<a id="member-task"></a>
- `task: TaskRecord` — Task that was solved.
<a id="member-result"></a>
- `result: SolveResult` — Solver result for the task.
<a id="member-feedback"></a>
- `feedback: Feedback` — Judged feedback for the task.

## See Also

[`DiagnoseOptions`](DiagnoseOptions.md) · [`Diagnoser`](Diagnoser.md) · [`DiagnoserDeps`](DiagnoserDeps.md) · [`FailureDedupStore`](FailureDedupStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/Diagnoser.ts#L74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/Diagnoser.ts#L74)

<!-- END GENERATED -->
