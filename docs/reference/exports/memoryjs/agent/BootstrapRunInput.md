[MemoryJS Reference](../../index.md) / [agent](index.md) / BootstrapRunInput

# BootstrapRunInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/Bootstrapper.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/Bootstrapper.ts#L71)

**Usage**

```ts
interface BootstrapRunInput
```

Input of Bootstrapper.run.

## Import

```ts
import type { BootstrapRunInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BootstrapRunInput
```

## Public Members

<a id="member-sources"></a>
- `sources: CorpusSource[]` — Corpus documents.
<a id="member-solver"></a>
- `solver?: LearningSolver` — Solver for the learning pass; without one, no learning runs.
<a id="member-judge"></a>
- `judge?: RubricJudge` — Judge for the learning pass (default: `DeterministicJudge`).
<a id="member-budget"></a>
- `budget: LearningBudget` — Resource limits of the learning pass.
<a id="member-corpuslabel"></a>
- `corpusLabel?: string` — Corpus label that keys the notes skill (default `corpus`).
<a id="member-map"></a>
- `map?: CorpusMapOptions` — Options of the map (shard size, concurrency, partitioner).
<a id="member-taskcount"></a>
- `taskCount?: number` — Maximum practice tasks (default 12).
<a id="member-guidance"></a>
- `guidance?: string` — Guidance for the LLM task generator.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal.

## See Also

[`BootstrapLearner`](BootstrapLearner.md) · [`Bootstrapper`](Bootstrapper.md) · [`BootstrapperDeps`](BootstrapperDeps.md) · [`BootstrapResult`](BootstrapResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/Bootstrapper.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/Bootstrapper.ts#L71)

<!-- END GENERATED -->
