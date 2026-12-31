[MemoryJS Reference](../../index.md) / [agent](index.md) / PermissionMatrix

# PermissionMatrix

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/rbac/PermissionMatrix.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L18)

**Usage**

```ts
type PermissionMatrix
```

Mapping from role to permissions. Keys are roles; values are sets.

## Import

```ts
import type { PermissionMatrix } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type PermissionMatrix = ReadonlyMap<Role, PermissionMatrixRow>;
```

## See Also

[`DEFAULT_PERMISSION_MATRIX`](DEFAULT_PERMISSION_MATRIX.md) · [`PermissionMatrixRow`](PermissionMatrixRow.md) · [`permissionsForRole`](permissionsForRole.md) · [`ResourcePermissionOverrides`](ResourcePermissionOverrides.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/PermissionMatrix.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L18)

<!-- END GENERATED -->
