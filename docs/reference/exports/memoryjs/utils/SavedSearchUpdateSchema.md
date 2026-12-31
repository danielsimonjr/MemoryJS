[MemoryJS Reference](../../index.md) / [utils](index.md) / SavedSearchUpdateSchema

# SavedSearchUpdateSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:585`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L585)

**Usage**

```ts
SavedSearchUpdateSchema
```

Saved search update validation. All fields are optional for partial updates.

## Import

```ts
import { SavedSearchUpdateSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const SavedSearchUpdateSchema: ObjectSchema<{ description: OptionalSchema<StringSchema>; query: OptionalSchema<StringSchema>; tags: OptionalSchema<ArraySchema<StringSchema>>; minImportance: OptionalSchema<NumberSchema>; maxImportance: OptionalSchema<NumberSchema>; entityType: OptionalSchema<StringSchema>; }>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L585`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L585)

<!-- END GENERATED -->
