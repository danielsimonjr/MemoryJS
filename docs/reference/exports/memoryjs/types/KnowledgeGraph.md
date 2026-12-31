[MemoryJS Reference](../../index.md) / [types](index.md) / KnowledgeGraph

# KnowledgeGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:362`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L362)

**Usage**

```ts
interface KnowledgeGraph
```

Represents the complete knowledge graph structure.

## Import

```ts
import type { KnowledgeGraph } from '@danielsimonjr/memoryjs';
```

## Details

- The knowledge graph consists of entities (nodes) and relations (edges), forming a semantic network of interconnected information.

### TypeScript signatures

```ts
interface KnowledgeGraph
```

## Public Members

<a id="member-entities"></a>
- `entities: Entity[]` — Array of all entities in the graph
<a id="member-relations"></a>
- `relations: Relation[]` — Array of all relations between entities

## Examples

**In[1]:=**
```ts
const graph: KnowledgeGraph = {
  entities: [
    { name: "Alice", entityType: "person", observations: ["Developer"] },
    { name: "TechCorp", entityType: "company", observations: ["Tech company"] }
  ],
  relations: [
    { from: "Alice", to: "TechCorp", relationType: "works_at" }
  ]
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L362`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L362)

<!-- END GENERATED -->
