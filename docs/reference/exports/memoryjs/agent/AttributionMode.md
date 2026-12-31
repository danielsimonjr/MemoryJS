[MemoryJS Reference](../../index.md) / [agent](index.md) / AttributionMode

# AttributionMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/collaboration/CollaborationAuditEnforcer.ts:28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/collaboration/CollaborationAuditEnforcer.ts#L28)

**Usage**

```ts
type AttributionMode
```

Mode controls whether missing agentId is rejected or auto-substituted.

## Import

```ts
import type { AttributionMode } from '@danielsimonjr/memoryjs';
```

## Details

- `strict` — throw `AttributionRequiredError` on any mutation without `agentId`. - `lenient` — accept calls without agentId (audit entries omit the field).   Useful for back-compat wrapping around legacy callers.

## TypeScript Signatures

```ts
type AttributionMode = 'strict' | 'lenient';
```

## See Also

[`CollaborationAuditEnforcer`](CollaborationAuditEnforcer.md) · [`CollaborationAuditEnforcerOptions`](CollaborationAuditEnforcerOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/collaboration/CollaborationAuditEnforcer.ts#L28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/collaboration/CollaborationAuditEnforcer.ts#L28)

<!-- END GENERATED -->
