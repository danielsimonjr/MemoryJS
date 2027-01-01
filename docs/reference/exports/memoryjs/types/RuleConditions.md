[MemoryJS Reference](../../index.md) / [types](index.md) / RuleConditions

# RuleConditions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2293`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2293)

**Usage**

```ts
interface RuleConditions
```

Conditions for rule evaluation.

## Import

```ts
import type { RuleConditions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RuleConditions
```

## Public Members

<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum confidence score (0-1)
<a id="member-minconfirmations"></a>
- `minConfirmations?: number` — Minimum confirmation count
<a id="member-minaccesscount"></a>
- `minAccessCount?: number` — Minimum access count
<a id="member-memorytype"></a>
- `memoryType?: "coverage" | "decision" | "episodic" | "exclusion" | "failure" | "heuristic" | "instruction_set" | "knowledge_revision" | "knowledge_snapshot" | "learning_trace" | "navigation_node" | "plan" | "pro...` — Memory type filter
<a id="member-entitytype"></a>
- `entityType?: string` — Entity type filter
<a id="member-minagehours"></a>
- `minAgeHours?: number` — Minimum age in hours
<a id="member-useand"></a>
- `useAnd?: boolean` — Use AND logic (default: true)

## Examples

**In[1]:=**
```ts
const conditions: RuleConditions = {
  minConfidence: 0.8,
  minConfirmations: 2,
  memoryType: 'working',
  useAnd: true,
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2293`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2293)

<!-- END GENERATED -->
