[MemoryJS Reference](../../index.md) / [agent](index.md) / PGEvolutionResult

# PGEvolutionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphEvolution.ts:119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L119)

**Usage**

```ts
interface PGEvolutionResult
```

Outcome of an evolution run: the run id and manifest, the retained revision, the per-round records, and the stop reason.

## Import

```ts
import type { PGEvolutionResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PGEvolutionResult
```

## Public Members

<a id="member-runid"></a>
- `runId: string` — *Unverified: no doc comment*
<a id="member-manifest"></a>
- `manifest: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-retained"></a>
- `retained: { revisionId: string; graphDigest: string; validationMean: number | null; }` — *Unverified: no doc comment*
<a id="member-rounds"></a>
- `rounds: PGRoundRecord[]` — *Unverified: no doc comment*
<a id="member-stoppedbecause"></a>
- `stoppedBecause: PGEvolutionStopReason` — *Unverified: no doc comment*

## See Also

[`PGEvolutionDependencies`](PGEvolutionDependencies.md) · [`PGEvolutionOptions`](PGEvolutionOptions.md) · [`PGEvolutionStopReason`](PGEvolutionStopReason.md) · [`ProceduralGraphEvolution`](ProceduralGraphEvolution.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphEvolution.ts#L119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L119)

<!-- END GENERATED -->
