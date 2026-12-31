[MemoryJS Reference](../../index.md) / [search](index.md) / IncrementalIndexerOptions

# IncrementalIndexerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/IncrementalIndexer.ts:37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/IncrementalIndexer.ts#L37)

**Usage**

```ts
interface IncrementalIndexerOptions
```

Options for IncrementalIndexer.

## Import

```ts
import type { IncrementalIndexerOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface IncrementalIndexerOptions
```

## Public Members

<a id="member-flushthreshold"></a>
- `flushThreshold?: number` — Flush threshold - number of operations to queue before auto-flush (default: 50)
<a id="member-flushintervalms"></a>
- `flushIntervalMs?: number` — Timer-based flush interval in milliseconds (default: 5000ms)
<a id="member-embeddingmode"></a>
- `embeddingMode?: EmbeddingMode` — Embedding mode for new embeddings (default: 'document')
<a id="member-onprogress"></a>
- `onProgress?: EmbeddingProgressCallback` — Progress callback for batch operations

## See Also

[`DEFAULT_INDEXER_OPTIONS`](DEFAULT_INDEXER_OPTIONS.md) · [`FlushResult`](FlushResult.md) · [`IncrementalIndexer`](IncrementalIndexer.md) · [`IndexOperation`](IndexOperation.md) · [`IndexOperationType`](IndexOperationType.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/IncrementalIndexer.ts#L37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/IncrementalIndexer.ts#L37)

<!-- END GENERATED -->
