[MemoryJS Reference](../../index.md) / [agent](index.md) / createCustomProfile

# createCustomProfile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/RoleProfiles.ts:215`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RoleProfiles.ts#L215)

**Usage**

```ts
createCustomProfile(base, overrides)
```

Create a custom role profile by merging overrides onto a base profile.

## Import

```ts
import { createCustomProfile } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** base - Base role to start from
- **Param:** overrides - Partial overrides for salience and context configs
- **Returns:** A new RoleProfile (not registered in the built-in registry)

### TypeScript signatures

```ts
function createCustomProfile(base: AgentRole, overrides: { label?: string; salienceConfig?: Partial<SalienceEngineConfig>; contextConfig?: Partial<ContextWindowManagerConfig>; }): RoleProfile
```

## Examples

**In[1]:=**
```ts
const custom = createCustomProfile('researcher', {
  salienceConfig: { noveltyWeight: 0.5 },
});
```
*Not executed during generation.*

## See Also

[`getRoleProfile`](getRoleProfile.md) · [`listRoleProfiles`](listRoleProfiles.md) · [`resolveRoleProfile`](resolveRoleProfile.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RoleProfiles.ts#L215`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RoleProfiles.ts#L215)

<!-- END GENERATED -->
