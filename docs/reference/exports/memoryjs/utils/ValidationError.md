[MemoryJS Reference](../../index.md) / [utils](index.md) / ValidationError

# ValidationError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:154`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L154)

**Usage**

```ts
new ValidationError(message, errors)
```

Error thrown when validation fails.

## Import

```ts
import { ValidationError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ValidationError
new ValidationError(message: string, errors: string[]): ValidationError
```

## Public Members

<a id="member-errors"></a>
- `readonly errors: string[]` — *Unverified: no doc comment*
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

[`AttributionRequiredError`](AttributionRequiredError.md) · [`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ErrorOptions`](ErrorOptions.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L154`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L154)

<!-- END GENERATED -->
