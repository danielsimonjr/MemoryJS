[MemoryJS Reference](../../index.md) / [core](index.md) / RelationManager

# RelationManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/RelationManager.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RelationManager.ts#L27)

**Usage**

```ts
new RelationManager(storage, governanceHooks?)
```

Manages relation operations with automatic timestamp handling.

## Import

```ts
import { RelationManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RelationManager
new RelationManager(storage: GraphStorage, governanceHooks?: GovernanceHooks): RelationManager
```

## Public Members

<a id="member-createrelations"></a>
- `createRelations(relations: Relation[]): Promise<Relation[]>` — Create multiple relations in a single batch operation. This method performs the following operations: - Validates that all referenced entities exist (prevents dangling relations) - Filters out duplicate relations (same from, to, and relationType) - Automatically adds createdAt and lastModified timestamps A relation is considered duplicate if another relation exists with the same: - from entity name - to entity name - relationType
<a id="member-deleterelations"></a>
- `deleteRelations(relations: Relation[]): Promise<void>` — Delete multiple relations in a single batch operation. This method performs the following operations: - Removes all specified relations from the graph - Automatically updates lastModified timestamp for all affected entities - Silently ignores relations that don't exist (no error thrown) An entity is considered "affected" if it appears as either the source (from) or target (to) of any deleted relation.
<a id="member-getrelations"></a>
- `getRelations(entityName: string): Promise<Relation[]>` — Retrieve all relations involving a specific entity. This is a read-only operation that returns all relations where the specified entity appears as either the source (from) or target (to) of the relation. Entity names are case-sensitive.
<a id="member-invalidaterelation"></a>
- `invalidateRelation(from: string, relationType: string, to: string, ended?: string): Promise<void>` — Mark a temporal relation as no longer valid by setting validUntil. This method finds an active (non-terminated) relation matching the specified from, relationType, and to parameters, then sets its properties.validUntil to indicate when the relation ended.
<a id="member-queryasof"></a>
- `queryAsOf(entityName: string, asOf: string, options?: { direction?: 'outgoing' | 'incoming' | 'both'; }): Promise<Relation[]>` — Query relations valid at a specific point in time. This method returns relations involving an entity that are valid at the specified date. A relation is considered valid if: - validFrom is undefined OR validFrom <= asOf - validUntil is undefined OR validUntil >= asOf
<a id="member-timeline"></a>
- `timeline(entityName: string, options?: { direction?: 'outgoing' | 'incoming' | 'both'; }): Promise<Relation[]>` — Get all relations for an entity in chronological order. This method returns all relations involving an entity, sorted chronologically by their validFrom timestamp. Relations without a validFrom date are sorted to the end.

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/RelationManager.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/RelationManager.ts#L27)

<!-- END GENERATED -->
