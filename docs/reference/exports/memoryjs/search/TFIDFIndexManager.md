[MemoryJS Reference](../../index.md) / [search](index.md) / TFIDFIndexManager

# TFIDFIndexManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/TFIDFIndexManager.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TFIDFIndexManager.ts#L69)

**Usage**

```ts
new TFIDFIndexManager(storageDir)
```

Manages TF-IDF index lifecycle: building, updating, and persistence.

## Import

```ts
import { TFIDFIndexManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class TFIDFIndexManager
new TFIDFIndexManager(storageDir: string): TFIDFIndexManager
```

## Public Members

<a id="member-beginidfbatch"></a>
- `beginIdfBatch(): void` — Open a batch of document mutations; pair with endIdfBatch in finally.
<a id="member-endidfbatch"></a>
- `endIdfBatch(): void` — Close a batch, pruning obsolete keys once without a vocabulary-wide pass.
<a id="member-isidfbatchopen"></a>
- `isIdfBatchOpen(): boolean` — Whether a deferred-IDF batch is currently open.
<a id="member-buildindex"></a>
- `buildIndex(graph: ReadonlyKnowledgeGraph): Promise<TFIDFIndex>` — Build a complete TF-IDF index from a knowledge graph.
<a id="member-updateindex"></a>
- `updateIndex(graph: ReadonlyKnowledgeGraph, changedEntityNames: Set<string>): Promise<TFIDFIndex>` — Update the index incrementally when entities change. More efficient than rebuilding the entire index.
<a id="member-loadindex"></a>
- `loadIndex(): Promise<TFIDFIndex | undefined>` — Load index from disk.
<a id="member-saveindex"></a>
- `saveIndex(index?: TFIDFIndex): Promise<void>` — Save index to disk.
<a id="member-getindex"></a>
- `getIndex(): TFIDFIndex | undefined` — Get the current cached index.
<a id="member-getindexforsearch"></a>
- `getIndexForSearch(): TFIDFIndex | undefined` — Internal search accessor: query-term reads do not materialize the vocabulary.
<a id="member-getpostingsforsearch"></a>
- `getPostingsForSearch(): ReadonlyMap<string, ReadonlySet<string>>` — Internal search accessor: inverted term-to-entity-name postings map.
<a id="member-getdocumentorderforsearch"></a>
- `getDocumentOrderForSearch(): ReadonlyMap<string, number>` — Internal search accessor: document insertion order for stable tie-breaking.
<a id="member-clearindex"></a>
- `clearIndex(): Promise<void>` — Clear the cached index and delete from disk.
<a id="member-needsrebuild"></a>
- `needsRebuild(graph: KnowledgeGraph): boolean` — Check if the index needs rebuilding based on graph state.
<a id="member-adddocument"></a>
- `addDocument(entity: { name: string; entityType: string; observations: string[]; }): void` — Phase 10 Sprint 3: Add a single document to the index incrementally. More efficient than rebuilding the entire index for single entity additions. Updates TF for the new document and recalculates IDF for affected terms.
<a id="member-removedocument"></a>
- `removeDocument(entityName: string): void` — Phase 10 Sprint 3: Remove a single document from the index incrementally. More efficient than rebuilding the entire index for single entity deletions. Recalculates IDF for terms that were in the removed document.
<a id="member-updatedocument"></a>
- `updateDocument(entity: { name: string; entityType: string; observations: string[]; }): void` — Phase 10 Sprint 3: Update a single document in the index incrementally. More efficient than rebuilding the entire index for single entity updates. Handles both term changes and observation updates.
<a id="member-isinitialized"></a>
- `isInitialized(): boolean` — Phase 10 Sprint 3: Check if the index is loaded/initialized.
<a id="member-getdocumentcount"></a>
- `getDocumentCount(): number` — Phase 10 Sprint 3: Get the number of documents in the index.
<a id="member-health"></a>
- `health(): IndexHealthSnapshot` — Health snapshot for `IndexHealthMonitor` / `ctx.indexHealth()`. Staleness is `'unknown'` because this manager has no graph reference; callers wanting a fresh/dirty signal should call `needsRebuild(graph)` directly.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TFIDFIndexManager.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TFIDFIndexManager.ts#L69)

<!-- END GENERATED -->
