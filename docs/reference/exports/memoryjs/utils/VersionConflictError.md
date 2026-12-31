[MemoryJS Reference](../../index.md) / [utils](index.md) / VersionConflictError

# VersionConflictError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:367`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errors.ts#L367)

**Usage**

```ts
new VersionConflictError(entityName, expected, actual, conflictingAgentId)
```

Error thrown when an optimistic-concurrency-controlled update fails because the live entity's `version` field doesn't match the caller-supplied `expectedVersion` (η.5.5.c).

## Import

```ts
import { VersionConflictError } from '@danielsimonjr/memoryjs';
```

## Details

- This is the canonical 409 Conflict signal in collaborative scenarios — the η.4.2 REST API translates it to HTTP 409. Callers should refetch the latest entity, reconcile their changes, and retry.

## TypeScript Signatures

```ts
class VersionConflictError
new VersionConflictError(entityName: string, expected: number, actual: number, conflictingAgentId?: string): VersionConflictError
```

## Public Members

<a id="member-entityname"></a>
- `readonly entityName: string` — *Unverified: no doc comment*
<a id="member-expected"></a>
- `readonly expected: number` — *Unverified: no doc comment*
<a id="member-actual"></a>
- `readonly actual: number` — *Unverified: no doc comment*
<a id="member-conflictingagentid"></a>
- `readonly conflictingAgentId?: string` — *Unverified: no doc comment*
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
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## Examples

**In[1]:=**
```ts
try {
  await manager.updateEntity('Alice', { importance: 9 }, { expectedVersion: 3 });
} catch (e) {
  if (e instanceof VersionConflictError) {
    console.log(`Conflict: expected v${e.expected}, found v${e.actual}`);
  }
}
```
*Not executed during generation.*

## See Also

[`AttributionRequiredError`](AttributionRequiredError.md) · [`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ErrorOptions`](ErrorOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L367`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errors.ts#L367)

<!-- END GENERATED -->
