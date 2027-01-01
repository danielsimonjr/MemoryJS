[MemoryJS Reference](../../index.md) / [agent](index.md) / PGEvolutionDependencies

# PGEvolutionDependencies

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphEvolution.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L71)

**Usage**

```ts
interface PGEvolutionDependencies
```

Caller-supplied callbacks for one evolution run.

## Import

```ts
import type { PGEvolutionDependencies } from '@danielsimonjr/memoryjs';
```

## Details

- `rollout` runs a task against a graph and returns the trajectory. `evaluate` scores a graph on a task. `refiner` proposes edits, and `tokenizer` limits the trajectory text by tokens.

### TypeScript signatures

```ts
interface PGEvolutionDependencies
```

## Public Members

<a id="member-rollout"></a>
- `rollout(task: PGTask, graph: PGSnapshot, signal?: AbortSignal): Promise<PGTrajectory>` — *Unverified: no doc comment*
<a id="member-evaluate"></a>
- `evaluate(task: PGTask, graph: PGSnapshot, signal?: AbortSignal): Promise<number>` — *Unverified: no doc comment*
<a id="member-refiner"></a>
- `refiner: PGCompletionProvider` — *Unverified: no doc comment*
<a id="member-tokenizer"></a>
- `tokenizer: PGTokenizer` — *Unverified: no doc comment*

## See Also

[`PGEvolutionOptions`](PGEvolutionOptions.md) · [`PGEvolutionResult`](PGEvolutionResult.md) · [`PGEvolutionStopReason`](PGEvolutionStopReason.md) · [`ProceduralGraphEvolution`](ProceduralGraphEvolution.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphEvolution.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L71)

<!-- END GENERATED -->
