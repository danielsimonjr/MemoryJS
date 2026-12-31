[MemoryJS Reference](../../index.md) / [features](index.md) / IOManager

# IOManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:876`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L876)

**Usage**

```ts
new IOManager(storage, options?)
```

Imports, exports, ingests and backs up the knowledge graph; writes use the supplied managers and governance hooks.

## Import

```ts
import { IOManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class IOManager
new IOManager(storage: GraphStorage, options?: IOManagerOptions): IOManager
```

## Public Members

<a id="member-exportskills"></a>
- `exportSkills(dir: string): Promise<PublishResult>` — Publish every non-retired skill as a SKILL.md tree inside the storage directory.
<a id="member-importskills"></a>
- `importSkills(dir: string): Promise<ImportReport>` — Compare a published SKILL.md tree inside the storage directory with the skill entities.
<a id="member-backupmanager"></a>
- `backupManager: BackupManager` — *Unverified: no doc comment*
<a id="member-exportgraph"></a>
- `exportGraph(graph: ReadonlyKnowledgeGraph, format: ExportFormat, options?: PiiRedactionOption & RestrictedExportOption): string` — Export graph to specified format; `redactPii` masks PII on a copy and never changes the input graph. The importable formats (`json`, `csv`, `graphml`) carry the access-control fields (`agentId`, `visibility`, `allowedRoles`, `visibleFrom`, `visibleUntil`), so an import keeps each restriction. The export-only formats (`gexf`, `dot`, `markdown`, `mermaid`, `turtle`, `rdf-xml`, `json-ld`) do not carry access control: an export in one of them shows every exported entity to each reader of the file.
<a id="member-exportgraphwithcompression"></a>
- `exportGraphWithCompression(graph: ReadonlyKnowledgeGraph, format: ExportFormat, options?: ExportOptions & PiiRedactionOption & RestrictedExportOption): Promise<ExportResult>` — Export with optional brotli compression and PII redaction; streams to `outputPath` for large graphs.
<a id="member-importgraph"></a>
- `importGraph(format: ImportFormat, data: string, mergeStrategy?: MergeStrategy, dryRun?: boolean, options?: LongRunningOperationOptions): Promise<ImportResult>` — Import graph from formatted data; a parse failure returns zero counts and one error instead of throwing.
<a id="member-createbackup"></a>
- `createBackup(options?: (BackupOptions & PiiRedactionOption) | string): Promise<BackupResult>` — Create a backup of the current knowledge graph; `redactPii` builds it from redacted copies.
<a id="member-listbackups"></a>
- `listBackups(): Promise<BackupInfo[]>` — List all available backups, sorted by timestamp (newest first).
<a id="member-restorefrombackup"></a>
- `restoreFromBackup(backupPath: string): Promise<RestoreResult>` — Restore the knowledge graph from a backup file.
<a id="member-deletebackup"></a>
- `deleteBackup(backupPath: string): Promise<void>` — Delete a specific backup file.
<a id="member-cleanoldbackups"></a>
- `cleanOldBackups(keepCount?: number): Promise<number>` — Clean old backups, keeping only the most recent N.
<a id="member-getbackupdir"></a>
- `getBackupDir(): string` — Get the path to the backup directory.
<a id="member-ingest"></a>
- `ingest(input: IngestInput | IngestInput[], options?: IngestOptions): Promise<IngestResult>` — Ingest pre-normalized conversation data: chunk entities first, then an `ingest-<id>` manifest entity, then one `derived_from` relation per chunk entity.
<a id="member-splittranscript"></a>
- `splitTranscript(content: string, options?: SplitOptions): SplitResult` — Split a transcript into sessions at the first delimiter that matches. Pure: it writes nothing.
<a id="member-visualizegraph"></a>
- `visualizeGraph(options?: VisualizeOptions): Promise<string>` — Generate a self-contained D3 HTML page of the graph. `outputPath` gets the check of the export writers: a `..` segment throws a `FileOperationError` before any work, and the path is not confined to a base directory.

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestOptions`](IngestOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L876`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L876)

<!-- END GENERATED -->
