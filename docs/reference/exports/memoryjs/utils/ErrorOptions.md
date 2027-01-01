[MemoryJS Reference](../../index.md) / [utils](index.md) / ErrorOptions

# ErrorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/errors.ts:48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L48)

**Usage**

```ts
interface ErrorOptions
```

Optional details for a `KnowledgeGraphError`: context, suggestions and the cause.

## Import

```ts
import type { ErrorOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ErrorOptions
```

## Public Members

<a id="member-context"></a>
- `context?: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-suggestions"></a>
- `suggestions?: string[]` — *Unverified: no doc comment*
<a id="member-cause"></a>
- `cause?: Error` — *Unverified: no doc comment*

## See Also

[`AttributionRequiredError`](AttributionRequiredError.md) · [`CycleDetectedError`](CycleDetectedError.md) · [`DuplicateEntityError`](DuplicateEntityError.md) · [`EntityNotFoundError`](EntityNotFoundError.md) · [`ErrorCode`](ErrorCode.md) · [`ExportError`](ExportError.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errors.ts#L48`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errors.ts#L48)

<!-- END GENERATED -->
