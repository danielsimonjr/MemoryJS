[MemoryJS Reference](../../index.md) / [agent](index.md) / validateSnapshot

# validateSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphValidator.ts:34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphValidator.ts#L34)

**Usage**

```ts
validateSnapshot(input, opts)
```

Validate a snapshot. Accepts an already-built {@link ProceduralGraph} so callers that hold one (candidate preparation, the manager) do not pay for a second clone + digest.

## Import

```ts
import { validateSnapshot } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function validateSnapshot(input: PGSnapshot | ProceduralGraph, opts: PGValidatorOptions): PGValidationReport
```

## See Also

[`applyCyclePolicy`](applyCyclePolicy.md) · [`PGValidatorOptions`](PGValidatorOptions.md) · [`prepareCandidate`](prepareCandidate.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphValidator.ts#L34`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphValidator.ts#L34)

<!-- END GENERATED -->
