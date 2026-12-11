/** Custom error types for knowledge graph operations. */

export enum ErrorCode {
  // Validation errors
  VALIDATION_FAILED = 'VALIDATION_ERROR',
  REQUIRED_FIELD_MISSING = 'REQUIRED_FIELD_MISSING',
  INVALID_FIELD_VALUE = 'INVALID_FIELD_VALUE',
  SCHEMA_VALIDATION_FAILED = 'SCHEMA_VALIDATION_FAILED',

  // Storage errors
  STORAGE_READ_FAILED = 'STORAGE_READ_FAILED',
  STORAGE_WRITE_FAILED = 'STORAGE_WRITE_FAILED',
  ENTITY_NOT_FOUND = 'ENTITY_NOT_FOUND',
  RELATION_NOT_FOUND = 'RELATION_NOT_FOUND',
  DUPLICATE_ENTITY = 'DUPLICATE_ENTITY',
  STORAGE_CORRUPTED = 'STORAGE_CORRUPTED',
  FILE_OPERATION_ERROR = 'FILE_OPERATION_ERROR',
  REF_CONFLICT = 'REF_CONFLICT',
  REF_NOT_FOUND = 'REF_NOT_FOUND',
  STORAGE_NOT_LOADED = 'STORAGE_NOT_LOADED',
  CONTEXT_CLOSED = 'CONTEXT_CLOSED',

  // Search errors
  SEARCH_FAILED = 'SEARCH_FAILED',
  INVALID_QUERY = 'INVALID_QUERY',
  INDEX_NOT_READY = 'INDEX_NOT_READY',
  EMBEDDING_FAILED = 'EMBEDDING_FAILED',

  // Configuration errors
  INVALID_CONFIG = 'INVALID_CONFIG',
  MISSING_DEPENDENCY = 'MISSING_DEPENDENCY',
  UNSUPPORTED_FEATURE = 'UNSUPPORTED_FEATURE',

  // Operation errors
  CYCLE_DETECTED = 'CYCLE_DETECTED',
  INVALID_IMPORTANCE = 'INVALID_IMPORTANCE',
  INSUFFICIENT_ENTITIES = 'INSUFFICIENT_ENTITIES',
  OPERATION_CANCELLED = 'OPERATION_CANCELLED',
  IMPORT_ERROR = 'IMPORT_ERROR',
  EXPORT_ERROR = 'EXPORT_ERROR',

  // Generic
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

/**
 * Optional details for a `KnowledgeGraphError`: context, suggestions and the cause.
 */
export interface ErrorOptions {
  context?: Record<string, unknown>;
  suggestions?: string[];
  cause?: Error;
}

/** Base error class for all knowledge graph errors. */
export class KnowledgeGraphError extends Error {
  readonly code: string;
  readonly context?: Record<string, unknown>;
  readonly suggestions: string[];

  constructor(message: string, code?: string, options?: ErrorOptions) {
    super(message);
    this.name = 'KnowledgeGraphError';
    this.code = code || ErrorCode.UNKNOWN_ERROR;
    this.context = options?.context;
    this.suggestions = options?.suggestions || [];

    if (options?.cause) {
      this.cause = options.cause;
    }

    // Maintains proper stack trace in V8 engines
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  /** Get a formatted error message with suggestions. */
  getDetailedMessage(): string {
    let msg = `[${this.code}] ${this.message}`;

    if (this.context && Object.keys(this.context).length > 0) {
      msg += `\nContext: ${JSON.stringify(this.context, null, 2)}`;
    }

    if (this.suggestions.length > 0) {
      msg += `\nSuggestions:\n${this.suggestions.map((s) => `  - ${s}`).join('\n')}`;
    }

    return msg;
  }

  /** Convert to a plain object for serialization. */
  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      context: this.context,
      suggestions: this.suggestions,
      stack: this.stack,
    };
  }
}

/** Error thrown when an entity is not found. */
export class EntityNotFoundError extends KnowledgeGraphError {
  constructor(entityName: string) {
    super(`Entity "${entityName}" not found`, ErrorCode.ENTITY_NOT_FOUND, {
      context: { entityName },
      suggestions: [
        'Check that the entity name is spelled correctly',
        'Use searchManager.search() to find similar entities',
        'Verify the entity was created before accessing it',
      ],
    });
    this.name = 'EntityNotFoundError';
  }
}

/** Error thrown when a relation is not found. */
export class RelationNotFoundError extends KnowledgeGraphError {
  constructor(from: string, to: string, relationType?: string) {
    const desc = relationType
      ? `Relation "${from}" --[${relationType}]--> "${to}"`
      : `Relation from "${from}" to "${to}"`;
    super(`${desc} not found`, ErrorCode.RELATION_NOT_FOUND, {
      context: { from, to, relationType },
      suggestions: [
        'Verify both entities exist before creating relations',
        'Check the relation type spelling',
        'Use relationManager.getRelations() to list existing relations',
      ],
    });
    this.name = 'RelationNotFoundError';
  }
}

/** Error thrown when attempting to create a duplicate entity. */
export class DuplicateEntityError extends KnowledgeGraphError {
  constructor(entityName: string) {
    super(`Entity "${entityName}" already exists`, ErrorCode.DUPLICATE_ENTITY, {
      context: { entityName },
      suggestions: [
        'Use a different entity name',
        'Use updateEntity() to modify the existing entity',
        'Delete the existing entity first if replacement is intended',
      ],
    });
    this.name = 'DuplicateEntityError';
  }
}

/** Error thrown when validation fails. */
export class ValidationError extends KnowledgeGraphError {
  constructor(
    message: string,
    public readonly errors: string[]
  ) {
    super(message, ErrorCode.VALIDATION_FAILED, {
      context: { validationErrors: errors },
      suggestions: [
        'Check the validation errors for specific field issues',
        'Ensure all required fields are provided',
        'Verify field values match expected types and constraints',
      ],
    });
    this.name = 'ValidationError';
  }
}

/** Error thrown when a cycle is detected in hierarchies. */
export class CycleDetectedError extends KnowledgeGraphError {
  constructor(entityName: string, parentName: string) {
    super(
      `Setting parent "${parentName}" for entity "${entityName}" would create a cycle`,
      ErrorCode.CYCLE_DETECTED,
      {
        context: { entityName, parentName },
        suggestions: [
          'Review the parent-child relationship being created',
          'Check for existing ancestor relationships',
          'Use getAncestors() to verify hierarchy before setting parent',
        ],
      }
    );
    this.name = 'CycleDetectedError';
  }
}

/** Error thrown when an invalid importance value is provided. */
export class InvalidImportanceError extends KnowledgeGraphError {
  constructor(value: number, min: number = 0, max: number = 10) {
    super(`Importance must be between ${min} and ${max}, got ${value}`, ErrorCode.INVALID_IMPORTANCE, {
      context: { value, min, max },
      suggestions: [
        'Importance values must be between 0 and 10',
        'Use a decimal value like 7.5 for fine-grained control',
        'Default importance is 5 if not specified',
      ],
    });
    this.name = 'InvalidImportanceError';
  }
}

/** Error thrown when a file operation fails. */
export class FileOperationError extends KnowledgeGraphError {
  constructor(operation: string, filePath: string, cause?: Error) {
    super(
      `Failed to ${operation} file: ${filePath}${cause ? ` - ${cause.message}` : ''}`,
      ErrorCode.FILE_OPERATION_ERROR,
      {
        context: { operation, filePath },
        suggestions: [
          'Check file permissions (read/write)',
          'Verify the file path is valid',
          'Ensure the file is not locked by another process',
        ],
        cause,
      }
    );
    this.name = 'FileOperationError';
  }
}

/** Error thrown when an import operation fails. */
export class ImportError extends KnowledgeGraphError {
  constructor(format: string, message: string) {
    super(`Import failed (${format}): ${message}`, ErrorCode.IMPORT_ERROR, {
      context: { format },
      suggestions: [
        'Verify the import data format is correct',
        'Check for syntax errors in the import file',
        'Ensure all required fields are present in imported data',
      ],
    });
    this.name = 'ImportError';
  }
}

/** Error thrown when an export operation fails. */
export class ExportError extends KnowledgeGraphError {
  constructor(format: string, message: string) {
    super(`Export failed (${format}): ${message}`, ErrorCode.EXPORT_ERROR, {
      context: { format },
      suggestions: [
        'Check write permissions for the export path',
        'Verify sufficient disk space is available',
        'Try a different export format',
      ],
    });
    this.name = 'ExportError';
  }
}

/** Error thrown when insufficient entities are provided. */
export class InsufficientEntitiesError extends KnowledgeGraphError {
  constructor(operation: string, required: number, provided: number) {
    super(
      `${operation} requires at least ${required} entities, got ${provided}`,
      ErrorCode.INSUFFICIENT_ENTITIES,
      {
        context: { operation, required, provided },
        suggestions: [
          'Ensure you have created enough entities before the operation',
          'Check the minimum entity requirements for this operation',
          'Create additional entities if needed',
        ],
      }
    );
    this.name = 'InsufficientEntitiesError';
  }
}

/**
 * Error thrown when a ref alias is already registered.
 */
export class RefConflictError extends KnowledgeGraphError {
  constructor(ref: string) {
    super(`Ref '${ref}' is already registered`, ErrorCode.REF_CONFLICT, {
      context: { ref },
      suggestions: [
        'Choose a different alias for the new ref',
        'Deregister the existing ref first if replacement is intended',
        'Use listRefs() to inspect all currently registered aliases',
      ],
    });
    this.name = 'RefConflictError';
  }
}

/**
 * Error thrown when a ref alias cannot be found.
 */
export class RefNotFoundError extends KnowledgeGraphError {
  constructor(ref: string) {
    super(`Ref '${ref}' not found`, ErrorCode.REF_NOT_FOUND, {
      context: { ref },
      suggestions: [
        'Check the alias spelling',
        'Use listRefs() to see all registered aliases',
        'Register the alias first with registerRef()',
      ],
    });
    this.name = 'RefNotFoundError';
  }
}

/**
 * Error thrown when a sync index read runs on a storage that cannot load
 * itself synchronously and has not loaded yet.
 */
export class StorageNotLoadedError extends KnowledgeGraphError {
  constructor(path: string, reason = 'nothing has loaded it', cause?: unknown) {
    super(`Storage '${path}' is not loaded: ${reason}`, ErrorCode.STORAGE_NOT_LOADED, {
      context: { path, reason },
      cause: cause instanceof Error ? cause : undefined,
      suggestions: ['Call await storage.ensureLoaded() before a sync index read'],
    });
    this.name = 'StorageNotLoadedError';
  }
}

/**
 * Error thrown when a write starts after its owner closed. The owner is a
 * `ManagerContext`, a storage or a `TransitionLedger`. The write touches no file.
 */
export class ContextClosedError extends KnowledgeGraphError {
  constructor(owner: string, operation?: string) {
    super(`${owner} is closed: it accepts no write${operation ? ` (${operation})` : ''}`, ErrorCode.CONTEXT_CLOSED, {
      context: { owner, ...(operation ? { operation } : {}) },
      suggestions: ['Do the write before close(), or open a new context'],
    });
    this.name = 'ContextClosedError';
  }
}

/**
 * Error thrown when a write through `CollaborationAuditEnforcer` is
 * attempted without an `agentId` while
 * `MEMORY_AUDIT_ATTRIBUTION_REQUIRED=true` (η.5.5.d). Strict-attribution
 * mode forces every mutation to name the agent that made it, so audit
 * trails can never be silently anonymous.
 */
export class AttributionRequiredError extends KnowledgeGraphError {
  constructor(operation: string) {
    super(
      `agentId is required for ${operation} when audit attribution is enforced`,
      'ATTRIBUTION_REQUIRED',
      {
        context: { operation },
        suggestions: [
          'Pass `agentId` to the enforcer method',
          'Disable strict mode by setting MEMORY_AUDIT_ATTRIBUTION_REQUIRED=false',
        ],
      },
    );
    this.name = 'AttributionRequiredError';
  }
}

/**
 * Error thrown when an optimistic-concurrency-controlled update fails
 * because the live entity's `version` field doesn't match the
 * caller-supplied `expectedVersion` (η.5.5.c).
 *
 * This is the canonical 409 Conflict signal in collaborative scenarios
 * — the η.4.2 REST API translates it to HTTP 409. Callers should refetch
 * the latest entity, reconcile their changes, and retry.
 *
 * @example
 * ```typescript
 * try {
 *   await manager.updateEntity('Alice', { importance: 9 }, { expectedVersion: 3 });
 * } catch (e) {
 *   if (e instanceof VersionConflictError) {
 *     console.log(`Conflict: expected v${e.expected}, found v${e.actual}`);
 *   }
 * }
 * ```
 */
export class VersionConflictError extends KnowledgeGraphError {
  readonly entityName: string;
  readonly expected: number;
  readonly actual: number;
  readonly conflictingAgentId?: string;

  constructor(
    entityName: string,
    expected: number,
    actual: number,
    conflictingAgentId?: string,
  ) {
    super(
      `Version conflict on entity '${entityName}': expected v${expected}, found v${actual}`,
      'VERSION_CONFLICT',
      {
        context: { entityName, expected, actual, conflictingAgentId },
        suggestions: [
          'Re-fetch the entity to get the current version',
          'Reconcile your changes with the live state',
          'Retry the update with the new expectedVersion',
        ],
      },
    );
    this.name = 'VersionConflictError';
    this.entityName = entityName;
    this.expected = expected;
    this.actual = actual;
    this.conflictingAgentId = conflictingAgentId;
  }
}

/**
 * Error thrown when content is rejected because its Shannon entropy is too low.
 *
 * Low entropy typically means the content is highly repetitive or contains
 * very little information (e.g. a string of repeated characters).
 *
 * @example
 * ```typescript
 * throw new LowEntropyContentError('Content rejected: entropy 0.8 below threshold 1.5');
 * ```
 */
export class LowEntropyContentError extends Error {
  /** Stable error code for programmatic handling */
  readonly code = 'LOW_ENTROPY_CONTENT';

  constructor(message: string) {
    super(message);
    this.name = 'LowEntropyContentError';
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

/**
 * Thrown when a write is blocked by an active `ExclusionRule`
 * (`do_not_remember`, Phase 3). Carries the matching rule id so
 * callers can introspect or surface to operators.
 *
 * Mirrors `LowEntropyContentError`'s lightweight pattern (extends
 * `Error` directly, no `ErrorCode` integration) — exclusion is a
 * user-policy event, not a structural validation failure.
 *
 * @example
 * ```typescript
 * try {
 *   await wmm.createWorkingMemory(sessionId, content);
 * } catch (err) {
 *   if (err instanceof MemoryWriteBlockedError) {
 *     console.log(`Blocked by rule ${err.ruleId}: ${err.reason}`);
 *   }
 * }
 * ```
 */
export class MemoryWriteBlockedError extends Error {
  readonly code = 'MEMORY_WRITE_BLOCKED';
  readonly ruleId: string;
  readonly reason?: string;

  constructor(ruleId: string, reason?: string) {
    super(
      `Memory write blocked by exclusion rule '${ruleId}'${reason ? `: ${reason}` : ''}`,
    );
    this.name = 'MemoryWriteBlockedError';
    this.ruleId = ruleId;
    this.reason = reason;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

/**
 * Phase 9B: Error thrown when an operation is cancelled via AbortSignal.
 *
 * @example
 * ```typescript
 * const controller = new AbortController();
 * try {
 *   await manager.createEntities(entities, { signal: controller.signal });
 * } catch (error) {
 *   if (error instanceof OperationCancelledError) {
 *     console.log('Operation was cancelled');
 *   }
 * }
 * ```
 */
export class OperationCancelledError extends KnowledgeGraphError {
  constructor(operation?: string) {
    const message = operation
      ? `Operation '${operation}' was cancelled`
      : 'Operation was cancelled';
    super(message, ErrorCode.OPERATION_CANCELLED, {
      context: operation ? { operation } : undefined,
      suggestions: [
        'The operation was cancelled via AbortSignal',
        'Retry the operation if cancellation was unintended',
        'Check for timeout settings that may have triggered cancellation',
      ],
    });
    this.name = 'OperationCancelledError';
  }
}
