[MemoryJS Reference](../../index.md) / [agent](index.md) / concatTrajectories

# concatTrajectories

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/tokenTail.ts:39`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/tokenTail.ts#L39)

**Usage**

```ts
concatTrajectories(trajectories)
```

Concatenate trajectories in the given array order. Each block is `### Task <id> (score <score>)` followed by one `Action` / `Observation` pair per step.

## Import

```ts
import { concatTrajectories } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function concatTrajectories(trajectories: readonly PGTrajectory[]): string
```

## See Also

[`PGTokenizer`](PGTokenizer.md) · [`tokenTail`](tokenTail.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/tokenTail.ts#L39`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/tokenTail.ts#L39)

<!-- END GENERATED -->
