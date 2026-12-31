[MemoryJS Reference](../../index.md) / [utils](index.md) / validateArrayWithSchema

# validateArrayWithSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:860`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L860)

**Usage**

```ts
validateArrayWithSchema(items, schema, errorMessage)
```

Validates an array of items against a schema. Returns detailed information about which items failed validation.

## Import

```ts
import { validateArrayWithSchema } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array of items to validate
- **Param:** schema - Schema for individual items: any object with a Zod-style `safeParse` method
- **Param:** errorMessage - Custom error message prefix
- **Returns:** Array of validated items

## TypeScript Signatures

```ts
function validateArrayWithSchema<T>(items: unknown[], schema: SafeParseSchema<T>, errorMessage?: string): T[]
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L860`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L860)

<!-- END GENERATED -->
