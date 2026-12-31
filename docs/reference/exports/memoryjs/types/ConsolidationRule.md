[MemoryJS Reference](../../index.md) / [types](index.md) / ConsolidationRule

# ConsolidationRule

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2329`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2329)

**Usage**

```ts
interface ConsolidationRule
```

Rule for automatic consolidation.

## Import

```ts
import type { ConsolidationRule } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ConsolidationRule
```

## Public Members

<a id="member-name"></a>
- `name: string` — Rule name for identification
<a id="member-trigger"></a>
- `trigger: ConsolidationTrigger` — What triggers this rule
<a id="member-conditions"></a>
- `conditions: RuleConditions` — Conditions that must be met
<a id="member-action"></a>
- `action: ConsolidationAction` — Action to take
<a id="member-enabled"></a>
- `enabled: boolean` — Whether rule is active
<a id="member-priority"></a>
- `priority?: number` — Optional priority (higher = processed first)

## Examples

**In[1]:=**
```ts
const rule: ConsolidationRule = {
  name: 'Promote confirmed memories',
  trigger: 'session_end',
  conditions: {
    minConfidence: 0.8,
    minConfirmations: 2,
    memoryType: 'working',
  },
  action: 'promote_to_episodic',
  enabled: true,
  priority: 10,
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2329`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2329)

<!-- END GENERATED -->
