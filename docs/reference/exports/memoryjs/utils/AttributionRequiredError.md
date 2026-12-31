[MemoryJS Reference](../../index.md) / [utils](index.md) / AttributionRequiredError

# AttributionRequiredError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:330`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L330)

**Usage**

```ts
new AttributionRequiredError(operation)
```

Error thrown when a write through `CollaborationAuditEnforcer` is attempted without an `agentId` while `MEMORY_AUDIT_ATTRIBUTION_REQUIRED=true` (η.5.5.d). Strict-attribution mode forces every mutation to name the agent that made it, so audit trails can never be silently anonymous.

## Import

```ts
import { AttributionRequiredError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AttributionRequiredError
new AttributionRequiredError(operation: string): AttributionRequiredError
```

## Public Members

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

[`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ErrorOptions`](ErrorOptions.md) · [`ExportError`](ExportError.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L330`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L330)

<!-- END GENERATED -->
