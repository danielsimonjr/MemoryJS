[MemoryJS Reference](../../index.md) / [utils](index.md) / UpdateEntitySchema

# UpdateEntitySchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:292`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L292)

**Usage**

```ts
UpdateEntitySchema
```

Entity update input schema. All fields are optional for partial updates. Name cannot be updated (it's the unique identifier) — a `name` key in the patch is silently dropped, as is the stable opaque `id`.

## Import

```ts
import { UpdateEntitySchema } from '@danielsimonjr/memoryjs';
```

## Details

- ## Sec7 — mass-assignment hardening (allow-list contract)
- This schema is `.strip()`: unknown keys are DROPPED, not passed through (the pre-Sec7 `.passthrough()` admitted arbitrary keys such as `isAdmin` straight into storage). Every field that legitimately flows through `EntityManager.updateEntity` / `batchUpdate` must therefore be listed explicitly below.
- **Maintenance contract:** when adding a new persisted Entity / AgentEntity / SessionEntity / ArtifactEntity / subclass-record field, add it BOTH to `OPTIONAL_PERSISTED_ENTITY_FIELDS` in `src/core/persistedEntityFields.ts` (persistence allow-list) AND here (update allow-list) — otherwise updates carrying the new field are silently stripped before they reach storage. The two lists intentionally mirror each other; this one additionally admits `createdAt` / `lastModified` (always-serialized timestamps that subclass managers set explicitly).
- Loose types (`z.unknown()`, plain `z.string()`) are deliberate for subclass-owned fields: their shapes are validated by the owning managers; this schema only gates WHICH keys may pass.

## TypeScript Signatures

```ts
const UpdateEntitySchema: ObjectSchema<{ entityType: OptionalSchema<StringSchema>; ... 71 m...
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L292`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L292)

<!-- END GENERATED -->
