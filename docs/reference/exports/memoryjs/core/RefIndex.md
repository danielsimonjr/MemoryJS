[MemoryJS Reference](../../index.md) / [core](index.md) / RefIndex

# RefIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/RefIndex.ts:55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/RefIndex.ts#L55)

**Usage**

```ts
new RefIndex(indexFilePath)
```

Maintains the alias → entity-name map with O(1) lookups.

## Import

```ts
import { RefIndex } from '@danielsimonjr/memoryjs';
```

## Details

- Persisted as a JSONL sidecar file. In-memory Map is the source of truth once loaded; reads never hit disk after the first load.
- Uses a `RunExclusiveMutex` so concurrent callers do not corrupt the JSONL file.

## TypeScript Signatures

```ts
class RefIndex
new RefIndex(indexFilePath: string): RefIndex
```

## Public Members

<a id="member-register"></a>
- `register(ref: string, entityName: string, description?: string): Promise<RefEntry>` — Register a new alias pointing to an entity name.
<a id="member-resolve"></a>
- `resolve(ref: string): Promise<string | null>` — Resolve alias → entity name.
<a id="member-refsforentity"></a>
- `refsForEntity(entityName: string): Promise<string[]>` — Reverse lookup: entity name → all aliases pointing to it.
<a id="member-deregister"></a>
- `deregister(ref: string): Promise<void>` — Remove a single alias. Silent if the ref does not exist.
<a id="member-purgeentity"></a>
- `purgeEntity(entityName: string): Promise<number>` — Remove all aliases pointing to a deleted entity.
<a id="member-renameentity"></a>
- `renameEntity(oldName: string, newName: string): Promise<number>` — Remap every alias pointing at `oldName` to point at `newName`. Called by `EntityManager.renameEntity` so registered refs survive entity renames (the reason this index exists). Silent no-op when no refs point at `oldName`.
<a id="member-purgeentities"></a>
- `purgeEntities(entityNames: string[]): Promise<number>` — Batch {@link purgeEntity} — rewrites the JSONL sidecar once for the whole set instead of once per name.
<a id="member-listrefs"></a>
- `listRefs(entityName?: string): Promise<RefEntry[]>` — List all registered refs, optionally filtered to one entity.
<a id="member-stats"></a>
- `stats(existingEntityNames?: Set<string>): Promise<RefIndexStats>` — Return statistics about the ref index.

## Examples

**In[1]:=**
```ts
const index = new RefIndex('/path/to/memory-refs.jsonl');
await index.register('step5_output', 'EntityName', 'Tool output from step 5');
const entityName = await index.resolve('step5_output'); // 'EntityName'
```
*Not executed during generation.*

## See Also

[`RefEntry`](RefEntry.md) · [`RefIndexStats`](RefIndexStats.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/RefIndex.ts#L55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/RefIndex.ts#L55)

<!-- END GENERATED -->
