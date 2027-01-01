[MemoryJS Reference](../../index.md) / [agent](index.md) / permissionsForRole

# permissionsForRole

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/rbac/PermissionMatrix.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L46)

**Usage**

```ts
permissionsForRole(role, resourceType, matrix?, overrides?)
```

Look up granted permissions for a role, applying any per-resource overrides. Returns the empty set when the role is unknown — fail-safe default for free-form caller-defined roles that have no matrix entry.

## Import

```ts
import { permissionsForRole } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function permissionsForRole(role: Role, resourceType: ResourceType, matrix?: PermissionMatrix, overrides?: ResourcePermissionOverrides): PermissionMatrixRow
```

## See Also

[`DEFAULT_PERMISSION_MATRIX`](DEFAULT_PERMISSION_MATRIX.md) · [`PermissionMatrix`](PermissionMatrix.md) · [`PermissionMatrixRow`](PermissionMatrixRow.md) · [`ResourcePermissionOverrides`](ResourcePermissionOverrides.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/PermissionMatrix.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L46)

<!-- END GENERATED -->
