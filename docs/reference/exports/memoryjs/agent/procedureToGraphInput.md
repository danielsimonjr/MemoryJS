[MemoryJS Reference](../../index.md) / [agent](index.md) / procedureToGraphInput

# procedureToGraphInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProcedureGraphAdapter.ts:22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProcedureGraphAdapter.ts#L22)

**Usage**

```ts
procedureToGraphInput(procedure)
```

Convert a stored procedure into graph nodes/edges plus conversion notes.

## Import

```ts
import { procedureToGraphInput } from '@danielsimonjr/memoryjs';
```

## Details

- Main-step ids are `${procedure.id}:step:${order}`. Nested fallbacks append `:fallback` per level. Start/End and every fallback node are listed in `notes`.

### TypeScript signatures

```ts
function procedureToGraphInput(procedure: Procedure): { nodes: PGNode[]; edges: PGEdge[]; notes: string[]; }
```

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProcedureGraphAdapter.ts#L22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProcedureGraphAdapter.ts#L22)

<!-- END GENERATED -->
