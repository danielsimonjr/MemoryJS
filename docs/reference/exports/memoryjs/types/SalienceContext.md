[MemoryJS Reference](../../index.md) / [types](index.md) / SalienceContext

# SalienceContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:823`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L823)

**Usage**

```ts
interface SalienceContext
```

Context for salience calculation.

## Import

```ts
import type { SalienceContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SalienceContext
```

## Public Members

<a id="member-currenttask"></a>
- `currentTask?: string` — Current task identifier
<a id="member-currentsession"></a>
- `currentSession?: string` — Current session identifier
<a id="member-recententities"></a>
- `recentEntities?: string[]` — Recently accessed entity names
<a id="member-querytext"></a>
- `queryText?: string` — Query text for relevance matching
<a id="member-userintent"></a>
- `userIntent?: string` — Inferred user intent
<a id="member-temporalfocus"></a>
- `temporalFocus?: TemporalFocus` — Temporal focus for scoring
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Custom context fields

## Examples

**In[1]:=**
```ts
const context: SalienceContext = {
  currentTask: 'travel_booking',
  currentSession: 'session_123',
  queryText: 'hotel preferences',
  temporalFocus: 'recent',
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L823`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L823)

<!-- END GENERATED -->
