[MemoryJS Reference](../../index.md) / [agent](index.md) / RbacMiddleware

# RbacMiddleware

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/rbac/RbacMiddleware.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacMiddleware.ts#L51)

**Usage**

```ts
new RbacMiddleware(store, options?)
```

RBAC policy that grants or denies an action from the role assignments of the agent and the permission matrix.

## Import

```ts
import { RbacMiddleware } from '@danielsimonjr/memoryjs';
```

## Details

- Denies the action when no assignment grants it.

### TypeScript signatures

```ts
class RbacMiddleware
new RbacMiddleware(store: RoleAssignmentStore, options?: RbacMiddlewareOptions): RbacMiddleware
```

## Public Members

<a id="member-checkpermission"></a>
- `checkPermission(agentId: string, action: Permission, resourceType: ResourceType, resourceName?: string, now?: string): boolean` — *Unverified: no doc comment*

## See Also

[`RbacMiddlewareOptions`](RbacMiddlewareOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/rbac/RbacMiddleware.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/rbac/RbacMiddleware.ts#L51)

<!-- END GENERATED -->
