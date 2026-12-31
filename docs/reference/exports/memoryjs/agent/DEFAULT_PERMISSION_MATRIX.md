[MemoryJS Reference](../../index.md) / [agent](index.md) / DEFAULT_PERMISSION_MATRIX

# DEFAULT_PERMISSION_MATRIX

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/agent/rbac/PermissionMatrix.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L31)

**Usage**

```ts
DEFAULT_PERMISSION_MATRIX
```

Default permission grants. Owner has every permission; admin can read/write/delete but not manage (manage = grant other agents the same role); writer can read+write; reader is read-only.

## Import

```ts
import { DEFAULT_PERMISSION_MATRIX } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const DEFAULT_PERMISSION_MATRIX: PermissionMatrix
```

## See Also

[`PermissionMatrix`](PermissionMatrix.md) · [`PermissionMatrixRow`](PermissionMatrixRow.md) · [`permissionsForRole`](permissionsForRole.md) · [`ResourcePermissionOverrides`](ResourcePermissionOverrides.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/PermissionMatrix.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L31)

<!-- END GENERATED -->
