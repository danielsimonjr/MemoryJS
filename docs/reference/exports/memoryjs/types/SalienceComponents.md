[MemoryJS Reference](../../index.md) / [types](index.md) / SalienceComponents

# SalienceComponents

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:854`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L854)

**Usage**

```ts
interface SalienceComponents
```

Component breakdown of salience score.

## Import

```ts
import type { SalienceComponents } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SalienceComponents
```

## Public Members

<a id="member-baseimportance"></a>
- `baseImportance: number` — Base importance after decay
<a id="member-recencyboost"></a>
- `recencyBoost: number` — Recency contribution
<a id="member-frequencyboost"></a>
- `frequencyBoost: number` — Frequency contribution
<a id="member-contextrelevance"></a>
- `contextRelevance: number` — Context relevance contribution
<a id="member-noveltyboost"></a>
- `noveltyBoost: number` — Novelty contribution
<a id="member-connectivityboost"></a>
- `connectivityBoost?: number` — Graph connectivity contribution (relation degree normalized by max degree). Optional for backwards compatibility; 0 when the connectivity signal is disabled (connectivityWeight = 0).

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L854`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L854)

<!-- END GENERATED -->
