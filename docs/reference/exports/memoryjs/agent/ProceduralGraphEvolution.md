[MemoryJS Reference](../../index.md) / [agent](index.md) / ProceduralGraphEvolution

# ProceduralGraphEvolution

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphEvolution.ts:134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L134)

**Usage**

```ts
new ProceduralGraphEvolution(backing, deps)
```

Runs offline self-evolution of a Procedural Graph.

## Import

```ts
import { ProceduralGraphEvolution } from '@danielsimonjr/memoryjs';
```

## Details

- Each round proposes edits, validates the candidate, and evaluates it. A candidate becomes the retained revision only when its validation score improves. Expected outcomes are recorded in the result and are not thrown.

## TypeScript Signatures

```ts
class ProceduralGraphEvolution
new ProceduralGraphEvolution(backing: IProceduralGraphBacking, deps: PGEvolutionDependencies): ProceduralGraphEvolution
```

## Public Members

<a id="member-run"></a>
- `run(opts: PGEvolutionOptions): Promise<PGEvolutionResult>` — *Unverified: no doc comment*

## See Also

[`PGEvolutionDependencies`](PGEvolutionDependencies.md) · [`PGEvolutionOptions`](PGEvolutionOptions.md) · [`PGEvolutionResult`](PGEvolutionResult.md) · [`PGEvolutionStopReason`](PGEvolutionStopReason.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphEvolution.ts#L134`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L134)

<!-- END GENERATED -->
