/**
 * Features Module Barrel Export
 * Phase 4: Re-extracted specialized managers for single responsibility
 * Phase 7: Added streaming export utilities
 */

export { TagManager } from './TagManager.js';
export {
  IOManager,
  type ExportFormat,
  type ImportFormat,
  type MergeStrategy,
  type BackupMetadata,
  type BackupInfo,
  type IngestInput,
  type IngestOptions,
  type IngestResult,
  type IngestProduced,
  type SplitOptions,
  type SplitResult,
  type VisualizeOptions,
  type PiiRedactionOption,
} from './IOManager.js';
export { AnalyticsManager } from './AnalyticsManager.js';
export { CompressionManager } from './CompressionManager.js';
export {
  ArchiveManager,
  type ArchiveCriteria,
  type ArchiveOptions,
  type ArchiveResult,
} from './ArchiveManager.js';
export {
  StreamingExporter,
  type StreamResult,
  type StreamingExportOptions,
} from './StreamingExporter.js';

// Phase 2C: Auto-Linking
export {
  AutoLinker,
  type AutoLinkOptions,
  type AutoLinkResult,
} from './AutoLinker.js';

// Phase 3B: Fact Extraction
export {
  FactExtractor,
  type ExtractedFact,
  type FactExtractionOptions,
  type FactExtractionResult,
} from './FactExtractor.js';

// Phase 11 Sprint 5: Semantic Compression
export {
  ObservationNormalizer,
  type NormalizationOptions,
  type NormalizationResult,
} from './ObservationNormalizer.js';
export {
  KeywordExtractor,
  type ScoredKeyword,
} from './KeywordExtractor.js';

// Feature 8: Dynamic Memory Governance
export {
  AuditLog,
  type AuditEntry,
  type AuditOperation,
  type AuditFilter,
  type AuditStats,
} from './AuditLog.js';
export {
  GovernanceManager,
  GovernanceTransaction,
  GovernanceError,
  SYSTEM_WRITER_PREFIX,
  type GovernanceActor,
  type GovernanceWriteContext,
  type GovernanceManagerOptions,
  type GovernancePolicy,
  type GovernanceOperationOptions,
} from './GovernanceManager.js';

// Freshness Management
export {
  FreshnessManager,
  type FreshnessManagerConfig,
  type FreshnessReport,
} from './FreshnessManager.js';

// Feature 2: Contradiction Detection (v1.8.0)
export { ContradictionDetector } from './ContradictionDetector.js';
export type { Contradiction } from './ContradictionDetector.js';

// Feature 3: Semantic Forget (v1.8.0)
export { SemanticForget } from './SemanticForget.js';
export type { SemanticForgetResult, SemanticForgetOptions } from './SemanticForget.js';

// v1.10.0: ObservableDataModel adapter for JSON-UI DataProvider integration
// (Neural Computer Path C — React + headless renderer sharing state).
export {
  createObservableDataModelFromGraph,
  ReadOnlyMemoryGraphDataError,
  type ObservableDataModelShape,
  type ObservableDataModelAdapterOptions,
  type GraphProjection,
  type JSONValue,
} from './ObservableDataModelAdapter.js';

// Agent Memory Repo codec (experimental)
export {
  parseEntryText,
  formatEntryText,
  extractLinks,
  parseAmrDocument,
  renderAmrDocument,
  setEntry,
  setEntries,
  type AmrEntryEdit,
  type AmrEol,
  type AmrLineKind,
  type AmrEntry,
  type AmrLine,
  type AmrDocument,
  type ParsedEntryText,
  AMR_READER_DEFAULTS,
  checkAmrLink,
  readAmrFile,
  loadAmrContext,
  findCaseDuplicates,
  checkAmr,
  type AmrCheckOptions,
  type AmrReaderOptions,
  type AmrLinkCheck,
  type AmrLinkReason,
  type AmrReadResult,
  type AmrContext,
  type AmrIssue,
  type AmrIssueCode,
  type AmrCheckReport,
  AMR_GIT_DEFAULTS,
  AmrGitError,
  GitRunner,
  type GitRunnerConfig,
  type GitRunResult,
  type GitCleanCheck,
  type GitCommitResult,
  type AmrGitErrorCode,
  DEFAULT_SECRET_PATTERNS,
  loadSecretPatterns,
  scanForSecrets,
  validateSecretPatterns,
  type SecretPattern,
  type SecretHit,
  writeAmrFile,
  writeAmrFiles,
  commitAmrEdits,
  AMR_COMMIT_MESSAGE_MAX_CHARS,
  checkAmrWritePath,
  checkFileText,
  type AmrFileRefusal,
  type AmrWriteOptions,
  type AmrWriteResult,
  type AmrWriteReason,
  type AmrFileText,
  type AmrBatchResult,
  type AmrEditOptions,
  parseFrontMatter,
  renderFrontMatter,
  type FrontMatterValues,
  type FrontMatterParse,
  AMR_SYNC_DEFAULTS,
  amrPathForEntity,
  exportAmr,
  importAmr,
  normalizeObservation,
  type AmrSyncDefaults,
  type AmrSyncMode,
  type AmrSyncOptions,
  type AmrFileReport,
  type AmrExportReport,
  type AmrImportEntity,
  type AmrImportOptions,
  type AmrImportReport,
  walkAmrMarkdown,
} from './amr/index.js';
