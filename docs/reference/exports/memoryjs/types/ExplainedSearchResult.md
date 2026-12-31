[MemoryJS Reference](../../index.md) / [types](index.md) / ExplainedSearchResult

# ExplainedSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:146`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L146)

**Usage**

```ts
interface ExplainedSearchResult
```

Search result with explanation attached.

## Import

```ts
import type { ExplainedSearchResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ExplainedSearchResult<T = unknown>
```

## Public Members

<a id="member-entity"></a>
- `entity: T` — The matched entity
<a id="member-score"></a>
- `score: number` — Computed score
<a id="member-explanation"></a>
- `explanation: SearchExplanation` — Detailed explanation

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`FieldNode`](FieldNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L146`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L146)

<!-- END GENERATED -->
