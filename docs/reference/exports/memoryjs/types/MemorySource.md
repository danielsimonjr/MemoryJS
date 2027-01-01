[MemoryJS Reference](../../index.md) / [types](index.md) / MemorySource

# MemorySource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:431`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L431)

**Usage**

```ts
interface MemorySource
```

Provenance tracking for memory origin.

## Import

```ts
import type { MemorySource } from '@danielsimonjr/memoryjs';
```

## Details

- Tracks the complete lineage of a memory:
- Which agent created it
- When it was created
- How it was acquired
- How reliable it is
- What it was derived from (if consolidated)

### TypeScript signatures

```ts
interface MemorySource
```

## Public Members

<a id="member-agentid"></a>
- `agentId: string` — ID of the agent that created this memory
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when memory was created
<a id="member-method"></a>
- `method: MemoryAcquisitionMethod` — How the memory was acquired
<a id="member-reliability"></a>
- `reliability: number` — Trust/reliability score (0.0-1.0)
<a id="member-trustlevel"></a>
- `trustLevel?: TrustLevel` — Categorical trust label (Phase 2 Sprint 6). Optional — when absent, `inferTrustLevel(source)` backfills from `method` + `reliability`. Set explicitly to override the inferred default (e.g. user-authored memories explicitly marked `'ground-truth'`).
<a id="member-originalentityid"></a>
- `originalEntityId?: string` — Original entity ID if consolidated from another memory

## Examples

**In[1]:=**
```ts
const source: MemorySource = {
  agentId: 'travel_assistant',
  timestamp: '2024-01-15T10:30:00Z',
  method: 'observed',
  reliability: 0.95
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L431`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L431)

<!-- END GENERATED -->
