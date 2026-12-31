[MemoryJS Reference](../../index.md) / [types](index.md) / DecayResult

# DecayResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:971`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L971)

**Usage**

```ts
interface DecayResult
```

Result of batch decay operation.

## Import

```ts
import type { DecayResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DecayResult
```

## Public Members

<a id="member-entitiesprocessed"></a>
- `entitiesProcessed: number` — Number of entities processed
<a id="member-averagedecay"></a>
- `averageDecay: number` — Average decay factor (0-1, higher = more decay)
<a id="member-memoriesatrisk"></a>
- `memoriesAtRisk: number` — Memories below warning threshold but not forgotten
<a id="member-processingtimems"></a>
- `processingTimeMs: number` — Processing time in milliseconds

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L971`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L971)

<!-- END GENERATED -->
