[MemoryJS Reference](../../index.md) / [agent](index.md) / proposeEdits

# proposeEdits

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphRefiner.ts:152`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L152)

**Usage**

```ts
proposeEdits(provider, input, budget)
```

Asks the refiner model for an edit set and parses the response.

## Import

```ts
import { proposeEdits } from '@danielsimonjr/memoryjs';
```

## Details

- The result is `ok: false` when the provider fails, times out, or returns output that is not a valid edit set. A possible trajectory leak adds a warning only.
- **Param:** provider - Completion provider for the refiner model.
- **Param:** input - Prompt fields for one refinement round.
- **Param:** budget - Time limit and maximum output length for the call.
- **Returns:** The parsed edits with usage and diagnostics, or the failure diagnostics.

### TypeScript signatures

```ts
function proposeEdits(provider: PGCompletionProvider, input: PGRefinerInput, budget: { timeoutMs: number; maxOutputChars: number; }): Promise<{ ok: true; raw: string; edits: PGEditSet; usage: PGRefinerUsage; diagnostics: PGDiagnostic[]; } | { ok: false; raw?: string; diagnostics: PGDiagnostic[]; usage?: PGRefinerUsage; }>
```

## See Also

[`buildRefinerPrompt`](buildRefinerPrompt.md) · [`PGRefinerInput`](PGRefinerInput.md) · [`serializeRejections`](serializeRejections.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphRefiner.ts#L152`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L152)

<!-- END GENERATED -->
