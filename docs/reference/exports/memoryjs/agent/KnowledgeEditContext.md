[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeEditContext

# KnowledgeEditContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/KnowledgeEditor.ts:104`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/KnowledgeEditor.ts#L104)

**Usage**

```ts
interface KnowledgeEditContext
```

Context for one edit call.

## Import

```ts
import type { KnowledgeEditContext } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface KnowledgeEditContext
```

## Public Members

<a id="member-tasks"></a>
- `tasks: Record<string, TaskRecord>` — Tasks keyed by id.
<a id="member-results"></a>
- `results: Record<string, SolveResult>` — Solver results keyed by task id.
<a id="member-knowledge"></a>
- `knowledge: LoadedKnowledge` — Knowledge the solver saw.
<a id="member-solverinstructionsetid"></a>
- `solverInstructionSetId?: string` — Instruction set the solver reads; `instruction.patch` is skipped when absent.
<a id="member-round"></a>
- `round: number` — Learning round (0-based).
<a id="member-basesnapshotid"></a>
- `baseSnapshotId: string` — Snapshot the revision is derived from (the learner's round-start snapshot).

## See Also

[`KnowledgeEditor`](KnowledgeEditor.md) · [`KnowledgeEditorDeps`](KnowledgeEditorDeps.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/KnowledgeEditor.ts#L104`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/KnowledgeEditor.ts#L104)

<!-- END GENERATED -->
