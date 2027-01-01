[MemoryJS Reference](../../index.md) / [utils](index.md) / CreateEntitySchema

# CreateEntitySchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:162`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L162)

**Usage**

```ts
CreateEntitySchema
```

Entity creation input schema. Used for validating user input when creating new entities. Timestamps are optional and will be auto-generated if not provided.

## Import

```ts
import { CreateEntitySchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const CreateEntitySchema: ObjectSchema<{ id: OptionalSchema<StringSchema>; name: StringSchema; entityType: StringSchema; observations: ArraySchema<StringSchema>; tags: OptionalSchema<ArraySchema<StringSchema>>; importance: OptionalSchema<NumberSchema>; parentId: OptionalSchema<StringSchema>; projectId: OptionalSchema<StringSchema>; createdAt: OptionalSchema<StringSchema>; lastModified: OptionalSchema<StringSchema>; ttl:...
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L162`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L162)

<!-- END GENERATED -->
