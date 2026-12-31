[MemoryJS Reference](../../index.md) / [agent](index.md) / serializeFullGraph

# serializeFullGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSerializer.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L59)

**Usage**

```ts
serializeFullGraph(graph, style)
```

Writes all nodes and edges of a graph as prompt text, in a stable sorted order.

## Import

```ts
import { serializeFullGraph } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - Graph to write.
- **Param:** style - Text format for transitions.
- **Returns:** The graph text.

### TypeScript signatures

```ts
function serializeFullGraph(graph: ProceduralGraph, style: PGSerializerStyle): string
```

## See Also

[`PGSerializerStyle`](PGSerializerStyle.md) · [`serializeGraphJson`](serializeGraphJson.md) · [`serializeLocalContext`](serializeLocalContext.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSerializer.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L59)

<!-- END GENERATED -->
