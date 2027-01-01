[MemoryJS Reference](../../index.md) / [agent](index.md) / buildRefinerPrompt

# buildRefinerPrompt

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphRefiner.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74)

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

### TypeScript signatures

```ts
function buildRefinerPrompt(input: PGRefinerInput): string
```

## See Also

[`PGRefinerInput`](PGRefinerInput.md) · [`proposeEdits`](proposeEdits.md) · [`serializeRejections`](serializeRejections.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L74)

<!-- END GENERATED -->
