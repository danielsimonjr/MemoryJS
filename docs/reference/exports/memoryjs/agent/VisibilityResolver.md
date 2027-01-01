[MemoryJS Reference](../../index.md) / [agent](index.md) / VisibilityResolver

# VisibilityResolver

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/VisibilityResolver.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/VisibilityResolver.ts#L39)

**Usage**

```ts
new VisibilityResolver()
```

Determines whether a requesting agent may access a given memory.

## Import

```ts
import { VisibilityResolver } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class VisibilityResolver
new VisibilityResolver(): VisibilityResolver
```

## Public Members

<a id="member-canaccess"></a>
- `canAccess(memory: AgentEntity, requestingAgentId: string, requestingMeta: AgentMetadata | undefined, ownerMeta: AgentMetadata | undefined, now?: string): boolean` — Evaluate whether `requestingAgentId` can access `memory`.

## Examples

**In[1]:=**
```ts
const resolver = new VisibilityResolver();
const allowed = resolver.canAccess(memory, 'agent_b', agentBMeta, ownerMeta);
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/VisibilityResolver.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/VisibilityResolver.ts#L39)

<!-- END GENERATED -->
