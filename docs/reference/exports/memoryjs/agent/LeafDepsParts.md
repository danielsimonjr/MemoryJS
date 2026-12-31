[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafDepsParts

# LeafDepsParts

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearnerDeps.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerDeps.ts#L22)

**Usage**

```ts
interface LeafDepsParts
```

Parts needed to build the leaf learner's diagnoser and editor adapters.

## Import

```ts
import type { LeafDepsParts } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LeafDepsParts
```

## Public Members

<a id="member-diagnoser"></a>
- `diagnoser: Diagnoser` — Real diagnoser (RS-15).
<a id="member-editor"></a>
- `editor: KnowledgeEditor` — Real knowledge editor (RS-16).
<a id="member-round"></a>
- `round: () => number` — Current round number; used only when a call carries no context.
<a id="member-tasks"></a>
- `tasks: () => Record<string, TaskRecord>` — Run tasks keyed by id; used only when a call carries no context.
<a id="member-results"></a>
- `results: () => Record<string, SolveResult>` — Solver results keyed by id; used only when a call carries no context.
<a id="member-feedback"></a>
- `feedback: () => Record<string, Feedback>` — Judged feedback keyed by id; used only when a call carries no context.
<a id="member-basesnapshotid"></a>
- `baseSnapshotId: () => string` — Round-start snapshot id; used only when a call carries no context.
<a id="member-solverinstructionsetid"></a>
- `solverInstructionSetId?: string` — Instruction set the solver reads; `instruction.patch` targets it when set.
<a id="member-sessionid"></a>
- `sessionId?: string` — Session the failures belong to (provenance and reflection lookup).

## See Also

[`createLeafLearnerDeps`](createLeafLearnerDeps.md) · [`LeafLearnerDeps`](LeafLearnerDeps.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearnerDeps.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LeafLearnerDeps.ts#L22)

<!-- END GENERATED -->
