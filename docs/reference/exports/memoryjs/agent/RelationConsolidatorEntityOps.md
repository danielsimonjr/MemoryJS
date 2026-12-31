[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidatorEntityOps

# RelationConsolidatorEntityOps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:70`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L70)

**Usage**

```ts
interface RelationConsolidatorEntityOps
```

Structural subset of `EntityManager` used to enumerate the graph for tier 1/2 scans. Optional — without it, only tier 3 (which derives its scope from the caller-supplied `newRelations`) can run.

## Import

```ts
import type { RelationConsolidatorEntityOps } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationConsolidatorEntityOps
```

## Public Members

<a id="member-listentities"></a>
- `listEntities(filter?: { entityType?: string; }): Promise<Entity[]>` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L70`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L70)

<!-- END GENERATED -->
