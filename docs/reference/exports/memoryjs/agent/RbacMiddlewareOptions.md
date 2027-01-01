[MemoryJS Reference](../../index.md) / [agent](index.md) / RbacMiddlewareOptions

# RbacMiddlewareOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/rbac/RbacMiddleware.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacMiddleware.ts#L29)

**Usage**

```ts
interface RbacMiddlewareOptions
```

Options for RbacMiddleware.

## Import

```ts
import type { RbacMiddlewareOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RbacMiddlewareOptions
```

## Public Members

<a id="member-matrix"></a>
- `matrix?: PermissionMatrix` — Custom matrix; defaults to `DEFAULT_PERMISSION_MATRIX`.
<a id="member-overrides"></a>
- `overrides?: ResourcePermissionOverrides` — Per-resource-type overrides layered on top of `matrix`.
<a id="member-defaultrole"></a>
- `defaultRole?: string` — Default role granted to agents with NO assignments. When the key is omitted, unregistered agents are denied. Set an explicit role to opt in to fallback permissions. There is no env var for this — configure it here (a `MEMORY_RBAC_DEFAULT_ROLE` env var was once referenced in docs but never existed).

## See Also

[`RbacMiddleware`](RbacMiddleware.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RbacMiddleware.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacMiddleware.ts#L29)

<!-- END GENERATED -->
