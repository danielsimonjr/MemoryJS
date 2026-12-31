[MemoryJS Reference](../../index.md) / [utils](index.md) / CycleDetectedError

# CycleDetectedError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/errors.ts:172`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errors.ts#L172)

**Usage**

```ts
new CycleDetectedError(entityName, parentName)
```

Error thrown when a cycle is detected in hierarchies.

## Import

```ts
import { CycleDetectedError } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class CycleDetectedError
new CycleDetectedError(entityName: string, parentName: string): CycleDetectedError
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
<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-stack"></a>
- `stack?: string` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: unknown` — *Unverified: no doc comment*

## See Also

[`AttributionRequiredError`](AttributionRequiredError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ErrorOptions`](ErrorOptions.md) · [`ExportError`](ExportError.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L172`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errors.ts#L172)

<!-- END GENERATED -->
