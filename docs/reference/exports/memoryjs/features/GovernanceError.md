[MemoryJS Reference](../../index.md) / [features](index.md) / GovernanceError

# GovernanceError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/GovernanceManager.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/GovernanceManager.ts#L33)

**Usage**

```ts
new GovernanceError(operation, entityName, message?)
```

Thrown when a GovernancePolicy blocks an operation.

## Import

```ts
import { GovernanceError } from '@danielsimonjr/memoryjs';
```

## Details

- Raised both by GovernanceTransaction operations and by `EntityManager` mutations when governance hooks are wired (Sec1 enforcement chokepoint — `MEMORY_GOVERNANCE_ENABLED=true`). Always carries code `'POLICY_VIOLATION'` and names the denied entity.

### TypeScript signatures

```ts
class GovernanceError
new GovernanceError(operation: 'create' | 'update' | 'delete', entityName: string, message?: string): GovernanceError
```

## Public Members

<a id="member-operation"></a>
- `readonly operation: "create" | "delete" | "update"` — Which operation was denied.
<a id="member-entityname"></a>
- `readonly entityName: string` — The entity the policy denied.
<a id="member-code"></a>
- `readonly code: string` — *Unverified: no doc comment*
<a id="member-context"></a>
- `readonly context?: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-suggestions"></a>
- `readonly suggestions: string[]` — *Unverified: no doc comment*
<a id="member-getdetailedmessage"></a>
- `getDetailedMessage(): string` — Get a formatted error message with suggestions.
<a id="member-tojson"></a>
- `toJSON(): Record<string, unknown>` — Convert to a plain object for serialization.

## See Also

[`GovernanceActor`](GovernanceActor.md) · [`GovernanceManager`](GovernanceManager.md) · [`GovernanceManagerOptions`](GovernanceManagerOptions.md) · [`GovernanceOperationOptions`](GovernanceOperationOptions.md) · [`GovernancePolicy`](GovernancePolicy.md) · [`GovernanceTransaction`](GovernanceTransaction.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/GovernanceManager.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/GovernanceManager.ts#L33)

<!-- END GENERATED -->
