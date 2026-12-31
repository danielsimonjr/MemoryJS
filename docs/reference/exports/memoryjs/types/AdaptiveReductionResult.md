[MemoryJS Reference](../../index.md) / [types](index.md) / AdaptiveReductionResult

# AdaptiveReductionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2246`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2246)

**Usage**

```ts
interface AdaptiveReductionResult
```

Result of an adaptive reduction operation that removes high-load memories.

## Import

```ts
import type { AdaptiveReductionResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AdaptiveReductionResult
```

## Public Members

<a id="member-retained"></a>
- `retained: AgentEntity[]` — Memories retained after reduction
<a id="member-removed"></a>
- `removed: AgentEntity[]` — Memories removed during reduction
<a id="member-beforemetrics"></a>
- `beforeMetrics: CognitiveLoadMetrics` — Cognitive load metrics before reduction
<a id="member-aftermetrics"></a>
- `afterMetrics: CognitiveLoadMetrics` — Cognitive load metrics after reduction
<a id="member-redundantpairsfound"></a>
- `redundantPairsFound: number` — Number of redundant entity pairs detected

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md) · [`AgentRole`](AgentRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2246`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2246)

<!-- END GENERATED -->
