[MemoryJS Reference](../../index.md) / [agent](index.md) / CollaborationAuditEnforcer

# CollaborationAuditEnforcer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/collaboration/CollaborationAuditEnforcer.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/collaboration/CollaborationAuditEnforcer.ts#L46)

**Usage**

```ts
new CollaborationAuditEnforcer(entityManager, auditLog, options?)
```

Wraps `EntityManager` mutations so that each one carries an `agentId`.

## Import

```ts
import { CollaborationAuditEnforcer } from '@danielsimonjr/memoryjs';
```

## Details

- Each successful mutation appends an entry to the `AuditLog`. The mode sets the result of a missing `agentId`: `strict` throws, the other mode substitutes a value.

### TypeScript signatures

```ts
class CollaborationAuditEnforcer
new CollaborationAuditEnforcer(entityManager: EntityManager, auditLog: AuditLog, options?: CollaborationAuditEnforcerOptions): CollaborationAuditEnforcer
```

## Public Members

<a id="member-createentities"></a>
- `createEntities(entities: Array<Omit<Entity, 'createdAt' | 'lastModified'>>, agentId: string | undefined): Promise<Entity[]>` — Create entities and append a `create` audit entry per entity. In strict mode, an empty/undefined `agentId` throws.
<a id="member-updateentity"></a>
- `updateEntity(name: string, updates: Partial<Entity>, agentId: string | undefined, options?: { expectedVersion?: number; }): Promise<Entity>` — Update one entity and append an `update` audit entry capturing before/after state. Forwards optional `expectedVersion` (η.5.5.c) to the underlying `updateEntity` for OCC composition.
<a id="member-deleteentities"></a>
- `deleteEntities(names: string[], agentId: string | undefined): Promise<void>` — Delete entities and append a `delete` audit entry per entity. Reads the pre-delete snapshot for each to populate `before`.

## See Also

[`AttributionMode`](AttributionMode.md) · [`CollaborationAuditEnforcerOptions`](CollaborationAuditEnforcerOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/collaboration/CollaborationAuditEnforcer.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/collaboration/CollaborationAuditEnforcer.ts#L46)

<!-- END GENERATED -->
