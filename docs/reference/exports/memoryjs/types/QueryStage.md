[MemoryJS Reference](../../index.md) / [types](index.md) / QueryStage

# QueryStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L68)

**Usage**

```ts
interface QueryStage
```

A single stage in query execution.

## Import

```ts
import type { QueryStage } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface QueryStage
```

## Public Members

<a id="member-name"></a>
- `name: string` — Name of this stage
<a id="member-durationms"></a>
- `durationMs: number` — Duration in milliseconds
<a id="member-itemsprocessed"></a>
- `itemsProcessed?: number` — Items processed in this stage
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Additional stage-specific data

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L68)

<!-- END GENERATED -->
