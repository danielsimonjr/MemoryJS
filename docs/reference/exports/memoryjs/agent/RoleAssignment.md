[MemoryJS Reference](../../index.md) / [agent](index.md) / RoleAssignment

# RoleAssignment

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/rbac/RbacTypes.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacTypes.ts#L34)

**Usage**

```ts
interface RoleAssignment
```

Single role grant for one agent. Optional `resourceType` narrows the grant to only that type (omit to apply to all resource types). Optional `scope` narrows by entity name or namespace prefix.

## Import

```ts
import type { RoleAssignment } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RoleAssignment
```

## Public Members

<a id="member-agentid"></a>
- `agentId: string` — ID of the agent this assignment applies to.
<a id="member-role"></a>
- `role: Role` — Granted role.
<a id="member-resourcetype"></a>
- `resourceType?: ResourceType` — Resource type the role grants access to. When omitted, grant applies across all resource types.
<a id="member-scope"></a>
- `scope?: string` — Optional scope. When set, the grant applies to the exact resource name or slash-delimited descendants (for example, `project-x/member-a`). Empty / omitted ⇒ no scope restriction.
<a id="member-validfrom"></a>
- `validFrom?: string` — ISO 8601 — when the assignment becomes active. Absent ⇒ active now.
<a id="member-validuntil"></a>
- `validUntil?: string` — ISO 8601 — when the assignment expires. Absent ⇒ no expiry.
<a id="member-notes"></a>
- `notes?: string` — Free-form notes (e.g. "granted by ticket #12345").

## See Also

[`Permission`](Permission.md) · [`RbacPolicy`](RbacPolicy.md) · [`ResourceType`](ResourceType.md) · [`Role`](Role.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RbacTypes.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacTypes.ts#L34)

<!-- END GENERATED -->
