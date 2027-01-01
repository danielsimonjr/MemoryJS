[MemoryJS Reference](../../index.md) / [agent](index.md) / PGEvolutionStopReason

# PGEvolutionStopReason

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphEvolution.ts:108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L108)

**Usage**

```ts
type PGEvolutionStopReason
```

Why ProceduralGraphEvolution.run returned.

## Import

```ts
import type { PGEvolutionStopReason } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type PGEvolutionStopReason =
  | 'rounds-exhausted'
  | 'batches-exhausted'
  | 'wall-clock-exhausted'
  | 'aborted'
  | 'conflict'
  | 'fixed-mode'
  | 'not-found'
  | 'policy-denied';
```

## See Also

[`PGEvolutionDependencies`](PGEvolutionDependencies.md) · [`PGEvolutionOptions`](PGEvolutionOptions.md) · [`PGEvolutionResult`](PGEvolutionResult.md) · [`ProceduralGraphEvolution`](ProceduralGraphEvolution.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphEvolution.ts#L108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphEvolution.ts#L108)

<!-- END GENERATED -->
