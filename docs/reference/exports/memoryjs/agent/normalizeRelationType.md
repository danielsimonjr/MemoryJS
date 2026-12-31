[MemoryJS Reference](../../index.md) / [agent](index.md) / normalizeRelationType

# normalizeRelationType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:225`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L225)

**Usage**

```ts
normalizeRelationType(type)
```

Normalize a `relationType` for trivial-variant comparison: camelCase → snake, hyphens/spaces → underscores, lowercase. `WorksAt`, `works-at`, `Works At`, `works_at` all normalize to `works_at`.

## Import

```ts
import { normalizeRelationType } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function normalizeRelationType(type: string): string
```

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L225`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L225)

<!-- END GENERATED -->
