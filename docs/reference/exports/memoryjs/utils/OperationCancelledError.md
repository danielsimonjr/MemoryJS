[MemoryJS Reference](../../index.md) / [utils](index.md) / OperationCancelledError

# OperationCancelledError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:476`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L476)

**Usage**

```ts
new OperationCancelledError(operation?)
```

Phase 9B: Error thrown when an operation is cancelled via AbortSignal.

## Import

```ts
import { OperationCancelledError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class OperationCancelledError
new OperationCancelledError(operation?: string): OperationCancelledError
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

## Examples

**In[1]:=**
```ts
const controller = new AbortController();
try {
  await manager.createEntities(entities, { signal: controller.signal });
} catch (error) {
  if (error instanceof OperationCancelledError) {
    console.log('Operation was cancelled');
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
- Source [`src/utils/errors.ts#L476`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L476)

<!-- END GENERATED -->
