[MemoryJS Reference](../../index.md) / [utils](index.md) / SafeParseFailure

# SafeParseFailure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:728`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L728)

**Usage**

```ts
interface SafeParseFailure
```

The failed part of a `safeParse` result, as the validators read it. The error of a MemoryJS schema and a `ZodError` of the `zod` package both have this shape.

## Import

```ts
import type { SafeParseFailure } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SafeParseFailure
```

## Public Members

<a id="member-issues"></a>
- `readonly issues: readonly { readonly path: ReadonlyArray<PropertyKey>; readonly message: string; }[]` — Every issue of the failed parse. The validators read only `path` and `message`.

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L728`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/schemas.ts#L728)

<!-- END GENERATED -->
