[MemoryJS Reference](../../index.md) / [features](index.md) / StreamingExporter

# StreamingExporter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/StreamingExporter.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/StreamingExporter.ts#L44)

**Usage**

```ts
new StreamingExporter(filePath)
```

Writes a knowledge graph to a file as JSONL or CSV, one item at a time.

## Import

```ts
import { StreamingExporter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class StreamingExporter
new StreamingExporter(filePath: string): StreamingExporter
```

## Public Members

<a id="member-filepath"></a>
- `filePath: string` — The validated file path.
<a id="member-streamjsonl"></a>
- `streamJSONL(graph: ReadonlyKnowledgeGraph, options?: StreamingExportOptions): Promise<StreamResult>` — Stream a graph as JSONL: one JSON line per entity, then one per relation.
<a id="member-streamcsv"></a>
- `streamCSV(graph: ReadonlyKnowledgeGraph, options?: StreamingExportOptions): Promise<StreamResult>` — Stream the entities as CSV; relations are not written. With `importable` the output is the text of `IOManager.exportGraph(graph, 'csv')` (entity and relation sections, the same header and quoting), which `IOManager.importGraph` reads back.

## See Also

[`StreamingExportOptions`](StreamingExportOptions.md) · [`StreamResult`](StreamResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/StreamingExporter.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/StreamingExporter.ts#L44)

<!-- END GENERATED -->
