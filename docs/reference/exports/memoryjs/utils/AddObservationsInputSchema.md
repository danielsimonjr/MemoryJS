[MemoryJS Reference](../../index.md) / [utils](index.md) / AddObservationsInputSchema

# AddObservationsInputSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:534`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L534)

**Usage**

```ts
AddObservationsInputSchema
```

Batch observation addition validation. Empty array is allowed (no-op).

## Import

```ts
import { AddObservationsInputSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const AddObservationsInputSchema: ArraySchema<ObjectSchema<{ entityName: StringSchema; contents: ArraySchema<StringSchema>; }>>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md) · [`BatchCreateRelationsSchema`](BatchCreateRelationsSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L534`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L534)

<!-- END GENERATED -->
