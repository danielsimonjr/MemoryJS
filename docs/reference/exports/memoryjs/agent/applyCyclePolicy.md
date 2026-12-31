[MemoryJS Reference](../../index.md) / [agent](index.md) / applyCyclePolicy

# applyCyclePolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphValidator.ts:213`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphValidator.ts#L213)

**Usage**

```ts
applyCyclePolicy(graph, policy)
```

Applies a cycle policy to a graph.

## Import

```ts
import { applyCyclePolicy } from '@danielsimonjr/memoryjs';
```

## Details

- `allow` returns the graph unchanged. `reject` reports each cycle-closing edge as an error. The repair policy removes cycle-closing edges until no cycle remains.
- **Param:** graph - Graph to check.
- **Param:** policy - Cycle policy to apply.
- **Returns:** The resulting graph, the removed edges, and the diagnostics.

### TypeScript signatures

```ts
function applyCyclePolicy(graph: ProceduralGraph, policy: PGCyclePolicy): { graph: ProceduralGraph; repairs: PGEdge[]; diagnostics: PGDiagnostic[]; }
```

## See Also

[`PGValidatorOptions`](PGValidatorOptions.md) · [`prepareCandidate`](prepareCandidate.md) · [`validateSnapshot`](validateSnapshot.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphValidator.ts#L213`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphValidator.ts#L213)

<!-- END GENERATED -->
