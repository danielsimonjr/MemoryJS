[MemoryJS Reference](../../index.md) / [types](index.md) / CognitiveLoadMetrics

# CognitiveLoadMetrics

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2228`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2228)

**Usage**

```ts
interface CognitiveLoadMetrics
```

Metrics measuring cognitive load of a set of agent memories.

## Import

```ts
import type { CognitiveLoadMetrics } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CognitiveLoadMetrics
```

## Public Members

<a id="member-tokencount"></a>
- `tokenCount: number` — Total estimated token count across all memories
<a id="member-tokendensity"></a>
- `tokenDensity: number` — Average tokens per memory
<a id="member-redundancyratio"></a>
- `redundancyRatio: number` — Ratio of redundant observations (0-1, lower is better)
<a id="member-diversityscore"></a>
- `diversityScore: number` — Diversity score across observations (0-1, higher is better)
<a id="member-loadscore"></a>
- `loadScore: number` — Composite load score (0-1, higher = more overloaded)
<a id="member-exceedsthreshold"></a>
- `exceedsThreshold: boolean` — Whether the load score exceeds the configured threshold

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2228`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2228)

<!-- END GENERATED -->
