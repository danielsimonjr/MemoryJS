[MemoryJS Reference](../../index.md) / [utils](index.md) / defaultMemoryPath

# defaultMemoryPath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:959`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L959)

**Usage**

```ts
defaultMemoryPath
```

Default memory file path (in current working directory). Uses process.cwd() to ensure the path is relative to the consuming project, not the library's installed location.

## Import

```ts
import { defaultMemoryPath } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const defaultMemoryPath: string
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md) · [`escapeCsvFormula`](escapeCsvFormula.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L959`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L959)

<!-- END GENERATED -->
