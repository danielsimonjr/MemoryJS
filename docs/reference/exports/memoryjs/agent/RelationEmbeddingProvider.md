[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationEmbeddingProvider

# RelationEmbeddingProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L79)

**Usage**

```ts
interface RelationEmbeddingProvider
```

Structural subset of `EmbeddingService` (mirrors how `SemanticSearch` consumes it). A full `EmbeddingService` is assignable; so is any object exposing `embed` (and optionally `embedBatch`).

## Import

```ts
import type { RelationEmbeddingProvider } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationEmbeddingProvider
```

## Public Members

<a id="member-embed"></a>
- `embed(text: string, mode?: 'query' | 'document'): Promise<number[]>` — *Unverified: no doc comment*
<a id="member-embedbatch"></a>
- `embedBatch?(texts: string[], mode?: 'query' | 'document'): Promise<number[][]>` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L79)

<!-- END GENERATED -->
