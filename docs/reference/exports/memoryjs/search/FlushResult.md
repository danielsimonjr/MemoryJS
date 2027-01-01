[MemoryJS Reference](../../index.md) / [search](index.md) / FlushResult

# FlushResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/IncrementalIndexer.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/IncrementalIndexer.ts#L60)

**Usage**

```ts
interface FlushResult
```

Result of a flush operation.

## Import

```ts
import type { FlushResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FlushResult
```

## Public Members

<a id="member-processed"></a>
- `processed: number` — Number of operations processed
<a id="member-succeeded"></a>
- `succeeded: number` — Number of successful operations
<a id="member-failed"></a>
- `failed: number` — Number of failed operations
<a id="member-errors"></a>
- `errors: { entityName: string; error: string; }[]` — Errors encountered during flush
<a id="member-durationms"></a>
- `durationMs: number` — Duration of flush in milliseconds

## See Also

[`DEFAULT_INDEXER_OPTIONS`](DEFAULT_INDEXER_OPTIONS.md) · [`IncrementalIndexer`](IncrementalIndexer.md) · [`IncrementalIndexerOptions`](IncrementalIndexerOptions.md) · [`IndexOperation`](IndexOperation.md) · [`IndexOperationType`](IndexOperationType.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/IncrementalIndexer.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/IncrementalIndexer.ts#L60)

<!-- END GENERATED -->
