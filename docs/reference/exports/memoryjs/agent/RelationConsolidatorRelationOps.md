[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidatorRelationOps

# RelationConsolidatorRelationOps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L59)

**Usage**

```ts
interface RelationConsolidatorRelationOps
```

Structural subset of `RelationManager` consumed by the consolidator. Any object with these three methods works (real manager or test fake).

## Import

```ts
import type { RelationConsolidatorRelationOps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationConsolidatorRelationOps
```

## Public Members

<a id="member-getrelations"></a>
- `getRelations(entityName: string): Promise<Relation[]>` — *Unverified: no doc comment*
<a id="member-createrelations"></a>
- `createRelations(relations: Relation[]): Promise<Relation[]>` — *Unverified: no doc comment*
<a id="member-deleterelations"></a>
- `deleteRelations(relations: Relation[]): Promise<void>` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L59)

<!-- END GENERATED -->
