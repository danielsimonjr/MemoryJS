[MemoryJS Reference](../../index.md) / [utils](index.md) / escapeCsvFormula

# escapeCsvFormula

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:724`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L724)

**Usage**

```ts
escapeCsvFormula(field)
```

Escapes a CSV field to prevent formula injection attacks. Prepends a single quote to values that start with dangerous characters. A value that starts with apostrophes and then a dangerous character gets one more apostrophe, so that `unescapeCsvFormula` can tell a value that has the guard from one that does not.

## Import

```ts
import { escapeCsvFormula } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** field - The field value to escape
- **Returns:** Escaped field value safe for CSV export

### TypeScript signatures

```ts
function escapeCsvFormula(field: string | undefined | null): string
```

## Examples

**In[1]:=**
```ts
escapeCsvFormula('=SUM(A1:A10)'); // "'=SUM(A1:A10)"
escapeCsvFormula("'=x"); // "''=x"
escapeCsvFormula('normal text'); // 'normal text'
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L724`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L724)

<!-- END GENERATED -->
