[MemoryJS Reference](../../index.md) / [core](index.md) / HierarchyManager

# HierarchyManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/HierarchyManager.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/HierarchyManager.ts#L19)

**Usage**

```ts
new HierarchyManager(storage)
```

Manages hierarchical relationships between entities.

## Import

```ts
import { HierarchyManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class HierarchyManager
new HierarchyManager(storage: GraphStorage): HierarchyManager
```

## Public Members

<a id="member-setentityparent"></a>
- `setEntityParent(entityName: string, parentName: string | null): Promise<Entity>` — Set the parent of an entity. Validates: - Entity and parent exist - Setting parent won't create a cycle
<a id="member-getchildren"></a>
- `getChildren(entityName: string): Promise<Entity[]>` — Get the immediate children of an entity.
<a id="member-getparent"></a>
- `getParent(entityName: string): Promise<Entity | null>` — Get the parent of an entity.
<a id="member-getancestors"></a>
- `getAncestors(entityName: string): Promise<Entity[]>` — Get all ancestors of an entity (parent, grandparent, etc.).
<a id="member-getdescendants"></a>
- `getDescendants(entityName: string): Promise<Entity[]>` — Get all descendants of an entity (children, grandchildren, etc.). Uses breadth-first traversal.
<a id="member-getsubtree"></a>
- `getSubtree(entityName: string): Promise<KnowledgeGraph>` — Get the entire subtree rooted at an entity (entity + all descendants). Includes relations between entities in the subtree.
<a id="member-getrootentities"></a>
- `getRootEntities(): Promise<Entity[]>` — Get root entities (entities with no parent).
<a id="member-getentitydepth"></a>
- `getEntityDepth(entityName: string): Promise<number>` — Get the depth of an entity in the hierarchy. Root entities have depth 0, their children depth 1, etc.
<a id="member-moveentity"></a>
- `moveEntity(entityName: string, newParentName: string | null): Promise<Entity>` — Move an entity to a new parent (maintaining its descendants). Alias for setEntityParent.

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/HierarchyManager.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/HierarchyManager.ts#L19)

<!-- END GENERATED -->
