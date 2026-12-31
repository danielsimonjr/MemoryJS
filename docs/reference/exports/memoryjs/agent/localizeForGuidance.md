[MemoryJS Reference](../../index.md) / [agent](index.md) / localizeForGuidance

# localizeForGuidance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGuidance.ts:147`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGuidance.ts#L147)

**Usage**

```ts
localizeForGuidance(graph, lastAction, hopLimit, paperCompatible)
```

PG-03 locate + extract: exact-id match (plus optional action binding outside paper-compatible mode), then the outgoing `hopLimit` neighborhood; an unmatched action selects the full graph.

## Import

```ts
import { localizeForGuidance } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function localizeForGuidance(graph: ProceduralGraph, lastAction: string | undefined, hopLimit: number, paperCompatible: boolean): PGLocalization
```

## See Also

[`generateGuidance`](generateGuidance.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGuidance.ts#L147`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGuidance.ts#L147)

<!-- END GENERATED -->
