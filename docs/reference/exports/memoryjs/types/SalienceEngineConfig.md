[MemoryJS Reference](../../index.md) / [types](index.md) / SalienceEngineConfig

# SalienceEngineConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L60)

**Usage**

```ts
interface SalienceEngineConfig
```

Configuration options for SalienceEngine. All weights should sum to ~1.0 for normalized scores.

## Import

```ts
import type { SalienceEngineConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SalienceEngineConfig
```

## Public Members

<a id="member-importanceweight"></a>
- `importanceWeight?: number` — Weight for base importance (default: 0.25)
<a id="member-recencyweight"></a>
- `recencyWeight?: number` — Weight for recency boost (default: 0.25)
<a id="member-frequencyweight"></a>
- `frequencyWeight?: number` — Weight for frequency boost (default: 0.2)
<a id="member-contextweight"></a>
- `contextWeight?: number` — Weight for context relevance (default: 0.2)
<a id="member-noveltyweight"></a>
- `noveltyWeight?: number` — Weight for novelty bonus (default: 0.1)
<a id="member-recencydecayhours"></a>
- `recencyDecayHours?: number` — Recency decay hours (default: 24)
<a id="member-sessionboostfactor"></a>
- `sessionBoostFactor?: number` — Boost factor for session match (default: 1.0)
<a id="member-recententityboostfactor"></a>
- `recentEntityBoostFactor?: number` — Boost factor for recent entities (default: 0.7)
<a id="member-usesemanticsimilarity"></a>
- `useSemanticSimilarity?: boolean` — Enable TF-IDF similarity for task/query matching (default: true)
<a id="member-uniquenessthreshold"></a>
- `uniquenessThreshold?: number` — Threshold for observation uniqueness (default: 0.5)
<a id="member-freshnessweight"></a>
- `freshnessWeight?: number` — Weight given to freshness penalty when scoring salience (default: 0.15). A higher value makes stale/expired entities rank lower. The freshness factor is subtracted from the final score proportionally.
<a id="member-connectivityweight"></a>
- `connectivityWeight?: number` — Weight for graph connectivity boost (default: 0 = disabled). The connectivity signal is an entity's relation degree normalized by the maximum degree in the graph, in [0, 1]. With the default weight of 0 the signal is never computed and scores are unchanged.

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L60)

<!-- END GENERATED -->
