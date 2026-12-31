[MemoryJS Reference](../../index.md) / [search](index.md) / IncrementalIndexer

# IncrementalIndexer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/IncrementalIndexer.ts:102`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/IncrementalIndexer.ts#L102)

**Usage**

```ts
new IncrementalIndexer(embeddingService, vectorStore, options)
```

Incremental indexer for embedding vectors.

## Import

```ts
import { IncrementalIndexer } from '@danielsimonjr/memoryjs';
```

## Details

- Queues index updates and batch-processes them efficiently: - Auto-flush when queue reaches threshold - Timer-based flush for time-sensitive updates - Supports create, update, and delete operations - Graceful shutdown with final flush

## TypeScript Signatures

```ts
class IncrementalIndexer
new IncrementalIndexer(embeddingService: EmbeddingService, vectorStore: IVectorStore, options?: IncrementalIndexerOptions): IncrementalIndexer
```

## Public Members

<a id="member-queuecreate"></a>
- `queueCreate(entityName: string, text: string): void` — Queue a create operation.
<a id="member-queueupdate"></a>
- `queueUpdate(entityName: string, text: string): void` — Queue an update operation.
<a id="member-queuedelete"></a>
- `queueDelete(entityName: string): void` — Queue a delete operation.
<a id="member-flush"></a>
- `flush(): Promise<FlushResult>` — Flush the queue and process all pending operations.
<a id="member-getqueuesize"></a>
- `getQueueSize(): number` — Get the current queue size.
<a id="member-getqueue"></a>
- `getQueue(): IndexOperation[]` — Get the current queue contents (for debugging/monitoring).
<a id="member-isbusy"></a>
- `isBusy(): boolean` — Check if the indexer is currently flushing.
<a id="member-isshutdowncomplete"></a>
- `isShutdownComplete(): boolean` — Check if the indexer is shutdown.
<a id="member-shutdown"></a>
- `shutdown(): Promise<FlushResult>` — Graceful shutdown with final flush.  Stops the timer and flushes any remaining operations.
<a id="member-updateoptions"></a>
- `updateOptions(options: Partial<IncrementalIndexerOptions>): void` — Update indexer options.  Note: Changes to flushIntervalMs will take effect on the next interval.
<a id="member-clearqueue"></a>
- `clearQueue(): number` — Clear the queue without processing.

## Examples

**In[1]:=**
```ts
const indexer = new IncrementalIndexer(embeddingService, vectorStore, {
  flushThreshold: 100,
  flushIntervalMs: 10000,
});

// Queue operations
indexer.queueCreate('entity1', 'Entity text content');
indexer.queueUpdate('entity2', 'Updated text content');
indexer.queueDelete('entity3');

// Manual flush
const result = await indexer.flush();
console.log(`Processed ${result.processed} operations`);

// Graceful shutdown
await indexer.shutdown();
```
*Not executed during generation.*

## See Also

[`DEFAULT_INDEXER_OPTIONS`](DEFAULT_INDEXER_OPTIONS.md) · [`FlushResult`](FlushResult.md) · [`IncrementalIndexerOptions`](IncrementalIndexerOptions.md) · [`IndexOperation`](IndexOperation.md) · [`IndexOperationType`](IndexOperationType.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/IncrementalIndexer.ts#L102`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/IncrementalIndexer.ts#L102)

<!-- END GENERATED -->
