[MemoryJS Reference](../../index.md) / [utils](index.md) / CreateRelationSchema

# CreateRelationSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:421`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L421)

**Usage**

```ts
CreateRelationSchema
```

Relation creation input schema. Used for validating user input when creating new relations. Timestamps are optional and will be auto-generated if not provided.

## Import

```ts
import { CreateRelationSchema } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
const CreateRelationSchema: ObjectSchema<{ from: StringSchema; to: StringSchema; ... 6 more ....
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L421`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L421)

<!-- END GENERATED -->
