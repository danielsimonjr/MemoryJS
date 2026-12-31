[MemoryJS Reference](../../index.md) / [utils](index.md) / DeleteObservationInputSchema

# DeleteObservationInputSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:542`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L542)

**Usage**

```ts
DeleteObservationInputSchema
```

Single observation deletion input. Empty observations array is allowed (no-op). Non-existent entities are silently skipped by the manager.

## Import

```ts
import { DeleteObservationInputSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const DeleteObservationInputSchema: ObjectSchema<{ entityName: StringSchema; observations: ArraySchema<StringSchema>; }>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L542`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L542)

<!-- END GENERATED -->
