[MemoryJS Reference](../../index.md) / [utils](index.md) / validateWithSchema

# validateWithSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:808`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L808)

**Usage**

```ts
validateWithSchema(data, schema, errorMessage?)
```

Validates data against a schema and returns the typed result. Throws ValidationError with formatted error messages on failure.

## Import

```ts
import { validateWithSchema } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** data - The data to validate
- **Param:** schema - The schema to validate against: any object with a Zod-style `safeParse` method
- **Param:** errorMessage - Custom error message prefix (default: 'Validation failed')
- **Returns:** The validated and typed data
- **Throws:** ValidationError if validation fails

### TypeScript signatures

```ts
function validateWithSchema<T>(data: unknown, schema: SafeParseSchema<T>, errorMessage?: string): T
```

## Examples

**In[1]:=**
```ts
const entities = validateWithSchema(
  input,
  BatchCreateEntitiesSchema,
  'Invalid entity data'
);
```
*Not executed during generation.*

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L808`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L808)

<!-- END GENERATED -->
