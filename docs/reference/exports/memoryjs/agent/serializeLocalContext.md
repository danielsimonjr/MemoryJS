[MemoryJS Reference](../../index.md) / [agent](index.md) / serializeLocalContext

# serializeLocalContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSerializer.ts:25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L25)

**Usage**

```ts
serializeLocalContext(graph, loc, style)
```

Writes the active node and its nearby transitions as prompt text.

## Import

```ts
import { serializeLocalContext } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - Graph to read.
- **Param:** loc - Active node and the edges at each hop. A missing node id selects the entry node.
- **Param:** style - Text format for transitions.
- **Returns:** Lines for the active node, then the transitions grouped by hop.

### TypeScript signatures

```ts
function serializeLocalContext(graph: ProceduralGraph, loc: PGLocalization, style: PGSerializerStyle): string
```

## See Also

[`PGSerializerStyle`](PGSerializerStyle.md) · [`serializeFullGraph`](serializeFullGraph.md) · [`serializeGraphJson`](serializeGraphJson.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSerializer.ts#L25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L25)

<!-- END GENERATED -->
