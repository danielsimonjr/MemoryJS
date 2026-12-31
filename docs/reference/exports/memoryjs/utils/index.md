[MemoryJS Reference](../../index.md) / utils

# utils

<!-- BEGIN GENERATED (api-docs-gen) -->

312 public exports in category **utils**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AcquireOptions`](AcquireOptions.md) | interface | Options for a single {@link AsyncMutex.acquire} call. |
| [`AddObservationInput`](AddObservationInput.md) | type | Validated input for observations to add. The type comes from its Zod schema. |
| [`AddObservationInputSchema`](AddObservationInputSchema.md) | const | Single observation input for add operations. Empty contents array is allowed (no-op). |
| [`AddObservationsInputSchema`](AddObservationsInputSchema.md) | const | Batch observation addition validation. Empty array is allowed (no-op). |
| [`addToSetBucket`](addToSetBucket.md) | function | Adds `value` to the Set stored under `key`, creating the Set when the key is absent. |
| [`addUniqueTags`](addUniqueTags.md) | function | Adds new tags to an existing tag array, avoiding duplicates. All tags are normalized to lowercase. |
| [`all`](all.md) | function | Combine multiple rules for the same field. |
| [`allRelationsValidMetadata`](allRelationsValidMetadata.md) | function | Check if all relations are valid. |
| [`applyPagination`](applyPagination.md) | function | Applies pagination to an array of items. |
| [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) | type | Validated input for archive criteria. The type comes from its Zod schema. |
| [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) | const | Archive criteria validation. All fields are optional - the manager handles the case when no criteria provided. |
| [`assertNonEmptyString`](assertNonEmptyString.md) | function | Assert that a value is a string with at least one non-whitespace character. |
| [`asWarning`](asWarning.md) | function | Create a warning (non-blocking) version of a rule. |
| [`AsyncMutex`](AsyncMutex.md) | class | FIFO promise mutex with a bounded queue, a head-of-queue timeout, per-request cancellation and idempotent release functions. |
| [`AsyncMutexOptions`](AsyncMutexOptions.md) | interface | Async Mutex |
| [`AttributionRequiredError`](AttributionRequiredError.md) | class | Error thrown when a write through `CollaborationAuditEnforcer` is attempted without an `agentId` while `MEMORY_AUDIT_ATTRIBUTION_REQUIRED=tr |
| [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md) | const | Batch entity creation validation. Validates array of entities with maximum constraints. Empty arrays are allowed (no-op). |
| [`BatchCreateRelationsSchema`](BatchCreateRelationsSchema.md) | const | Batch relation creation validation. Validates array of relations with maximum constraints. Empty arrays are allowed (no-op). |
| [`BatchItemResult`](BatchItemResult.md) | interface | Result for a single item in the batch. |
| [`batchProcess`](batchProcess.md) | function | Process items in parallel batches with progress tracking. |
| [`BatchProcessor`](BatchProcessor.md) | class | BatchProcessor - Generic batch processing with parallel execution |
| [`BatchProcessorOptions`](BatchProcessorOptions.md) | interface | Options for batch processing. |
| [`BatchProcessResult`](BatchProcessResult.md) | interface | Overall result of batch processing. |
| [`batchProcessViaWorkers`](batchProcessViaWorkers.md) | function | Batch-process `items` by submitting one task per item to the named worker pool. Tasks share the manager's priority queue so a higher-priorit |
| [`BatchProgress`](BatchProgress.md) | interface | Progress information for batch processing. |
| [`BatchProgressCallback`](BatchProgressCallback.md) | type | Progress callback function type. |
| [`borrowGraphView`](borrowGraphView.md) | function | Return the read view of a live cached graph. |
| [`buildTFVector`](buildTFVector.md) | function | Build a term frequency vector from tokens. |
| [`CachePressureCoordinator`](CachePressureCoordinator.md) | class | Coordinates eviction across registered caches when the global entry budget is exceeded. |
| [`CachePressureSnapshot`](CachePressureSnapshot.md) | interface | Read-only snapshot of coordinator state. |
| [`CacheStats`](CacheStats.md) | interface | Cache statistics for monitoring. |
| [`calculateIDF`](calculateIDF.md) | function | Calculate Inverse Document Frequency (IDF) for a term across documents. |
| [`calculateIDFFromTokenSets`](calculateIDFFromTokenSets.md) | function | Calculate Inverse Document Frequency (IDF) from pre-tokenized documents. |
| [`calculateTextSimilarity`](calculateTextSimilarity.md) | function | Calculate text similarity between two strings using TF-IDF cosine similarity. |
| [`calculateTF`](calculateTF.md) | function | Calculate Term Frequency (TF) for a term in a document. |
| [`calculateTFFromTokens`](calculateTFFromTokens.md) | function | Calculate Term Frequency (TF) from pre-tokenized documents. |
| [`calculateTFIDF`](calculateTFIDF.md) | function | Calculate TF-IDF score for a term in a document. |
| [`checkCancellation`](checkCancellation.md) | function | Check if an operation has been cancelled via AbortSignal. Throws OperationCancelledError if the signal is aborted. |
| [`chunkArray`](chunkArray.md) | function | Chunk an array into smaller arrays of specified size. |
| [`cleanupAllCaches`](cleanupAllCaches.md) | function | Clean up expired entries in all caches. |
| [`clearAllSearchCaches`](clearAllSearchCaches.md) | function | Clear all search caches. |
| [`clearMapWithFlushRollback`](clearMapWithFlushRollback.md) | function | Clears `cache` and flushes. On flush failure, puts the snapshotted entries back in their previous order and rethrows. An empty cache returns |
| [`CommonSearchFilters`](CommonSearchFilters.md) | interface | Common search filters that can be applied to entities. |
| [`ComponentMemoryUsage`](ComponentMemoryUsage.md) | interface | Memory usage for a single component. |
| [`compress`](compress.md) | function | Compress data using brotli algorithm. |
| [`CompressedCache`](CompressedCache.md) | class | LRU cache with automatic compression of old entries. |
| [`CompressedCacheOptions`](CompressedCacheOptions.md) | interface | Options for CompressedCache configuration. |
| [`CompressedCacheStats`](CompressedCacheStats.md) | interface | Statistics about the cache state. |
| [`CompressedMap`](CompressedMap.md) | class | A map that keeps recent entries uncompressed and compresses older entries. |
| [`CompressedMapOptions`](CompressedMapOptions.md) | interface | Options for a `CompressedMap`. |
| [`compressFile`](compressFile.md) | function | Compress a file and write the result to disk. |
| [`COMPRESSION_CONFIG`](COMPRESSION_CONFIG.md) | const | Brotli compression configuration constants. Brotli is built into Node.js >=11.7.0 via the zlib module. No external dependencies required. |
| [`CompressionMetadata`](CompressionMetadata.md) | interface | Metadata about a compressed file for storage alongside the compressed data. |
| [`CompressionOptions`](CompressionOptions.md) | interface | Options for compression operations. |
| [`CompressionQuality`](CompressionQuality.md) | type | Type representing valid brotli quality levels used in the application. |
| [`CompressionResult`](CompressionResult.md) | interface | Result of a compression operation. |
| [`compressToBase64`](compressToBase64.md) | function | Compress a string and return base64-encoded result. Useful for embedding compressed data in JSON responses. |
| [`cosineSimilarity`](cosineSimilarity.md) | function | Calculate cosine similarity between two numeric vectors. |
| [`CreateEntityInput`](CreateEntityInput.md) | type | Validated input for an entity to create. The type comes from its Zod schema. |
| [`CreateEntitySchema`](CreateEntitySchema.md) | const | Entity creation input schema. Used for validating user input when creating new entities. Timestamps are optional and will be auto-generated  |
| [`createMetadata`](createMetadata.md) | function | Create metadata object for a compression result. This metadata should be stored alongside compressed files for integrity verification and re |
| [`createProgress`](createProgress.md) | function | Create a progress object for reporting. |
| [`createProgressReporter`](createProgressReporter.md) | function | Create a throttled progress reporter to avoid excessive callback invocations. Returns undefined if no callback is provided. |
| [`CreateRelationInput`](CreateRelationInput.md) | type | Validated input for a relation to create. The type comes from its Zod schema. |
| [`CreateRelationSchema`](CreateRelationSchema.md) | const | Relation creation input schema. Used for validating user input when creating new relations. Timestamps are optional and will be auto-generat |
| [`createUncompressedMetadata`](createUncompressedMetadata.md) | function | Create metadata for uncompressed data. Useful for consistent metadata format when compression is disabled. |
| [`custom`](custom.md) | function | Custom validator with user-provided function. |
| [`customSync`](customSync.md) | function | Synchronous custom validator. |
| [`CycleDetectedError`](CycleDetectedError.md) | class | Error thrown when a cycle is detected in hierarchies. |
| [`DateRange`](DateRange.md) | type | Validated input for a date range. The type comes from its Zod schema. |
| [`DateRangeSchema`](DateRangeSchema.md) | const | Date range validation for search filters. |
| [`debounce`](debounce.md) | function | Create a debounced version of a function. |
| [`decompress`](decompress.md) | function | Decompress brotli-compressed data. |
| [`decompressFile`](decompressFile.md) | function | Decompress a file and write the result to disk. |
| [`decompressFromBase64`](decompressFromBase64.md) | function | Decompress base64-encoded compressed data. Counterpart to compressToBase64. |
| [`deepCopyPlain`](deepCopyPlain.md) | function | Deep-copy plain JSON-shaped data. |
| [`deepFreeze`](deepFreeze.md) | function | Recursively freeze `value` and every nested object. |
| [`DEFAULT_BASE_DIR`](DEFAULT_BASE_DIR.md) | const | Default base directory relative to the compiled code. |
| [`DEFAULT_DUPLICATE_THRESHOLD`](DEFAULT_DUPLICATE_THRESHOLD.md) | const | Default threshold for duplicate detection (80% similarity required). |
| [`DEFAULT_FILE_NAMES`](DEFAULT_FILE_NAMES.md) | const | Default file names used by the memory system. |
| [`defaultMemoryPath`](defaultMemoryPath.md) | const | Default memory file path (in current working directory). Uses process.cwd() to ensure the path is relative to the consuming project, not the |
| [`deleteFromMapWithFlushRollback`](deleteFromMapWithFlushRollback.md) | function | Removes `key` from `cache` and flushes. Returns `false` without flushing when the key is absent. On flush failure, clears `cache`, restores  |
| [`DeleteObservationInput`](DeleteObservationInput.md) | type | Validated input for observations to delete. The type comes from its Zod schema. |
| [`DeleteObservationInputSchema`](DeleteObservationInputSchema.md) | const | Single observation deletion input. Empty observations array is allowed (no-op). Non-existent entities are silently skipped by the manager. |
| [`DeleteObservationsInputSchema`](DeleteObservationsInputSchema.md) | const | Batch observation deletion validation. Empty array is allowed (no-op). |
| [`DeleteRelationsSchema`](DeleteRelationsSchema.md) | const | *Unverified: no doc comment* |
| [`DiagnosticsOptions`](DiagnosticsOptions.md) | interface | Options for `ctx.diagnostics()`. Everything is opt-in; the no-argument call keeps the report shape it had before these options existed. |
| [`DiagnosticsReport`](DiagnosticsReport.md) | interface | A diagnostics snapshot: index health, entity counts and optional tier statistics. |
| [`DuplicateEntityError`](DuplicateEntityError.md) | class | Error thrown when attempting to create a duplicate entity. |
| [`email`](email.md) | function | Require a field to be a valid email address. |
| [`ENGLISH_STOPWORDS_SMALL`](ENGLISH_STOPWORDS_SMALL.md) | const | Common English stopwords (conservative list). Retains short but meaningful tokens such as "PR", "AI" and "go", and drops function words such |
| [`ensureMemoryFilePath`](ensureMemoryFilePath.md) | function | Ensure memory file path with backward compatibility migration. |
| [`entityExists`](entityExists.md) | function | Checks if an entity exists in the graph. |
| [`EntityInput`](EntityInput.md) | type | Validated input for an entity. The type comes from its Zod schema. |
| [`EntityNamesSchema`](EntityNamesSchema.md) | const | Entity name array validation for batch deletion. |
| [`EntityNotFoundError`](EntityNotFoundError.md) | class | Error thrown when an entity is not found. |
| [`entityPassesFilters`](entityPassesFilters.md) | function | Checks if an entity passes all the specified filters. Short-circuits on first failing filter for performance. |
| [`EntityRuleResult`](EntityRuleResult.md) | interface | Result of a single rule validation. |
| [`EntitySchema`](EntitySchema.md) | const | Complete Entity schema with all fields. Used for validating full entity objects including timestamps. |
| [`EntityValidationIssue`](EntityValidationIssue.md) | interface | A validation issue found during entity validation. Named distinctly from ValidationIssue in types.ts (which is for graph validation). |
| [`EntityValidationResult`](EntityValidationResult.md) | interface | Complete validation result for an entity. |
| [`EntityValidationRule`](EntityValidationRule.md) | interface | A validation rule for entities. |
| [`EntityValidator`](EntityValidator.md) | class | Validates entities against configurable rules. |
| [`EntityValidatorConfig`](EntityValidatorConfig.md) | interface | Configuration for an `EntityValidator`. |
| [`ENV_VARS`](ENV_VARS.md) | const | Environment variable names used for configuration. |
| [`EnvNumberBounds`](EnvNumberBounds.md) | interface | Bounds accepted by {@link readEnvNumber}. |
| [`EnvStrictIntBounds`](EnvStrictIntBounds.md) | interface | Inclusive bounds accepted by {@link readEnvStrictInt}. |
| [`ErrorCode`](ErrorCode.md) | enum | Custom error types for knowledge graph operations. |
| [`ErrorOptions`](ErrorOptions.md) | interface | Optional details for a `KnowledgeGraphError`: context, suggestions and the cause. |
| [`escapeCsvFormula`](escapeCsvFormula.md) | function | Escapes a CSV field to prevent formula injection attacks. Prepends a single quote to values that start with dangerous characters. A value th |
| [`estimateTokensFromText`](estimateTokensFromText.md) | function | Estimate the token count of a text as `ceil(wordCount * multiplier)`. |
| [`executeWithPhases`](executeWithPhases.md) | function | Execute an operation with multiple distinct phases. Useful when an operation has multiple distinct phases with different weights. |
| [`ExportError`](ExportError.md) | class | Error thrown when an export operation fails. |
| [`ExportFilterInput`](ExportFilterInput.md) | type | Validated input for an export filter. The type comes from its Zod schema. |
| [`ExportFilterSchema`](ExportFilterSchema.md) | const | Export filter validation. |
| [`ExportFormatSchema`](ExportFormatSchema.md) | const | Export format validation. |
| [`ExtendedExportFormatInput`](ExtendedExportFormatInput.md) | type | Validated input for an export format. The type comes from its Zod schema. |
| [`ExtendedExportFormatSchema`](ExtendedExportFormatSchema.md) | const | Export format validation (includes all output formats). |
| [`ExtendedPoolStats`](ExtendedPoolStats.md) | interface | Runtime statistics of a pool, with the execution totals that the manager records. |
| [`FILE_EXTENSIONS`](FILE_EXTENSIONS.md) | const | File extensions used by the memory system. |
| [`FILE_SUFFIXES`](FILE_SUFFIXES.md) | const | File name suffixes for auxiliary data files. These suffixes are appended to the base memory file name. |
| [`FileOperationError`](FileOperationError.md) | class | Error thrown when a file operation fails. |
| [`filterByCreatedDate`](filterByCreatedDate.md) | function | Filters entities by creation date range. |
| [`filterByEntityType`](filterByEntityType.md) | function | Filters entities by entity type. |
| [`filterByImportance`](filterByImportance.md) | function | Filters entities by importance range. Returns all entities if no importance filters are specified. |
| [`filterByModifiedDate`](filterByModifiedDate.md) | function | Filters entities by last modified date range. |
| [`filterByTags`](filterByTags.md) | function | Filters entities by tag match. Returns all entities if searchTags is empty or undefined. |
| [`filterParallel`](filterParallel.md) | function | Filter items in parallel with a concurrency limit. |
| [`findEntitiesByNames`](findEntitiesByNames.md) | function | Finds multiple entities by name. |
| [`findEntityByName`](findEntityByName.md) | function | Finds an entity by name in the graph. Overloaded to provide type-safe returns based on throwIfNotFound parameter. Finds an entity by exact n |
| [`fnv1aHash`](fnv1aHash.md) | function | FNV-1a hash function for fast string hashing. |
| [`forEachSearchCache`](forEachSearchCache.md) | function | Calls `fn` once for each global search cache, in the order basic, ranked, boolean, fuzzy. |
| [`formatErrorResponse`](formatErrorResponse.md) | function | Formats an error as an MCP tool response with isError flag. |
| [`formatRawResponse`](formatRawResponse.md) | function | Formats raw string content as an MCP tool response. Use for export formats that return pre-formatted strings (markdown, CSV, etc.) |
| [`formatTextResponse`](formatTextResponse.md) | function | Formats a simple text message as an MCP tool response. Use for success messages that don't need JSON formatting. |
| [`formatToolResponse`](formatToolResponse.md) | function | Formats data as an MCP tool response with JSON content. Centralizes the response format to ensure consistency and reduce duplication. |
| [`formatZodErrors`](formatZodErrors.md) | function | Formats the issues of a failed parse into human-readable strings. |
| [`generateSuggestions`](generateSuggestions.md) | function | Generate context-specific suggestions based on error code and context. |
| [`getAllCacheStats`](getAllCacheStats.md) | function | Get combined statistics for all caches. |
| [`getCompressionRatio`](getCompressionRatio.md) | function | Calculate compression ratio. |
| [`getCurrentTimestamp`](getCurrentTimestamp.md) | function | Get current timestamp in ISO 8601 format. |
| [`getEntityIndex`](getEntityIndex.md) | function | Gets the index of an entity in the graph's entities array. |
| [`getEntityNameSet`](getEntityNameSet.md) | function | Gets all entity names as a Set for fast lookup. |
| [`getPaginationMeta`](getPaginationMeta.md) | function | Calculates pagination metadata for a result set. |
| [`getPoolStats`](getPoolStats.md) | function | Get statistics about the worker pool. |
| [`getQuickHint`](getQuickHint.md) | function | Get a single-line recovery hint for an error code. |
| [`getWorkerPoolManager`](getWorkerPoolManager.md) | function | Convenience function to get the WorkerPoolManager singleton. |
| [`getWorkerTaskManager`](getWorkerTaskManager.md) | function | Returns the shared default `WorkerTaskManager`. |
| [`globalMemoryMonitor`](globalMemoryMonitor.md) | const | Singleton instance for global memory monitoring. |
| [`GRAPH_LIMITS`](GRAPH_LIMITS.md) | const | Graph size limits to prevent resource exhaustion and ensure performance. These limits help maintain system stability and responsiveness. |
| [`groupEntitiesByType`](groupEntitiesByType.md) | function | Groups entities by their type. |
| [`hasAllTags`](hasAllTags.md) | function | Checks if entity tags include ALL of the specified required tags. |
| [`hasBrotliExtension`](hasBrotliExtension.md) | function | Check if a file path indicates brotli compression based on extension. |
| [`hasConfidence`](hasConfidence.md) | function | Check if a relation has a confidence score. |
| [`hasMatchingTag`](hasMatchingTag.md) | function | Checks if an entity's tags include any of the specified search tags. Both inputs are normalized before comparison. |
| [`ICompressionAdapter`](ICompressionAdapter.md) | interface | Synchronous compress / decompress pair. Implementations are expected to round-trip every byte sequence: `decompress(compress(x)) === x` for  |
| [`IIndexHealth`](IIndexHealth.md) | interface | Implemented by anything that can report its current health. |
| [`IMPORTANCE_RANGE`](IMPORTANCE_RANGE.md) | const | Entity importance range validation constants. Importance is used to prioritize entities (0 = lowest, 10 = highest). |
| [`ImportError`](ImportError.md) | class | Error thrown when an import operation fails. |
| [`ImportFormatInput`](ImportFormatInput.md) | type | Validated input for an import format. The type comes from its Zod schema. |
| [`ImportFormatSchema`](ImportFormatSchema.md) | const | Import format validation. |
| [`IndexHealthMonitor`](IndexHealthMonitor.md) | class | Collects health snapshots from configured index sources. |
| [`IndexHealthReport`](IndexHealthReport.md) | interface | Aggregate health report covering every index `ManagerContext` knows about. |
| [`IndexHealthSnapshot`](IndexHealthSnapshot.md) | interface | A single index's health snapshot. Implementers may add provider-specific fields via the `extras` bag without breaking the aggregator. |
| [`IndexHealthSources`](IndexHealthSources.md) | interface | Sources the monitor reads. Each is optional so callers can wire only the subsystems they have available. |
| [`InsufficientEntitiesError`](InsufficientEntitiesError.md) | class | Error thrown when insufficient entities are provided. |
| [`InvalidImportanceError`](InvalidImportanceError.md) | class | Error thrown when an invalid importance value is provided. |
| [`isBidirectionalRelation`](isBidirectionalRelation.md) | function | Type guard to check if a relation is bidirectional. |
| [`isCurrentlyValid`](isCurrentlyValid.md) | function | Check if a relation is currently valid based on temporal properties. |
| [`isoDate`](isoDate.md) | function | Require a field to be a valid ISO 8601 date string. |
| [`isReadViewGuardEnabled`](isReadViewGuardEnabled.md) | function | True when read views must be guarded against mutation. |
| [`isTemporalRelation`](isTemporalRelation.md) | function | Type guard to check if a relation has temporal validity. |
| [`isValidISODate`](isValidISODate.md) | function | Validate if a string is a valid ISO 8601 date. |
| [`isWeightedRelation`](isWeightedRelation.md) | function | Type guard to check if a relation has a weight. |
| [`isWithinDateRange`](isWithinDateRange.md) | function | Check if a date falls within a specified range. |
| [`isWithinImportanceRange`](isWithinImportanceRange.md) | function | Checks if an entity's importance is within the specified range. Entities without importance are treated as not matching if any filter is set |
| [`JsonSchema`](JsonSchema.md) | interface | JSON Schema type definition (simplified). |
| [`KnowledgeGraphError`](KnowledgeGraphError.md) | class | Base error class for all knowledge graph errors. |
| [`levenshteinDistance`](levenshteinDistance.md) | function | Calculate Levenshtein distance between two strings. |
| [`LOG_PREFIXES`](LOG_PREFIXES.md) | const | Log message prefixes for consistent logging. |
| [`logger`](logger.md) | const | Simple logging utility for the Memory MCP Server |
| [`LowEntropyContentError`](LowEntropyContentError.md) | class | Error thrown when content is rejected because its Shannon entropy is too low. |
| [`LowercaseCache`](LowercaseCache.md) | class | Pre-computes lowercase versions of all searchable fields for O(1) lookup. |
| [`mapParallel`](mapParallel.md) | function | Map over items in parallel with a concurrency limit. |
| [`max`](max.md) | function | Require a numeric field to be at most a maximum value. |
| [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) | const | Maximum segment count accepted for segment-mode JSONL storage. |
| [`maxItems`](maxItems.md) | function | Require array field to have maximum items. |
| [`maxLength`](maxLength.md) | function | Require a string field to have maximum length. |
| [`MemoryAlert`](MemoryAlert.md) | interface | Memory alert. |
| [`MemoryChangeCallback`](MemoryChangeCallback.md) | type | Callback for memory change events. |
| [`MemoryMonitor`](MemoryMonitor.md) | class | Memory Monitor for tracking usage across components. |
| [`MemoryThresholds`](MemoryThresholds.md) | interface | Memory threshold configuration. |
| [`MemoryUsageStats`](MemoryUsageStats.md) | interface | Aggregate memory usage statistics. |
| [`MergeStrategyInput`](MergeStrategyInput.md) | type | Validated input for an import merge strategy. The type comes from its Zod schema. |
| [`MergeStrategySchema`](MergeStrategySchema.md) | const | Merge strategy validation for imports. |
| [`min`](min.md) | function | Require a numeric field to be at least a minimum value. |
| [`minItems`](minItems.md) | function | Require array field to have minimum items. |
| [`minLength`](minLength.md) | function | Require a string field to have minimum length. |
| [`mutateMapWithFlushRollback`](mutateMapWithFlushRollback.md) | function | Updates a map entry and flushes; restores the prior entry if flush fails. |
| [`NameIndex`](NameIndex.md) | class | O(1) entity lookup by name. |
| [`normalizeTag`](normalizeTag.md) | function | Normalizes a single tag to lowercase and trimmed. |
| [`normalizeTags`](normalizeTags.md) | function | Normalizes an array of tags to lowercase. Handles undefined/null input gracefully. |
| [`oneOf`](oneOf.md) | function | Require a field to be one of specified values. |
| [`OperationCancelledError`](OperationCancelledError.md) | class | Phase 9B: Error thrown when an operation is cancelled via AbortSignal. |
| [`OptionalEntityNamesSchema`](OptionalEntityNamesSchema.md) | const | Optional entity names array validation. |
| [`OptionalTagsSchema`](OptionalTagsSchema.md) | const | Tags array validation (optional, for search filters). |
| [`paginateArray`](paginateArray.md) | function | Applies pagination using raw offset and limit values. Combines validation and application in one call. |
| [`parallelFilter`](parallelFilter.md) | function | Filter items in parallel using workerpool. |
| [`parallelLimit`](parallelLimit.md) | function | Execute async functions in parallel with a concurrency limit. |
| [`parallelMap`](parallelMap.md) | function | Map items in parallel using workerpool. |
| [`parseDateRange`](parseDateRange.md) | function | Parse and validate date range strings. |
| [`parseSegmentCount`](parseSegmentCount.md) | function | Resolve a raw `MEMORY_STORAGE_SEGMENT_COUNT` value. Returns the segment count when it is a strict decimal integer in `[2, MAX_SEGMENT_COUNT] |
| [`parseStrictDecimalInt`](parseStrictDecimalInt.md) | function | Parse a raw string as a strict decimal integer with optional inclusive bounds. Returns `undefined` for `undefined`, `''`, any non-matching l |
| [`pathExists`](pathExists.md) | function | Whether `p` exists. The check does not follow a final symlink. |
| [`pattern`](pattern.md) | function | Require a string field to match a pattern. |
| [`PhaseDefinition`](PhaseDefinition.md) | interface | Phase definition for executeWithPhases. |
| [`PoolEventCallback`](PoolEventCallback.md) | type | Listener for pool lifecycle events. |
| [`PressureAwareCache`](PressureAwareCache.md) | interface | A registered cache participating in coordinated eviction. |
| [`processBatch`](processBatch.md) | function | Process items in parallel batches (convenience function). |
| [`processBatchesWithProgress`](processBatchesWithProgress.md) | function | Execute an operation in batches with progress tracking and cancellation support. |
| [`processWithRetry`](processWithRetry.md) | function | Process items with automatic retry on failure (convenience function). |
| [`pruneExpiredEntries`](pruneExpiredEntries.md) | function | Removes every entry for which `isExpired` returns true. Deletion during iteration is safe for a Map. |
| [`QUERY_LIMITS`](QUERY_LIMITS.md) | const | Query complexity limits to prevent expensive query operations. These limits protect against denial-of-service through complex queries. |
| [`QueueStats`](QueueStats.md) | interface | Task queue statistics. |
| [`range`](range.md) | function | Require a numeric field to be within range. |
| [`rateLimitedProcess`](rateLimitedProcess.md) | function | Execute tasks with rate limiting. |
| [`readEnvLooseFlag`](readEnvLooseFlag.md) | function | Loose flag: enabled when the variable equals `'true'` ignoring case. Returns `defaultValue` when the variable is unset. |
| [`readEnvNonNegativeIntOrDefault`](readEnvNonNegativeIntOrDefault.md) | function | Lenient `parseInt` for a value that must be at least 0. `'10abc'` -> 10, `'0'` -> 0, `'-5'`, `'abc'`, and unset fall back to `defaultValue`. |
| [`readEnvNumber`](readEnvNumber.md) | function | Read a finite number with optional bounds. Unset or blank values return `defaultValue` silently. Malformed, non-finite, or out-of-bounds val |
| [`readEnvNumberOrUndefined`](readEnvNumberOrUndefined.md) | function | Read a finite number, or `undefined` when the variable is unset, empty, or not a finite number. Does not trim and does not log. |
| [`readEnvPositiveIntOrDefault`](readEnvPositiveIntOrDefault.md) | function | Lenient `parseInt` for a value that must be at least 1. `'10abc'` -> 10, `'0'`, `'-5'`, `'abc'`, and unset fall back to `defaultValue`. |
| [`readEnvStrictFlag`](readEnvStrictFlag.md) | function | Strict flag: enabled only when the variable is exactly `'true'`. Unset, empty, `'TRUE'`, `'1'`, and `'yes'` all read as disabled. |
| [`readEnvStrictInt`](readEnvStrictInt.md) | function | Read an environment variable as a strict decimal integer. See {@link parseStrictDecimalInt} for the accepted grammar. |
| [`RefConflictError`](RefConflictError.md) | class | Error thrown when a ref alias is already registered. |
| [`RefNotFoundError`](RefNotFoundError.md) | class | Error thrown when a ref alias cannot be found. |
| [`RelationBuilder`](RelationBuilder.md) | class | Fluent builder for constructing relations. |
| [`RelationIndex`](RelationIndex.md) | class | O(1) lookup of relations by entity name (fromIndex + toIndex). |
| [`RelationInput`](RelationInput.md) | type | Validated input for a relation. The type comes from its Zod schema. |
| [`RelationNotFoundError`](RelationNotFoundError.md) | class | Error thrown when a relation is not found. |
| [`RelationSchema`](RelationSchema.md) | const | Complete Relation schema with all fields. Used for validating full relation objects including timestamps. |
| [`RelationValidationError`](RelationValidationError.md) | interface | A validation error for relation fields. Named distinctly from ValidationIssue in types.ts which is for graph validation. |
| [`RelationValidationResult`](RelationValidationResult.md) | interface | Result of relation validation. |
| [`RelationValidationWarning`](RelationValidationWarning.md) | interface | A validation warning for relation fields. Warnings don't make a relation invalid, but may indicate potential issues. |
| [`removeEntityByName`](removeEntityByName.md) | function | Removes an entity from the graph by name. Mutates the graph's entities array in place. |
| [`removeFromSetBucket`](removeFromSetBucket.md) | function | Removes `value` from the Set stored under `key`. When the Set becomes empty, the key is removed too. A missing key or value does nothing. |
| [`removeTags`](removeTags.md) | function | Removes specified tags from an existing tag array. Comparison is case-insensitive. |
| [`required`](required.md) | function | Require a field to have a value. |
| [`SafeParseFailure`](SafeParseFailure.md) | interface | The failed part of a `safeParse` result, as the validators read it. The error of a MemoryJS schema and a `ZodError` of the `zod` package bot |
| [`SafeParseSchema`](SafeParseSchema.md) | interface | A schema that `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` accept: any object with a Zod-style `safeParse` method. A s |
| [`sanitizeObject`](sanitizeObject.md) | function | Sanitizes an object by removing potentially dangerous keys. This prevents prototype pollution attacks when using Object.assign() or spread o |
| [`SavedSearchInput`](SavedSearchInput.md) | type | Validated input for a saved search. The type comes from its Zod schema. |
| [`SavedSearchInputSchema`](SavedSearchInputSchema.md) | const | Saved search creation input validation. |
| [`SavedSearchUpdateInput`](SavedSearchUpdateInput.md) | type | Validated input for a saved search update. The type comes from its Zod schema. |
| [`SavedSearchUpdateSchema`](SavedSearchUpdateSchema.md) | const | Saved search update validation. All fields are optional for partial updates. |
| [`SchemaValidator`](SchemaValidator.md) | class | Validates entities against JSON Schemas. Requires ajv to be installed as optional peer dependency. |
| [`SEARCH_LIMITS`](SEARCH_LIMITS.md) | const | Search result limits to prevent resource exhaustion. |
| [`SearchCache`](SearchCache.md) | class | Simple LRU cache implementation for search results. |
| [`searchCaches`](searchCaches.md) | const | Global search caches for different search types. |
| [`SearchQuery`](SearchQuery.md) | type | Validated input for a search query. The type comes from its Zod schema. |
| [`SearchQuerySchema`](SearchQuerySchema.md) | const | Search query validation. Validates text search queries with reasonable length constraints. |
| [`shutdownParallelUtils`](shutdownParallelUtils.md) | function | Shutdown the shared worker pool and clean up resources. Should be called when parallel utilities are no longer needed. |
| [`SIMILARITY_WEIGHTS`](SIMILARITY_WEIGHTS.md) | const | Similarity scoring weights for duplicate detection. These weights determine the relative importance of each factor when calculating entity s |
| [`StorageNotLoadedError`](StorageNotLoadedError.md) | class | Error thrown when a sync index read runs on a storage that cannot load itself synchronously and has not loaded yet. |
| [`STREAMING_CONFIG`](STREAMING_CONFIG.md) | const | Streaming export configuration. |
| [`TagAliasInput`](TagAliasInput.md) | type | Validated input for a tag alias. The type comes from its Zod schema. |
| [`TagAliasSchema`](TagAliasSchema.md) | const | Tag alias validation for TagManager. |
| [`Task`](Task.md) | interface | Task definition for the queue. |
| [`TaskBatchOptions`](TaskBatchOptions.md) | interface | Batch processing options. |
| [`TaskHandle`](TaskHandle.md) | interface | Handle returned by `submitWithHandle`. The `result` promise settles when the task finishes; `cancel()` performs two-tier cancellation: |
| [`TaskQueue`](TaskQueue.md) | class | Priority Task Queue with advanced scheduling. |
| [`TaskResult`](TaskResult.md) | interface | Task result after execution. |
| [`TaskStatus`](TaskStatus.md) | enum | Task status in the queue. |
| [`TaskSubmitOptions`](TaskSubmitOptions.md) | interface | Options for a single task submission. `priority`/`timeout` flow to `TaskQueue`; `poolConfig` is applied if the named pool doesn't yet exist. |
| [`textCosineSimilarity`](textCosineSimilarity.md) | function | Calculate cosine similarity between two numeric vectors. |
| [`textTokenize`](textTokenize.md) | function | Tokenize text into lowercase alphanumeric words, STRIPPING punctuation in place (e.g. 'foo-bar' -> 'foobar'). Distinct from `utils/searchAlg |
| [`throttle`](throttle.md) | function | Create a throttled version of a function. |
| [`TieredIndexStatsSnapshot`](TieredIndexStatsSnapshot.md) | interface | Phase 9 task 74: optional tier-stats snapshot from `ITieredIndex.stats()`. Present when `MEMORY_TIERED_INDEX=true` activated a posting-list  |
| [`tokenize`](tokenize.md) | function | Tokenize text into lowercase words. |
| [`tokenizeStripped`](tokenizeStripped.md) | function | Tokenize text into lowercase alphanumeric words, STRIPPING punctuation in place (e.g. 'foo-bar' -> 'foobar'). Distinct from `utils/searchAlg |
| [`tokenizeUnicodeToSet`](tokenizeUnicodeToSet.md) | function | Tokenize text into a set of lowercase Unicode words. Letters (`\p{L}`) and digits (`\p{N}`) are kept; every other character (punctuation, sy |
| [`tokenSetWithoutStopwords`](tokenSetWithoutStopwords.md) | function | Lowercase the text, split on runs of non-ASCII-alphanumeric characters, and return the set of tokens that are at least `minLength` character |
| [`ToolResponse`](ToolResponse.md) | type | MCP Tool Response type - uses the exact shape expected by the SDK. The 'as const' assertion ensures the type literal is preserved. |
| [`touchEntity`](touchEntity.md) | function | Updates the lastModified timestamp on an entity. Mutates the entity in place. |
| [`TypeIndex`](TypeIndex.md) | class | O(1) lookup of entities by type (case-insensitive). |
| [`typeOf`](typeOf.md) | function | Require a field to be of a specific type. |
| [`UpdateEntityInput`](UpdateEntityInput.md) | type | Validated input for an entity update. The type comes from its Zod schema. |
| [`UpdateEntitySchema`](UpdateEntitySchema.md) | const | Entity update input schema. All fields are optional for partial updates. Name cannot be updated (it's the unique identifier) — a `name` key  |
| [`url`](url.md) | function | Require a field to be a valid URL. |
| [`validateArrayWithSchema`](validateArrayWithSchema.md) | function | Validates an array of items against a schema. Returns detailed information about which items failed validation. |
| [`ValidatedPagination`](ValidatedPagination.md) | interface | Validated pagination parameters with helper methods. |
| [`validateEntity`](validateEntity.md) | function | Validate an entity object. |
| [`validateFilePath`](validateFilePath.md) | function | Validate and normalize a file path to prevent path traversal attacks. |
| [`validateImportance`](validateImportance.md) | function | Validate importance level (must be 0-10). |
| [`validateNonEmpty`](validateNonEmpty.md) | function | Validate a non-empty string with detailed error reporting. |
| [`validateNonEmptyArray`](validateNonEmptyArray.md) | function | Validate a non-empty array with detailed error reporting. |
| [`validatePagination`](validatePagination.md) | function | Validates and normalizes pagination parameters. Ensures offset is non-negative and limit is within configured bounds. |
| [`validateRelation`](validateRelation.md) | function | Validate a relation object. |
| [`validateRelationMetadata`](validateRelationMetadata.md) | function | Validate relation properties. |
| [`validateRelationsMetadata`](validateRelationsMetadata.md) | function | Validate multiple relations at once. |
| [`validateSafe`](validateSafe.md) | function | Validates data and returns a result object instead of throwing. Useful when you want to handle validation errors gracefully. |
| [`validateTags`](validateTags.md) | function | Validate an array of tags. |
| [`validateWithSchema`](validateWithSchema.md) | function | Validates data against a schema and returns the typed result. Throws ValidationError with formatted error messages on failure. |
| [`ValidationError`](ValidationError.md) | class | Error thrown when validation fails. |
| [`ValidationResult`](ValidationResult.md) | interface | Validation result with status and error messages. |
| [`VersionConflictError`](VersionConflictError.md) | class | Error thrown when an optimistic-concurrency-controlled update fails because the live entity's `version` field doesn't match the caller-suppl |
| [`when`](when.md) | function | Conditionally apply a rule based on a predicate. |
| [`withRetry`](withRetry.md) | function | Retry a function with exponential backoff. |
| [`WorkerPoolConfig`](WorkerPoolConfig.md) | interface | Options for a worker pool that the manager creates. |
| [`WorkerPoolManager`](WorkerPoolManager.md) | class | Centralized management of named worker pools with lifecycle and statistics tracking. |
| [`WorkerTaskManager`](WorkerTaskManager.md) | class | Unified worker + task manager. |
| [`WorkerTaskManagerStats`](WorkerTaskManagerStats.md) | interface | Aggregated stats across the priority queue + all worker pools the manager has touched. |
| [`ZlibCompressionAdapter`](ZlibCompressionAdapter.md) | class | Zlib-backed reference implementation. Uses Node's built-in `deflateSync` / `inflateSync` (raw deflate, not gzip framing) for minimal overhea |

<!-- END GENERATED -->
