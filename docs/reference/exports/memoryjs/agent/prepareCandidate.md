[MemoryJS Reference](../../index.md) / [agent](index.md) / prepareCandidate

# prepareCandidate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphValidator.ts:278`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphValidator.ts#L278)

**Usage**

```ts
prepareCandidate(retained, edits, opts)
```

Builds and validates the next candidate revision from a retained graph and an edit set.

## Import

```ts
import { prepareCandidate } from '@danielsimonjr/memoryjs';
```

## Details

- Applies the edits, then the cycle policy, then full validation.
- **Param:** retained - Current retained graph.
- **Param:** edits - Edits to apply.
- **Param:** opts - Validator options, cycle policy, and the new and parent revision ids.
- **Returns:** The candidate with repairs and diagnostics, or `ok: false` when any diagnostic is an error.

### TypeScript signatures

```ts
function prepareCandidate(retained: ProceduralGraph, edits: PGEditSet, opts: PGValidatorOptions & { cyclePolicy: PGCyclePolicy; nextRevisionId: string; parentRevisionId: string; }): { ok: true; candidate: ProceduralGraph; repairs: PGEdge[]; diagnostics: PGDiagnostic[]; } | { ok: false; diagnostics: PGDiagnostic[]; repairs: PGEdge[]; }
```

## See Also

[`applyCyclePolicy`](applyCyclePolicy.md) · [`PGValidatorOptions`](PGValidatorOptions.md) · [`validateSnapshot`](validateSnapshot.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphValidator.ts#L278`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphValidator.ts#L278)

<!-- END GENERATED -->
