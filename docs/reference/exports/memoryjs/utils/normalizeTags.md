[MemoryJS Reference](../../index.md) / [utils](index.md) / normalizeTags

# normalizeTags

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:248`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L248)

**Usage**

```ts
normalizeTags(tags)
```

Normalizes an array of tags to lowercase. Handles undefined/null input gracefully.

## Import

```ts
import { normalizeTags } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** tags - Array of tags to normalize, or undefined
- **Returns:** Normalized tags array, or empty array if input is undefined/null

## TypeScript Signatures

```ts
function normalizeTags(tags: string[] | undefined | null): string[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L248`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L248)

<!-- END GENERATED -->
