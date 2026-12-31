[MemoryJS Reference](../../index.md) / [utils](index.md) / findEntityByName

# findEntityByName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L86)

**Usage**

```ts
findEntityByName(graph, name, throwIfNotFound)
```

Finds an entity by name in the graph. Overloaded to provide type-safe returns based on throwIfNotFound parameter. Finds an entity by exact name.

## Import

```ts
import { findEntityByName } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - The knowledge graph to search
- **Param:** name - The entity name to find
- **Param:** throwIfNotFound - Whether to throw if entity doesn't exist (default: true)
- **Param:** graph - Graph to search.
- **Param:** name - Entity name to match.
- **Param:** throwIfNotFound - If true, throw when no entity matches. Default true.
- **Returns:** The entity, or null when none matches and `throwIfNotFound` is false.
- **Throws:** EntityNotFoundError if entity not found and throwIfNotFound is true
- **Throws:** EntityNotFoundError when no entity matches and `throwIfNotFound` is true.

### TypeScript signatures

```ts
function findEntityByName(graph: KnowledgeGraph, name: string, throwIfNotFound: true): Entity
function findEntityByName(graph: KnowledgeGraph, name: string, throwIfNotFound: false): Entity | null
function findEntityByName(graph: KnowledgeGraph, name: string, throwIfNotFound?: boolean): Entity | null
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L86)

<!-- END GENERATED -->
