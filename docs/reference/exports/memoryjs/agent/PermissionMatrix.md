[MemoryJS Reference](../../index.md) / [agent](index.md) / PermissionMatrix

# PermissionMatrix

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/rbac/PermissionMatrix.ts:18`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/PermissionMatrix.ts#L18)

**Usage**

```ts
type PermissionMatrix
```

Mapping from role to permissions. Keys are roles; values are sets.

## Import

```ts
import type { PermissionMatrix } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type PermissionMatrix = ReadonlyMap<Role, PermissionMatrixRow>;
```

## See Also

[`DEFAULT_PERMISSION_MATRIX`](DEFAULT_PERMISSION_MATRIX.md) · [`PermissionMatrixRow`](PermissionMatrixRow.md) · [`permissionsForRole`](permissionsForRole.md) · [`ResourcePermissionOverrides`](ResourcePermissionOverrides.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/PermissionMatrix.ts#L18`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/rbac/PermissionMatrix.ts#L18)

<!-- END GENERATED -->
