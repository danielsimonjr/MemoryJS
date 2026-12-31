[MemoryJS Reference](../../index.md) / [utils](index.md) / SavedSearchInputSchema

# SavedSearchInputSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:571`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L571)

**Usage**

```ts
SavedSearchInputSchema
```

Saved search creation input validation.

## Import

```ts
import { SavedSearchInputSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const SavedSearchInputSchema: ObjectSchema<{ name: StringSchema; description: OptionalSchema<StringSchema>; query: StringSchema; tags: OptionalSchema<ArraySchema<StringSchema>>; minImportance: OptionalSchema<NumberSchema>; maxImportance: OptionalSchema<NumberSchema>; entityType: OptionalSchema<StringSchema>; }>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L571`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L571)

<!-- END GENERATED -->
