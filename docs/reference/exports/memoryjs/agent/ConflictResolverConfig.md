[MemoryJS Reference](../../index.md) / [agent](index.md) / ConflictResolverConfig

# ConflictResolverConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConflictResolver.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConflictResolver.ts#L22)

**Usage**

```ts
interface ConflictResolverConfig
```

Configuration for ConflictResolver.

## Import

```ts
import type { ConflictResolverConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ConflictResolverConfig
```

## Public Members

<a id="member-similaritythreshold"></a>
- `similarityThreshold?: number` — Similarity threshold for conflict detection (0-1, default: 0.7)
<a id="member-defaultstrategy"></a>
- `defaultStrategy?: ConflictStrategy` — Default resolution strategy
<a id="member-detectnegations"></a>
- `detectNegations?: boolean` — Enable negation detection

## See Also

[`ConflictResolver`](ConflictResolver.md) · [`ResolutionResult`](ResolutionResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConflictResolver.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConflictResolver.ts#L22)

<!-- END GENERATED -->
