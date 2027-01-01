[MemoryJS Reference](../../index.md) / [agent](index.md) / getRoleProfile

# getRoleProfile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/RoleProfiles.ts:163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RoleProfiles.ts#L163)

**Usage**

```ts
getRoleProfile(role)
```

Get a built-in role profile by role name.

## Import

```ts
import { getRoleProfile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** role - Role identifier
- **Returns:** The matching RoleProfile

### TypeScript signatures

```ts
function getRoleProfile(role: AgentRole): RoleProfile
```

## Examples

**In[1]:=**
```ts
const profile = getRoleProfile('planner');
console.log(profile.salienceConfig.importanceWeight); // 0.35
```
*Not executed during generation.*

## See Also

[`createCustomProfile`](createCustomProfile.md) · [`listRoleProfiles`](listRoleProfiles.md) · [`resolveRoleProfile`](resolveRoleProfile.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RoleProfiles.ts#L163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RoleProfiles.ts#L163)

<!-- END GENERATED -->
