[MemoryJS Reference](../../index.md) / [agent](index.md) / buildRefinerPrompt

# buildRefinerPrompt

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphRefiner.ts:74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74)

**Usage**

```ts
buildRefinerPrompt(input)
```

Builds the refiner prompt from the task, mode, tool catalog, attempts, current graph and rejected edits.

## Import

```ts
import { buildRefinerPrompt } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** input - Prompt fields for one refinement round.
- **Returns:** The prompt text, with the data-handling note added unless `paperCompatible` is set.

## TypeScript Signatures

```ts
function buildRefinerPrompt(input: PGRefinerInput): string
```

## See Also

[`PGRefinerInput`](PGRefinerInput.md) · [`proposeEdits`](proposeEdits.md) · [`serializeRejections`](serializeRejections.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74)

<!-- END GENERATED -->
