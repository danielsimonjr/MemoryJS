[MemoryJS Reference](../../index.md) / [agent](index.md) / resolveRoleProfile

# resolveRoleProfile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/RoleProfiles.ts:189`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RoleProfiles.ts#L189)

**Usage**

```ts
resolveRoleProfile(agentType)
```

Resolve a role profile from an AgentType.

## Import

```ts
import { resolveRoleProfile } from '@danielsimonjr/memoryjs';
```

## Details

- Maps AgentType values to the closest matching AgentRole: - 'llm'    → 'researcher' (broad knowledge emphasis) - 'tool'   → 'executor' (task execution focus) - 'human'  → 'reviewer' (review and verification focus) - 'system' → 'planner' (strategic planning focus) - 'default'→ 'default' (balanced)
- **Param:** agentType - AgentType to resolve
- **Returns:** The matching RoleProfile

## TypeScript Signatures

```ts
function resolveRoleProfile(agentType: AgentType): RoleProfile
```

## See Also

[`createCustomProfile`](createCustomProfile.md) · [`getRoleProfile`](getRoleProfile.md) · [`listRoleProfiles`](listRoleProfiles.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RoleProfiles.ts#L189`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RoleProfiles.ts#L189)

<!-- END GENERATED -->
