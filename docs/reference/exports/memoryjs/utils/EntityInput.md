[MemoryJS Reference](../../index.md) / [utils](index.md) / EntityInput

# EntityInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:646`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L646)

**Usage**

```ts
type EntityInput
```

Validated input for an entity. The type comes from its Zod schema.

## Import

```ts
import type { EntityInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type EntityInput = z.infer<typeof EntitySchema>;
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L646`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L646)

<!-- END GENERATED -->
