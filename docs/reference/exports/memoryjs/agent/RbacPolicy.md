[MemoryJS Reference](../../index.md) / [agent](index.md) / RbacPolicy

# RbacPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/rbac/RbacTypes.ts:62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/RbacTypes.ts#L62)

**Usage**

```ts
interface RbacPolicy
```

RBAC policy contract. `RbacMiddleware` implements this; consumers can also drop in their own policy if the default matrix is insufficient.

## Import

```ts
import type { RbacPolicy } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RbacPolicy
```

## Public Members

<a id="member-checkpermission"></a>
- `checkPermission(agentId: string, action: Permission, resourceType: ResourceType, resourceName?: string, now?: string): boolean` — Decide whether `agentId` can perform `action` against `resourceType` for the named resource. Returns `true` to grant access.  Implementations should fail-safe: when a question can't be answered (no assignment, missing config), return `false`.

## See Also

[`Permission`](Permission.md) · [`ResourceType`](ResourceType.md) · [`Role`](Role.md) · [`RoleAssignment`](RoleAssignment.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RbacTypes.ts#L62`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/RbacTypes.ts#L62)

<!-- END GENERATED -->
