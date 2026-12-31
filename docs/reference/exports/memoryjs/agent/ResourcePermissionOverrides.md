[MemoryJS Reference](../../index.md) / [agent](index.md) / ResourcePermissionOverrides

# ResourcePermissionOverrides

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/rbac/PermissionMatrix.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L21)

**Usage**

```ts
type ResourcePermissionOverrides
```

Per-resource-type override layered on top of the base matrix.

## Import

```ts
import type { ResourcePermissionOverrides } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ResourcePermissionOverrides = ReadonlyMap<
  ResourceType,
  PermissionMatrix
>;
```

## See Also

[`DEFAULT_PERMISSION_MATRIX`](DEFAULT_PERMISSION_MATRIX.md) · [`PermissionMatrix`](PermissionMatrix.md) · [`PermissionMatrixRow`](PermissionMatrixRow.md) · [`permissionsForRole`](permissionsForRole.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/PermissionMatrix.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/PermissionMatrix.ts#L21)

<!-- END GENERATED -->
