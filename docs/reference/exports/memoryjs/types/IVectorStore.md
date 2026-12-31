[MemoryJS Reference](../../index.md) / [types](index.md) / IVectorStore

# IVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1729`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1729)

**Usage**

```ts
interface IVectorStore
```

Phase 4 Sprint 11: Vector store interface for embedding storage and retrieval.

## Import

```ts
import type { IVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

- Provides abstraction over different vector storage backends (in-memory, SQLite).

### TypeScript signatures

```ts
interface IVectorStore
```

## Public Members

<a id="member-add"></a>
- `add(entityName: string, vector: number[], contentHash?: string): void` — Add a vector for an entity.
<a id="member-initialize"></a>
- `initialize?(): Promise<void>` — Load persisted vectors. Callers await it before the first read.
<a id="member-getcontenthash"></a>
- `getContentHash?(entityName: string): string | undefined` — Get the content hash stored with a vector.
<a id="member-search"></a>
- `search(queryVector: number[], k: number): VectorSearchResult[]` — Search for similar vectors.
<a id="member-remove"></a>
- `remove(entityName: string): boolean` — Remove a vector by entity name.
<a id="member-size"></a>
- `size(): number` — Get the number of vectors stored.
<a id="member-clear"></a>
- `clear(): void` — Clear all vectors from the store.
<a id="member-has"></a>
- `has(entityName: string): boolean` — Check if a vector exists for an entity.
<a id="member-get"></a>
- `get(entityName: string): number[] | undefined` — Get the vector for an entity.

## Examples

**In[1]:=**
```ts
const store: IVectorStore = new InMemoryVectorStore();
await store.add("entity1", embedding);
const results = await store.search(queryVector, 10);
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1729`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1729)

<!-- END GENERATED -->
