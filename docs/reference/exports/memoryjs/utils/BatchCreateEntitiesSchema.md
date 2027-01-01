[MemoryJS Reference](../../index.md) / [utils](index.md) / BatchCreateEntitiesSchema

# BatchCreateEntitiesSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:489`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L489)

**Usage**

```ts
BatchCreateEntitiesSchema
```

Batch entity creation validation. Validates array of entities with maximum constraints. Empty arrays are allowed (no-op).

## Import

```ts
import { BatchCreateEntitiesSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const BatchCreateEntitiesSchema: ArraySchema<ObjectSchema<{ id: OptionalSchema<StringSchema>; name: StringSchema; entityType: StringSchema; observations: ArraySchema<StringSchema>; tags: OptionalSchema<ArraySchema<StringSchema>>; importance: OptionalSchema<NumberSchema>; parentId: OptionalSchema<StringSchema>; projectId: OptionalSchema<StringSchema>; createdAt: OptionalSchema<StringSchema>; lastModified: OptionalSchema<StringS...
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateRelationsSchema`](BatchCreateRelationsSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L489`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L489)

<!-- END GENERATED -->
