[MemoryJS Reference](../../index.md) / [utils](index.md) / validateSafe

# validateSafe

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:839`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L839)

**Usage**

```ts
validateSafe(data, schema)
```

Validates data and returns a result object instead of throwing. Useful when you want to handle validation errors gracefully.

## Import

```ts
import { validateSafe } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** data - The data to validate
- **Param:** schema - The schema to validate against: any object with a Zod-style `safeParse` method
- **Returns:** Result object with success status and either data or errors

### TypeScript signatures

```ts
function validateSafe<T>(data: unknown, schema: SafeParseSchema<T>): { success: true; data: T; } | { success: false; errors: string[]; }
```

## Examples

**In[1]:=**
```ts
const result = validateSafe(input, EntitySchema);
if (result.success) {
  console.log(result.data);
} else {
  console.error(result.errors);
}
```
*Not executed during generation.*

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L839`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L839)

<!-- END GENERATED -->
