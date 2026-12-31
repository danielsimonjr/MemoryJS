[MemoryJS Reference](../../index.md) / [utils](index.md) / removeEntityByName

# removeEntityByName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:180`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L180)

**Usage**

```ts
removeEntityByName(graph, name)
```

Removes an entity from the graph by name. Mutates the graph's entities array in place.

## Import

```ts
import { removeEntityByName } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - The knowledge graph to modify
- **Param:** name - The entity name to remove
- **Returns:** true if entity was removed, false if not found

### TypeScript signatures

```ts
function removeEntityByName(graph: KnowledgeGraph, name: string): boolean
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L180`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L180)

<!-- END GENERATED -->
