[MemoryJS Reference](../../index.md) / [utils](index.md) / AddObservationInputSchema

# AddObservationInputSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:525`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L525)

**Usage**

```ts
AddObservationInputSchema
```

Single observation input for add operations. Empty contents array is allowed (no-op).

## Import

```ts
import { AddObservationInputSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const AddObservationInputSchema: ObjectSchema<{ entityName: StringSchema; contents: ArraySchema<StringSchema>; }>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md) · [`BatchCreateRelationsSchema`](BatchCreateRelationsSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L525`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L525)

<!-- END GENERATED -->
