[MemoryJS Reference](../../index.md) / [agent](index.md) / CollaborationAuditEnforcerOptions

# CollaborationAuditEnforcerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/collaboration/CollaborationAuditEnforcer.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/collaboration/CollaborationAuditEnforcer.ts#L31)

**Usage**

```ts
interface CollaborationAuditEnforcerOptions
```

Constructor options.

## Import

```ts
import type { CollaborationAuditEnforcerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CollaborationAuditEnforcerOptions
```

## Public Members

<a id="member-mode"></a>
- `mode?: AttributionMode` — `strict` (default) throws on missing agentId. `ManagerContext` does not construct this enforcer and does not read `MEMORY_AUDIT_ATTRIBUTION_REQUIRED`; pass `mode` in code.

## See Also

[`AttributionMode`](AttributionMode.md) · [`CollaborationAuditEnforcer`](CollaborationAuditEnforcer.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/collaboration/CollaborationAuditEnforcer.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/collaboration/CollaborationAuditEnforcer.ts#L31)

<!-- END GENERATED -->
