[MemoryJS Reference](../../index.md) / [types](index.md) / ContextWindowManagerConfig

# ContextWindowManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L99)

**Usage**

```ts
interface ContextWindowManagerConfig
```

Configuration for the context window manager.

## Import

```ts
import type { ContextWindowManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ContextWindowManagerConfig
```

## Public Members

<a id="member-defaultmaxtokens"></a>
- `defaultMaxTokens?: number` — Default maximum tokens (default: 4000)
<a id="member-tokenmultiplier"></a>
- `tokenMultiplier?: number` — Token estimation multiplier (default: 1.3, roughly words to tokens)
<a id="member-reservebuffer"></a>
- `reserveBuffer?: number` — Reserve buffer for system/formatting (default: 100)
<a id="member-maxentitiestoconsider"></a>
- `maxEntitiesToConsider?: number` — Maximum entities to consider (default: 1000)
<a id="member-workingbudgetpct"></a>
- `workingBudgetPct?: number` — Budget percentage for working memory (default: 0.3 = 30%)
<a id="member-episodicbudgetpct"></a>
- `episodicBudgetPct?: number` — Budget percentage for episodic memory (default: 0.3 = 30%)
<a id="member-semanticbudgetpct"></a>
- `semanticBudgetPct?: number` — Budget percentage for semantic memory (default: 0.4 = 40%)
<a id="member-recentsessioncount"></a>
- `recentSessionCount?: number` — Number of recent sessions to include for episodic (default: 3)
<a id="member-diversitythreshold"></a>
- `diversityThreshold?: number` — Similarity threshold for diversity enforcement (default: 0.8)
<a id="member-enforcediversity"></a>
- `enforceDiversity?: boolean` — Enable diversity enforcement (default: true)
<a id="member-maxevictionlines"></a>
- `maxEvictionLines?: number` — Maximum `[evicted]` lines appended by wakeUp / retrieveForContext when an eviction index is set (default: 5)

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L99)

<!-- END GENERATED -->
