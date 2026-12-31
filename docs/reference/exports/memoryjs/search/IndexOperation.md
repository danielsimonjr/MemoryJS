[MemoryJS Reference](../../index.md) / [search](index.md) / IndexOperation

# IndexOperation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/IncrementalIndexer.ts:23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/IncrementalIndexer.ts#L23)

**Usage**

```ts
interface IndexOperation
```

Queued index operation.

## Import

```ts
import type { IndexOperation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IndexOperation
```

## Public Members

<a id="member-type"></a>
- `type: IndexOperationType` — Type of operation
<a id="member-entityname"></a>
- `entityName: string` — Entity name
<a id="member-text"></a>
- `text?: string` — Text to embed (for create/update)
<a id="member-queuedat"></a>
- `queuedAt: number` — Timestamp when operation was queued

## See Also

[`DEFAULT_INDEXER_OPTIONS`](DEFAULT_INDEXER_OPTIONS.md) · [`FlushResult`](FlushResult.md) · [`IncrementalIndexer`](IncrementalIndexer.md) · [`IncrementalIndexerOptions`](IncrementalIndexerOptions.md) · [`IndexOperationType`](IndexOperationType.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/IncrementalIndexer.ts#L23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/IncrementalIndexer.ts#L23)

<!-- END GENERATED -->
