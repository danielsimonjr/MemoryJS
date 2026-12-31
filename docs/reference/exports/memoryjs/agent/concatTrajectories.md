[MemoryJS Reference](../../index.md) / [agent](index.md) / concatTrajectories

# concatTrajectories

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/tokenTail.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L39)

**Usage**

```ts
concatTrajectories(trajectories)
```

Concatenate trajectories in the given array order. Each block is `### Task <id> (score <score>)` followed by one `Action` / `Observation` pair per step.

## Import

```ts
import { concatTrajectories } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function concatTrajectories(trajectories: readonly PGTrajectory[]): string
```

## See Also

[`PGTokenizer`](PGTokenizer.md) · [`tokenTail`](tokenTail.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/tokenTail.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/tokenTail.ts#L39)

<!-- END GENERATED -->
