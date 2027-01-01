[MemoryJS Reference](../../index.md) / [utils](index.md) / CreateRelationSchema

# CreateRelationSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:421`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L421)

**Usage**

```ts
CreateRelationSchema
```

Relation creation input schema. Used for validating user input when creating new relations. Timestamps are optional and will be auto-generated if not provided.

## Import

```ts
import { CreateRelationSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const CreateRelationSchema: ObjectSchema<{ from: StringSchema; to: StringSchema; relationType: StringSchema; createdAt: OptionalSchema<StringSchema>; lastModified: OptionalSchema<StringSchema>; weight: OptionalSchema<NumberSchema>; confidence: OptionalSchema<NumberSchema>; properties: OptionalSchema<ObjectSchema<{ bidirectional: OptionalSchema<BooleanSchema>; validFrom: OptionalSchema<StringSchema>; validUntil: OptionalSc...
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L421`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L421)

<!-- END GENERATED -->
