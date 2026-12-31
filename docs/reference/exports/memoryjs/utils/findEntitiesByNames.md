[MemoryJS Reference](../../index.md) / [utils](index.md) / findEntitiesByNames

# findEntitiesByNames

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:131`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L131)

**Usage**

```ts
findEntitiesByNames(graph, names, throwIfAnyNotFound?)
```

Finds multiple entities by name.

## Import

```ts
import { findEntitiesByNames } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** graph - The knowledge graph to search
- **Param:** names - Array of entity names to find
- **Param:** throwIfAnyNotFound - Whether to throw if any entity doesn't exist (default: true)
- **Returns:** Array of found entities (may be shorter than names if throwIfAnyNotFound is false)
- **Throws:** EntityNotFoundError if any entity not found and throwIfAnyNotFound is true

### TypeScript signatures

```ts
function findEntitiesByNames(graph: KnowledgeGraph, names: string[], throwIfAnyNotFound?: boolean): Entity[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L131`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L131)

<!-- END GENERATED -->
