[MemoryJS Reference](../../index.md) / [agent](index.md) / Role

# Role

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/rbac/RbacTypes.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacTypes.ts#L16)

**Usage**

```ts
type Role
```

Built-in roles. Free-form strings are also accepted by `RoleAssignmentStore` so callers can define domain-specific roles.

## Import

```ts
import type { Role } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type Role = 'reader' | 'writer' | 'admin' | 'owner' | (string & {});
```

## See Also

[`Permission`](Permission.md) · [`RbacPolicy`](RbacPolicy.md) · [`ResourceType`](ResourceType.md) · [`RoleAssignment`](RoleAssignment.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RbacTypes.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacTypes.ts#L16)

<!-- END GENERATED -->
