[MemoryJS Reference](../../index.md) / [utils](index.md) / DeleteRelationsSchema

# DeleteRelationsSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:515`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L515)

**Usage**

```ts
DeleteRelationsSchema
```

> **Unverified:** no doc comment in source.

## Import

```ts
import { DeleteRelationsSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const DeleteRelationsSchema: ArraySchema<ObjectSchema<{ from: StringSchema; to: StringSchema; relationType: StringSchema; createdAt: OptionalSchema<StringSchema>; lastModified: OptionalSchema<StringSchema>; weight: OptionalSchema<NumberSchema>; confidence: OptionalSchema<NumberSchema>; properties: OptionalSchema<ObjectSchema<{ bidirectional: OptionalSchema<BooleanSchema>; validFrom: OptionalSchema<StringSchema>; validUntil...
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L515`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L515)

<!-- END GENERATED -->
