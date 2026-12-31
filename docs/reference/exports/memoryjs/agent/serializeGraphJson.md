[MemoryJS Reference](../../index.md) / [agent](index.md) / serializeGraphJson

# serializeGraphJson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSerializer.ts:81`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L81)

**Usage**

```ts
serializeGraphJson(graph)
```

Writes the nodes and edges of a graph as canonical JSON with sorted keys.

## Import

```ts
import { serializeGraphJson } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - Graph to write.
- **Returns:** The JSON text.

## TypeScript Signatures

```ts
function serializeGraphJson(graph: ProceduralGraph): string
```

## See Also

[`PGSerializerStyle`](PGSerializerStyle.md) · [`serializeFullGraph`](serializeFullGraph.md) · [`serializeLocalContext`](serializeLocalContext.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSerializer.ts#L81`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphSerializer.ts#L81)

<!-- END GENERATED -->
