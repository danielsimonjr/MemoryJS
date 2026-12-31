[MemoryJS Reference](../../index.md) / [types](index.md) / AgentObservation

# AgentObservation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:590`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L590)

**Usage**

```ts
interface AgentObservation
```

Extended observation with confidence, temporal validity, and provenance.

## Import

```ts
import type { AgentObservation } from '@danielsimonjr/memoryjs';
```

## Details

- Agent observations go beyond simple strings to include:
- Confidence scoring for belief strength
- Confirmation counting for verification tracking
- Contradiction references for conflicting information
- Temporal scoping for time-bounded facts
- Source provenance for audit trails
- Consolidation metadata for summarization tracking

### TypeScript signatures

```ts
interface AgentObservation
```

## Public Members

<a id="member-content"></a>
- `content: string` — The observation content text
<a id="member-confidence"></a>
- `confidence: number` — Certainty level (0.0-1.0)
<a id="member-confirmationcount"></a>
- `confirmationCount: number` — Number of times this observation was confirmed
<a id="member-contradictedby"></a>
- `contradictedBy?: string[]` — IDs of observations that contradict this one
<a id="member-observedat"></a>
- `observedAt: string` — ISO 8601 timestamp when this was learned
<a id="member-validfrom"></a>
- `validFrom?: string` — ISO 8601 timestamp when this fact becomes valid
<a id="member-validuntil"></a>
- `validUntil?: string` — ISO 8601 timestamp when this fact expires
<a id="member-source"></a>
- `source: ObservationSource` — Provenance information
<a id="member-consolidatedfrom"></a>
- `consolidatedFrom?: string[]` — IDs of observations this was summarized from
<a id="member-abstractionlevel"></a>
- `abstractionLevel: number` — Abstraction depth: 0=raw, 1=summarized, 2=generalized

## Examples

**In[1]:=**
```ts
const observation: AgentObservation = {
  content: 'User prefers budget travel under $100/night',
  confidence: 0.95,
  confirmationCount: 3,
  observedAt: '2024-01-15T10:30:00Z',
  source: { type: 'user_input', sessionId: 'session_123' },
  abstractionLevel: 0
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentRole`](AgentRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L590`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L590)

<!-- END GENERATED -->
