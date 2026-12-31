[MemoryJS Reference](../../index.md) / features

# features

<!-- BEGIN GENERATED (api-docs-gen) -->

138 public exports in category **features**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) | const | Longest commit message of the AMR tool and CLI surfaces, in characters. |
| [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) | const | The one place for every git runner default. |
| [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) | const | The one place for every reader default. |
| [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) | const | The one place for the sync defaults. |
| [`AmrBatchResult`](AmrBatchResult.md) | type | Result of {@link writeAmrFiles}. A refusal of one file names that file in `path`. A refusal of the repository (root, clean tree, git) has no |
| [`AmrCheckOptions`](AmrCheckOptions.md) | interface | Options of {@link checkAmr}: the reader options plus the secret patterns. |
| [`AmrCheckReport`](AmrCheckReport.md) | interface | Result of {@link checkAmr}. |
| [`AmrContext`](AmrContext.md) | interface | Result of {@link loadAmrContext}. |
| [`AmrDocument`](AmrDocument.md) | interface | A parsed AMR document. |
| [`AmrEditOptions`](AmrEditOptions.md) | interface | Options of {@link commitAmrEdits}. |
| [`AmrEntry`](AmrEntry.md) | interface | Parsed content of a bullet entry. |
| [`AmrEntryEdit`](AmrEntryEdit.md) | interface | One entry edit for {@link setEntries}. |
| [`AmrEol`](AmrEol.md) | type | Line terminator that a physical line can store. |
| [`AmrExportReport`](AmrExportReport.md) | interface | Report of {@link exportAmr}. Dry and real runs return deep-equal reports. |
| [`AmrFileRefusal`](AmrFileRefusal.md) | type | A refusal of one file, before any write. |
| [`AmrFileReport`](AmrFileReport.md) | interface | Result of a sync: a graph change or an export write. |
| [`AmrFileText`](AmrFileText.md) | interface | One file of a batch write. |
| [`AmrGitError`](AmrGitError.md) | class | Error of the git runner. The message never holds an absolute path. |
| [`AmrGitErrorCode`](AmrGitErrorCode.md) | type | Code of an {@link AmrGitError}. |
| [`AmrImportEntity`](AmrImportEntity.md) | interface | One entity entry of {@link importAmr}. |
| [`AmrImportOptions`](AmrImportOptions.md) | interface | Options of {@link importAmr}. |
| [`AmrImportReport`](AmrImportReport.md) | interface | Report of {@link importAmr}. Dry and real runs return deep-equal reports. |
| [`AmrIssue`](AmrIssue.md) | interface | One problem that {@link checkAmr} found. |
| [`AmrIssueCode`](AmrIssueCode.md) | type | Code of one {@link AmrIssue}. |
| [`AmrLine`](AmrLine.md) | interface | One physical line of an AMR document. |
| [`AmrLineKind`](AmrLineKind.md) | type | Kind of one physical line in an AMR document. |
| [`AmrLinkCheck`](AmrLinkCheck.md) | type | Result of {@link checkAmrLink}. |
| [`AmrLinkReason`](AmrLinkReason.md) | type | Why a link or a path is refused. |
| [`amrPathForEntity`](amrPathForEntity.md) | function | Give the base path of an entity that has no file. |
| [`AmrReaderOptions`](AmrReaderOptions.md) | interface | Limits for the reader. Every function takes a partial object over these defaults. |
| [`AmrReadResult`](AmrReadResult.md) | type | Result of {@link readAmrFile}. `code` is a short error code (for example `EBUSY`), never a path. |
| [`AmrSyncDefaults`](AmrSyncDefaults.md) | interface | Defaults of the sync. One place. |
| [`AmrSyncMode`](AmrSyncMode.md) | type | Export and import mode for observations. |
| [`AmrSyncOptions`](AmrSyncOptions.md) | interface | Options of the sync. Every field has a default in {@link AMR_SYNC_DEFAULTS}. |
| [`AmrWriteOptions`](AmrWriteOptions.md) | interface | Options of {@link writeAmrFile}. |
| [`AmrWriteReason`](AmrWriteReason.md) | type | Why a write is refused or fails. |
| [`AmrWriteResult`](AmrWriteResult.md) | type | Result of {@link writeAmrFile}. |
| [`AnalyticsManager`](AnalyticsManager.md) | class | Manages analytics operations for the knowledge graph. |
| [`ArchiveCriteria`](ArchiveCriteria.md) | interface | Criteria for archiving entities. |
| [`ArchiveManager`](ArchiveManager.md) | class | Manages archive operations for the knowledge graph. |
| [`ArchiveOptions`](ArchiveOptions.md) | interface | Options for archive operations. Phase 9B: Extended with LongRunningOperationOptions. |
| [`ArchiveResult`](ArchiveResult.md) | interface | Result of archive operation. Extends ArchiveResultExtended with compression statistics. |
| [`AuditEntry`](AuditEntry.md) | interface | A single audit log entry capturing before/after state of an operation. |
| [`AuditFilter`](AuditFilter.md) | interface | Filter options for querying audit entries. |
| [`AuditLog`](AuditLog.md) | class | Manages the persistent audit log for knowledge graph operations. |
| [`AuditOperation`](AuditOperation.md) | type | Operations that can be audited. |
| [`AuditStats`](AuditStats.md) | interface | Summary statistics for the audit log. |
| [`AutoLinker`](AutoLinker.md) | class | Automatically detects entity mentions in observation text and creates relations. |
| [`AutoLinkOptions`](AutoLinkOptions.md) | interface | Configuration options for auto-linking behavior. |
| [`AutoLinkResult`](AutoLinkResult.md) | interface | Result of an auto-link operation. |
| [`BackupInfo`](BackupInfo.md) | interface | One backup file on disk, with its path, metadata and size. |
| [`BackupMetadata`](BackupMetadata.md) | interface | Metadata that a backup file records: time, graph counts, size and compression. |
| [`checkAmr`](checkAmr.md) | function | Check a whole memory repo and report every problem with its file and line. `checkAmr` reads each walked file once. `checkAmr` resolves link  |
| [`checkAmrLink`](checkAmrLink.md) | function | Check one raw link before any path work. The first failing rule gives the reason. |
| [`checkAmrWritePath`](checkAmrWritePath.md) | function | Check where one file would go, without a write: the segment spelling, the confinement of the deepest existing ancestor, the ignored names an |
| [`checkFileText`](checkFileText.md) | function | Check one file and its commit message: path rules, size and secret scan. It writes nothing and reads nothing. The writers and the export use |
| [`commitAmrEdits`](commitAmrEdits.md) | function | Commit the hand edits of a repository in one commit. Every changed file (modified, added or untracked) must pass the guards of {@link writeA |
| [`CompressionManager`](CompressionManager.md) | class | Manages compression operations for the knowledge graph. |
| [`Contradiction`](Contradiction.md) | interface | A pair of observations that are semantically close but not identical. |
| [`ContradictionDetector`](ContradictionDetector.md) | class | Finds new observations that contradict existing observations on an entity. |
| [`createObservableDataModelFromGraph`](createObservableDataModelFromGraph.md) | function | Create an `ObservableDataModel`-compatible adapter that reads its state from a memoryjs `GraphStorage` via a caller-provided `GraphProjectio |
| [`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) | const | Built-in patterns. Each source is anchored on a fixed prefix and has no nested repeat, so a match runs in linear time. The scan works line b |
| [`exportAmr`](exportAmr.md) | function | Export graph entities to the memory repo. The write is one commit, and the commit runs only when `dryRun` is false. Every refusal is decided |
| [`ExportFormat`](ExportFormat.md) | type | Output formats that the export operations support. |
| [`ExtractedFact`](ExtractedFact.md) | interface | A structured fact extracted from observation text. |
| [`extractLinks`](extractLinks.md) | function | Lists wiki link targets. Code spans are skipped. A link target is the text before `\|` and before `#`, trimmed. Empty targets are dropped. |
| [`FactExtractionOptions`](FactExtractionOptions.md) | interface | Options for fact extraction. |
| [`FactExtractionResult`](FactExtractionResult.md) | interface | Result of extracting and persisting facts. |
| [`FactExtractor`](FactExtractor.md) | class | Fact Extractor extracts structured facts from observation text. |
| [`findCaseDuplicates`](findCaseDuplicates.md) | function | Group paths that are equal after NFC normalisation and lower case. |
| [`formatEntryText`](formatEntryText.md) | function | Escapes entry text and writes metadata as one trailing group. |
| [`FreshnessManager`](FreshnessManager.md) | class | Manages temporal governance and freshness auditing for knowledge-graph entities. |
| [`FreshnessManagerConfig`](FreshnessManagerConfig.md) | interface | Configuration for FreshnessManager. |
| [`FreshnessReport`](FreshnessReport.md) | interface | A freshness report categorising all entities in storage. |
| [`FrontMatterParse`](FrontMatterParse.md) | interface | Result of {@link parseFrontMatter}. |
| [`FrontMatterValues`](FrontMatterValues.md) | type | Values of a front matter block: scalars or lists of strings. |
| [`GitCleanCheck`](GitCleanCheck.md) | type | Result of {@link GitRunner.checkClean}. |
| [`GitCommitResult`](GitCommitResult.md) | type | Result of {@link GitRunner.commitFiles}. |
| [`GitRunner`](GitRunner.md) | class | Runs the allow-listed git commands of one repository root. |
| [`GitRunnerConfig`](GitRunnerConfig.md) | interface | Settings of a {@link GitRunner}. Every field has one default in {@link AMR_GIT_DEFAULTS}. |
| [`GitRunResult`](GitRunResult.md) | interface | Result of one git child. |
| [`GovernanceActor`](GovernanceActor.md) | interface | The identity on whose behalf a governed write runs. |
| [`GovernanceError`](GovernanceError.md) | class | Thrown when a {@link GovernancePolicy} blocks an operation. |
| [`GovernanceManager`](GovernanceManager.md) | class | Applies governance policy, audit logging and rollback to graph mutations. |
| [`GovernanceManagerOptions`](GovernanceManagerOptions.md) | interface | Manages policy enforcement, audit logging, and operation rollback for the Dynamic Memory Governance system. |
| [`GovernanceOperationOptions`](GovernanceOperationOptions.md) | interface | Options for operations performed within a governance transaction. |
| [`GovernancePolicy`](GovernancePolicy.md) | interface | Governance policy that controls which operations are permitted. |
| [`GovernanceTransaction`](GovernanceTransaction.md) | class | A governance-wrapped transaction providing audited, policy-checked operations. |
| [`GovernanceWriteContext`](GovernanceWriteContext.md) | interface | The context that a governed write passes to a policy as its last argument. Writes through `EntityManager`, `RelationManager` and `Observatio |
| [`GraphProjection`](GraphProjection.md) | type | A projection function that maps a memoryjs graph state (entities + relations) into a flat `Record<string, JSONValue>` view consumable by JSO |
| [`importAmr`](importAmr.md) | function | Import the memory repo into the graph. Each entity runs on its own. Relations are created in a second pass. |
| [`ImportFormat`](ImportFormat.md) | type | Input formats that the import operations support. |
| [`IngestInput`](IngestInput.md) | interface | Conversation input for an ingest run: an ordered list of role-tagged messages. |
| [`IngestOptions`](IngestOptions.md) | interface | Options that control how an ingest run maps messages to entities and observations. |
| [`IngestProduced`](IngestProduced.md) | interface | Artifacts produced by an ingest run, handed to the accurate-mode validator. |
| [`IngestResult`](IngestResult.md) | interface | Counts and details that an ingest run returns. |
| [`IOManager`](IOManager.md) | class | Imports, exports, ingests and backs up the knowledge graph; writes use the supplied managers and governance hooks. |
| [`JSONValue`](JSONValue.md) | type | A JSON round-trippable value. Matches `@json-ui/core`'s `JSONValue` shape exactly; declared inline here to avoid a hard dependency on JSON-U |
| [`KeywordExtractor`](KeywordExtractor.md) | class | Keyword Extractor extracts and scores keywords from text. |
| [`loadAmrContext`](loadAmrContext.md) | function | Load `MEMORY.md` and the files that its bullet links reach, breadth first, into one labelled block. A `MEMORY.md` above `maxTotalBytes` is c |
| [`loadSecretPatterns`](loadSecretPatterns.md) | function | Load the secret patterns. The defaults are used when the environment variable is unset or empty. |
| [`MergeStrategy`](MergeStrategy.md) | type | Conflict rule for an import: replace, skip or merge the existing entity, or fail. |
| [`NormalizationOptions`](NormalizationOptions.md) | interface | Options for observation normalization. |
| [`NormalizationResult`](NormalizationResult.md) | interface | Result of normalizing an observation. |
| [`normalizeObservation`](normalizeObservation.md) | function | Normalise an observation for matching. Each run of whitespace and line separators becomes one space, and the result is trimmed. |
| [`ObservableDataModelAdapterOptions`](ObservableDataModelAdapterOptions.md) | interface | Options for `createObservableDataModelFromGraph`. |
| [`ObservableDataModelShape`](ObservableDataModelShape.md) | interface | Structural match for JSON-UI's `ObservableDataModel` interface from `@json-ui/core`'s `runtime.ts`. Declared locally so the adapter does not |
| [`ObservationNormalizer`](ObservationNormalizer.md) | class | Observation Normalizer transforms observations to self-contained facts. |
| [`parseAmrDocument`](parseAmrDocument.md) | function | Parses an AMR Markdown file into physical lines. Front matter starts on line 1 with `---` and ends at the next `---` line. Trailing spaces a |
| [`ParsedEntryText`](ParsedEntryText.md) | interface | Result of reading the metadata and escapes of one entry text. |
| [`parseEntryText`](parseEntryText.md) | function | Reads the metadata groups and escapes of one entry text. Groups are read right to left while they are consecutive. A group is metadata only  |
| [`parseFrontMatter`](parseFrontMatter.md) | function | Parse the raw front matter body of an AMR document. A line `key: value` gives a scalar. A line `key: [a, b, "c, d"]` gives a list. Blank lin |
| [`PiiRedactionOption`](PiiRedactionOption.md) | interface | Opt-in PII redaction for export and backup surfaces; the live graph is never mutated. |
| [`readAmrFile`](readAmrFile.md) | function | Read one file below `root`. The path must pass the segment rules of {@link checkAmrLink}. A symlink or junction never leaves the root, and n |
| [`ReadOnlyMemoryGraphDataError`](ReadOnlyMemoryGraphDataError.md) | class | Thrown by the adapter's `set()` and `delete()` methods. Durable state writes go through memoryjs's own transaction API (`ctx.governanceManag |
| [`renderAmrDocument`](renderAmrDocument.md) | function | Renders a document back to file text. |
| [`renderFrontMatter`](renderFrontMatter.md) | function | Write a front matter block. Keys keep insertion order, one per line. |
| [`scanForSecrets`](scanForSecrets.md) | function | Scan text for secret patterns. Lines start at 1. Hits come in line order, then in pattern order. |
| [`ScoredKeyword`](ScoredKeyword.md) | interface | A keyword with importance score. |
| [`SecretHit`](SecretHit.md) | interface | One line that matches a secret pattern. |
| [`SecretPattern`](SecretPattern.md) | interface | One secret pattern. `source` is the text of a regular expression. |
| [`SemanticForget`](SemanticForget.md) | class | Deletes an observation by its content. |
| [`SemanticForgetOptions`](SemanticForgetOptions.md) | interface | Options for a forget call: similarity threshold, project scope, dry run and audit agent ID. |
| [`SemanticForgetResult`](SemanticForgetResult.md) | interface | Result of a forget call: the match method, the deleted observations and entities, and the similarity for a semantic match. |
| [`setEntries`](setEntries.md) | function | Replaces the entries of several bullet lines in one pass, with the rules of {@link setEntry}. The result is parsed once, so the cost is line |
| [`setEntry`](setEntry.md) | function | Replaces the entry on one bullet line. The new entry keeps the indent characters, the marker, the whitespace after the marker and the task p |
| [`SplitOptions`](SplitOptions.md) | interface | Options for splitting a transcript into sessions (`minMessages` defaults to 2). |
| [`SplitResult`](SplitResult.md) | interface | Result of a transcript split: session counts and a preview of each kept session. |
| [`StreamingExporter`](StreamingExporter.md) | class | Writes a knowledge graph to a file as JSONL or CSV, one item at a time. |
| [`StreamingExportOptions`](StreamingExportOptions.md) | type | Per-call options for streaming exports; `redactPii` masks PII in a per-entity copy and never changes the graph; `importable` makes `streamCS |
| [`StreamResult`](StreamResult.md) | interface | Result summary of a streaming export: bytes written, entity and relation counts, duration. |
| [`SYSTEM_WRITER_PREFIX`](SYSTEM_WRITER_PREFIX.md) | const | The prefix of every system-writer actor id. A policy matches it to allow or deny maintenance writes. |
| [`TagManager`](TagManager.md) | class | Manages tag alias system for synonym mapping. |
| [`validateSecretPatterns`](validateSecretPatterns.md) | function | Check a parsed list of secret patterns. |
| [`VisualizeOptions`](VisualizeOptions.md) | interface | Options for the HTML graph visualization; without `outputPath` the HTML is only returned, and a `..` segment in it is refused. |
| [`walkAmrMarkdown`](walkAmrMarkdown.md) | function | List every Markdown file below a memory root, with no file budget. The walk skips the ignored names and symbolic links, and reports each pat |
| [`writeAmrFile`](writeAmrFile.md) | function | Write one AMR file, check it for secrets, and commit it alone. It is a batch of one file through {@link writeAmrFiles}, so both writers shar |
| [`writeAmrFiles`](writeAmrFiles.md) | function | Write several AMR files and commit them together, with one commit. The guards are those of {@link writeAmrFile}. Every file is checked and p |

<!-- END GENERATED -->
