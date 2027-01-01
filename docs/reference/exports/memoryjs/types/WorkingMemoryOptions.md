[MemoryJS Reference](../../index.md) / [types](index.md) / WorkingMemoryOptions

# WorkingMemoryOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:907`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L907)

**Usage**

```ts
interface WorkingMemoryOptions
```

Options for creating working memory.

## Import

```ts
import type { WorkingMemoryOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WorkingMemoryOptions
```

## Public Members

<a id="member-ttlhours"></a>
- `ttlHours?: number` — TTL in hours (default: 24)
<a id="member-autopromote"></a>
- `autoPromote?: boolean` — Enable auto-promotion when thresholds met
<a id="member-taskid"></a>
- `taskId?: string` — Associated task ID
<a id="member-importance"></a>
- `importance?: number` — Initial importance (0-10)
<a id="member-confidence"></a>
- `confidence?: number` — Initial confidence (0-1)
<a id="member-entitytype"></a>
- `entityType?: string` — Entity type (default: 'working_memory')
<a id="member-visibility"></a>
- `visibility?: MemoryVisibility` — Visibility for multi-agent scenarios
<a id="member-agentid"></a>
- `agentId?: string` — Agent ID for multi-agent scenarios

## Examples

**In[1]:=**
```ts
const options: WorkingMemoryOptions = {
  ttlHours: 48,
  taskId: 'trip_planning',
  importance: 7,
  confidence: 0.9,
};
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L907`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L907)

<!-- END GENERATED -->
