[MemoryJS Reference](../../index.md) / [utils](index.md) / formatZodErrors

# formatZodErrors

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:771`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L771)

**Usage**

```ts
formatZodErrors(error)
```

Formats the issues of a failed parse into human-readable strings.

## Import

```ts
import { formatZodErrors } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** error - Zod error object, or any object with an `issues` array
- **Returns:** Array of formatted error messages

### TypeScript signatures

```ts
function formatZodErrors(error: SafeParseFailure): string[]
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L771`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L771)

<!-- END GENERATED -->
