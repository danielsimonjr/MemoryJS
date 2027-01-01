[MemoryJS Reference](../../index.md) / [utils](index.md) / SafeParseSchema

# SafeParseSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:753`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L753)

**Usage**

```ts
interface SafeParseSchema
```

A schema that `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` accept: any object with a Zod-style `safeParse` method. A schema that MemoryJS exports, a schema of the `zod` package and a schema that you write by hand all fit. The package root does not export a schema builder, so use your own schema library or a hand-written object.

## Import

```ts
import type { SafeParseSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SafeParseSchema<T>
```

## Public Members

<a id="member-safeparse"></a>
- `safeParse(data: unknown): { success: true; data: T; } | { success: false; error: SafeParseFailure; }` — Check a value without throwing.

## Examples

**In[1]:=**
```ts
const positive: SafeParseSchema<number> = {
  safeParse: (data) =>
    typeof data === 'number' && data > 0
      ? { success: true, data }
      : { success: false, error: { issues: [{ path: [], message: 'Must be positive' }] } },
};
validateWithSchema(5, positive); // 5
```
*Not executed during generation.*

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L753`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L753)

<!-- END GENERATED -->
