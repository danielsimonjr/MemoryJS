[MemoryJS Reference](../../index.md) / [agent](index.md) / serializeRejections

# serializeRejections

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphRefiner.ts:96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L96)

**Usage**

```ts
serializeRejections(records, opts)
```

Serialize rejection memory for `{rejected_block}` (feature plan 9.8).

## Import

```ts
import { serializeRejections } from '@danielsimonjr/memoryjs';
```

## Details

- Newest records first (`recordedAt` descending, then `round`). Each record lists reason, optional `candidateMean`, `retainedMean`, edit summary counts, and the first three diagnostics. `omitted` counts records dropped by `maxRecords` or by the `maxChars` budget.

### TypeScript signatures

```ts
function serializeRejections(records: readonly PGRejectionRecord[], opts: { maxRecords: number; maxChars: number; }): { text: string; omitted: number; }
```

## See Also

[`buildRefinerPrompt`](buildRefinerPrompt.md) · [`PGRefinerInput`](PGRefinerInput.md) · [`proposeEdits`](proposeEdits.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphRefiner.ts#L96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L96)

<!-- END GENERATED -->
