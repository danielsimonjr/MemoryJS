[MemoryJS Reference](../../index.md) / [utils](index.md) / groupEntitiesByType

# groupEntitiesByType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:203`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L203)

**Usage**

```ts
groupEntitiesByType(entities)
```

Groups entities by their type.

## Import

```ts
import { groupEntitiesByType } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entities - Array of entities to group
- **Returns:** Map of entity type to array of entities

### TypeScript signatures

```ts
function groupEntitiesByType(entities: Entity[]): Map<string, Entity[]>
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L203`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L203)

<!-- END GENERATED -->
