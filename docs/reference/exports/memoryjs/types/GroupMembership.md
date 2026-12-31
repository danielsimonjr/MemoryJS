[MemoryJS Reference](../../index.md) / [types](index.md) / GroupMembership

# GroupMembership

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2483`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2483)

**Usage**

```ts
interface GroupMembership
```

Group membership for an agent, used by VisibilityResolver for org/team access control.

## Import

```ts
import type { GroupMembership } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GroupMembership
```

## Public Members

<a id="member-org"></a>
- `org?: string` — Organisation the agent belongs to
<a id="member-teams"></a>
- `teams?: string[]` — Teams the agent is a member of

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2483`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2483)

<!-- END GENERATED -->
