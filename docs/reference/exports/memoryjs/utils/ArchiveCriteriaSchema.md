[MemoryJS Reference](../../index.md) / [utils](index.md) / ArchiveCriteriaSchema

# ArchiveCriteriaSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:560`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L560)

**Usage**

```ts
ArchiveCriteriaSchema
```

Archive criteria validation. All fields are optional - the manager handles the case when no criteria provided.

## Import

```ts
import { ArchiveCriteriaSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const ArchiveCriteriaSchema: ObjectSchema<{ olderThan: OptionalSchema<StringSchema>; importanceLessThan: OptionalSchema<NumberSchema>; tags: OptionalSchema<ArraySchema<StringSchema>>; }>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md) · [`BatchCreateRelationsSchema`](BatchCreateRelationsSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L560`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L560)

<!-- END GENERATED -->
