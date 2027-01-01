[MemoryJS Reference](../../index.md) / [utils](index.md) / getEntityIndex

# getEntityIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:168`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L168)

**Usage**

```ts
getEntityIndex(graph, name)
```

Gets the index of an entity in the graph's entities array.

## Import

```ts
import { getEntityIndex } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - The knowledge graph to search
- **Param:** name - The entity name to find
- **Returns:** The index if found, -1 otherwise

### TypeScript signatures

```ts
function getEntityIndex(graph: KnowledgeGraph, name: string): number
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L168`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L168)

<!-- END GENERATED -->
