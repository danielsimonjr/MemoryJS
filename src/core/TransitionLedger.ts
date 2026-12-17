/**
 * Transition Ledger
 *
 * Phase 2B: Append-only audit trail for state changes in the knowledge graph.
 * Records all entity, relation, and observation mutations with full context
 * including previous values, change reasons, and agent attribution.
 *
 * @module core/TransitionLedger
 */

import { appendFileSync, mkdirSync, promises as fs, readFileSync, statSync, truncateSync, writeFileSync } from 'fs';
import { randomBytes } from 'crypto';
import * as path from 'path';
import type { GraphEventEmitter } from './GraphEventEmitter.js';
import { StorageNotLoadedError } from '../utils/errors.js';
import type {
  Entity,
  EntityCreatedEvent,
  EntityUpdatedEvent,
  EntityDeletedEvent,
  RelationCreatedEvent,
  RelationDeletedEvent,
} from '../types/index.js';

// ==================== Interfaces ====================

/**
 * Represents a single state transition event in the ledger.
 */
export interface TransitionEvent {
  /** Unique event ID (e.g., txn_{timestamp}_{random}) */
  id: string;
  /** Entity name affected */
  entityId: string;
  /** Which agent made the change */
  agentId?: string;
  /** What changed (e.g., 'importance', 'observations', 'status') */
  field: string;
  /** Previous value */
  from: unknown;
  /** New value */
  to: unknown;
  /** Why the change was made */
  reason?: string;
  /** ISO 8601 timestamp */
  timestamp: string;
  /** Optional cost tracking */
  tokenCost?: number;
}

/**
 * Filter criteria for querying transition events.
 */
export interface TransitionFilter {
  /** Filter by entity name */
  entityId?: string;
  /** Filter by agent ID */
  agentId?: string;
  /** Filter by field name */
  field?: string;
  /** Filter events after this ISO 8601 timestamp */
  fromTime?: string;
  /** Filter events before this ISO 8601 timestamp */
  toTime?: string;
  /** Maximum number of results */
  limit?: number;
}

// ==================== TransitionLedger ====================

/**
 * Append-only audit trail for knowledge graph state changes.
 *
 * Stores transition events in JSONL format for durability and
 * maintains an in-memory copy for fast querying. Supports
 * filtering, regression detection, and compaction.
 *
 * @example
 * ```typescript
 * const ledger = new TransitionLedger('./memory.jsonl');
 * await ledger.load();
 *
 * // Append a transition
 * await ledger.append({
 *   entityId: 'Alice',
 *   field: 'importance',
 *   from: 5,
 *   to: 8,
 *   reason: 'Promoted to team lead',
 * });
 *
 * // Query history
 * const history = ledger.getHistory('Alice');
 * ```
 */
export class TransitionLedger {
  private events: TransitionEvent[] = [];
  private readonly filePath: string;
  /** Appends that `attachToEmitter` listeners started and that have not settled. */
  readonly #pendingAppends = new Set<Promise<TransitionEvent>>();
  /** Lines that `append` queued and the next flush writes, in the order of the calls. */
  #queue: Array<{ line: string; event: TransitionEvent; settle: (error?: unknown) => void }> = [];
  /** True while a flush of {@link #queue} is scheduled. */
  #flushScheduled = false;
  /** True after the events were read from the file. */
  private loaded = false;
  /**
   * True when the file can end in the middle of a line: a stored file whose last byte is not a newline, or a
   * failed append whose text could not be cut back. The next append then starts with a newline, so its
   * line never joins the torn text. A blank line is harmless: the reader skips it.
   */
  #tailNeedsNewline = false;

  /**
   * Create a new TransitionLedger.
   *
   * @param storagePath - Path to the main storage file. The ledger file path
   *   is derived by replacing the extension (e.g., memory.jsonl -> memory.ledger.jsonl).
   */
  constructor(storagePath: string) {
    const dir = path.dirname(storagePath);
    const ext = path.extname(storagePath);
    const basename = path.basename(storagePath, ext);
    this.filePath = path.join(dir, `${basename}.ledger.jsonl`);
  }

  // ==================== Core Operations ====================

  /**
   * Append a transition event to the ledger.
   *
   * Generates a unique ID and timestamp, stores the event in memory,
   * and appends it to the JSONL file.
   *
   * @param event - Event data without id and timestamp (auto-generated)
   * @returns The complete transition event with generated id and timestamp
   */
  async append(event: Omit<TransitionEvent, 'id' | 'timestamp'>): Promise<TransitionEvent> {
    const fullEvent: TransitionEvent = {
      ...event,
      id: `txn_${Date.now()}_${randomBytes(4).toString('hex')}`,
      timestamp: new Date().toISOString(),
    };

    this.loadSyncIfCold();
    this.events.push(fullEvent);

    await new Promise<void>((resolve, reject) => {
      this.#queue.push({ line: JSON.stringify(fullEvent) + '\n', event: fullEvent, settle: (error) => (error === undefined ? resolve() : reject(error)) });
      if (!this.#flushScheduled) {
        this.#flushScheduled = true;
        queueMicrotask(() => this.#flush());
      }
    });
    return fullEvent;
  }

  /**
   * Write every queued line in one synchronous append, in the order of the `append` calls. A line is on disk
   * before the turn of its call ends, so a process that exits right after the writes keeps every line. A failed
   * batch removes exactly its events from memory, and each of its `append` calls rejects.
   */
  #flush(): void {
    this.#flushScheduled = false;
    const batch = this.#queue.splice(0);
    if (batch.length === 0) return;
    try {
      this.#appendText(batch.map((item) => item.line).join(''));
    } catch (error) {
      // `#appendText` has set the newline guard as far as the file can still end inside a line.
      // Memory holds only the events that are on disk: the failed lines leave memory too.
      const failed = new Set(batch.map((item) => item.event));
      this.events = this.events.filter((event) => !failed.has(event));
      for (const item of batch) item.settle(error);
      return;
    }
    for (const item of batch) item.settle();
  }

  /**
   * Append text to the file, on a line of its own. A missing folder is made once.
   *
   * A failed write can leave a part of its text, or all of it, on disk. The call takes the size of the file
   * before the write and cuts the file back to that size when the write fails, so a failed append leaves no
   * record that a reopen can read. The steps (size, write, cut) are one synchronous block: no other call of this
   * process writes between them. If the file has its old size again when the write has failed, no byte reached
   * the disk: the call skips the cut and throws the write error alone. If the cut fails after a part of the text
   * was written, that text can stay on disk: the newline guard is set, so the next append starts on a line of
   * its own, and the call throws an `AggregateError` with both errors.
   */
  #appendText(text: string): void {
    const full = this.#tailNeedsNewline ? `\n${text}` : text;
    const sizeBefore = fileSizeOrZero(this.filePath);
    try {
      try {
        appendFileSync(this.filePath, full, 'utf-8');
      } catch (error: unknown) {
        // If the directory does not exist, create it and retry.
        if (error instanceof Error && 'code' in error && (error as NodeJS.ErrnoException).code === 'ENOENT') {
          mkdirSync(path.dirname(this.filePath), { recursive: true });
          appendFileSync(this.filePath, full, 'utf-8');
        } else {
          throw error;
        }
      }
    } catch (writeError: unknown) {
      if (sizeBefore === undefined) {
        // The size is unknown, so no cut is possible. The file can end inside a line.
        this.#tailNeedsNewline = true;
        throw writeError;
      }
      if (fileSizeOrZero(this.filePath) === sizeBefore) {
        // No byte reached the disk (a read-only file, a refused open): there is nothing to cut, and a cut
        // would fail for the same reason. The file and the newline guard keep their values.
        throw writeError;
      }
      try {
        truncateSync(this.filePath, sizeBefore);
      } catch (cutError: unknown) {
        // A file that is gone holds no text of this call. Any other failure leaves the text on disk.
        if (!isMissingFile(cutError)) {
          this.#tailNeedsNewline = true;
          throw new AggregateError(
            [writeError, cutError],
            `TransitionLedger: the append failed (${errorText(writeError)}) and the cut back to ${sizeBefore} bytes failed ` +
              `(${errorText(cutError)}); the text of the failed append can stay in the file and be read again after a reopen`,
          );
        }
      }
      // The file has its old size again, so the newline guard keeps the value that it had before the call.
      throw writeError;
    }
    this.#tailNeedsNewline = false;
  }

  /**
   * Query transition events with filters.
   *
   * All filter fields are optional and combined with AND logic.
   * Results are sorted by timestamp descending (newest first).
   *
   * @param filter - Filter criteria
   * @returns Matching transition events
   */
  query(filter: TransitionFilter): TransitionEvent[] {
    this.loadSyncIfCold();
    let results = this.events;

    if (filter.entityId) {
      results = results.filter(e => e.entityId === filter.entityId);
    }
    if (filter.agentId) {
      results = results.filter(e => e.agentId === filter.agentId);
    }
    if (filter.field) {
      results = results.filter(e => e.field === filter.field);
    }
    if (filter.fromTime) {
      results = results.filter(e => e.timestamp >= filter.fromTime!);
    }
    if (filter.toTime) {
      results = results.filter(e => e.timestamp <= filter.toTime!);
    }

    // Sort by timestamp descending
    results = [...results].sort((a, b) => b.timestamp.localeCompare(a.timestamp));

    if (filter.limit !== undefined && filter.limit > 0) {
      results = results.slice(0, filter.limit);
    }

    return results;
  }

  /**
   * Get the transition history for a specific entity.
   *
   * @param entityId - Entity name to get history for
   * @param limit - Maximum number of events to return
   * @returns Transition events for the entity, newest first
   */
  getHistory(entityId: string, limit?: number): TransitionEvent[] {
    return this.query({ entityId, limit });
  }

  /**
   * Detect regression patterns for an entity.
   *
   * A regression occurs when a field's value reverts to a previous state
   * (e.g., importance: 5 -> 8 -> 5, or status: active -> archived -> active).
   *
   * @param entityId - Entity name to check for regressions
   * @returns Transition events that represent regression (revert-back) transitions
   */
  detectRegressions(entityId: string): TransitionEvent[] {
    this.loadSyncIfCold();
    const history = this.events.filter(e => e.entityId === entityId);
    const regressions: TransitionEvent[] = [];

    // Group events by field
    const byField = new Map<string, TransitionEvent[]>();
    for (const event of history) {
      const fieldEvents = byField.get(event.field);
      if (fieldEvents) {
        fieldEvents.push(event);
      } else {
        byField.set(event.field, [event]);
      }
    }

    // For each field, check if the 'to' value matches any earlier 'from' value
    for (const fieldEvents of byField.values()) {
      // Sort chronologically
      const sorted = [...fieldEvents].sort((a, b) => a.timestamp.localeCompare(b.timestamp));

      for (let i = 1; i < sorted.length; i++) {
        const current = sorted[i];
        // Check if the current 'to' value matches any previous 'from' value
        for (let j = 0; j < i; j++) {
          if (this.valuesEqual(current.to, sorted[j].from)) {
            regressions.push(current);
            break;
          }
        }
      }
    }

    return regressions;
  }

  /**
   * Compact the ledger by removing entries older than a given date.
   *
   * Rewrites the JSONL file with only the remaining entries.
   *
   * @param olderThan - Remove entries with timestamps before this date
   * @returns Number of compacted (removed) entries
   */
  async compact(olderThan: Date): Promise<number> {
    // Queued lines go to the file first, so the rewrite neither drops nor repeats them.
    this.#flush();
    this.loadSyncIfCold();
    const threshold = olderThan.toISOString();
    const before = this.events.length;
    this.events = this.events.filter(e => e.timestamp >= threshold);
    const removed = before - this.events.length;

    if (removed > 0) {
      const content = this.events.map(e => JSON.stringify(e)).join('\n');
      writeFileSync(this.filePath, content ? content + '\n' : '', 'utf-8');
      // The rewrite replaced the file, a torn tail with it.
      this.#tailNeedsNewline = false;
    }

    return removed;
  }

  /**
   * Load transition events from the JSONL file.
   *
   * Handles missing files gracefully by starting with an empty ledger.
   * Invalid JSON lines are silently skipped to handle partial writes.
   */
  async load(): Promise<void> {
    let content: string;
    try {
      content = await fs.readFile(this.filePath, 'utf-8');
    } catch (error: unknown) {
      if (!isMissingFile(error)) throw error;
      content = '';
    }
    this.events = parseEvents(content);
    this.#tailNeedsNewline ||= endsInsideLine(content);
    this.loaded = true;
  }

  /**
   * Read the events from the file once, before the first method reads or
   * writes them, so a new ledger over a stored file sees its events with no
   * explicit `load()`.
   *
   * @throws StorageNotLoadedError with the cause attached when the file
   *   cannot be read.
   */
  private loadSyncIfCold(): void {
    if (this.loaded) return;
    let content: string;
    try {
      content = readFileSync(this.filePath, 'utf-8');
    } catch (error: unknown) {
      if (!isMissingFile(error)) {
        throw new StorageNotLoadedError(this.filePath, 'the ledger file cannot be read', error);
      }
      content = '';
    }
    this.events = [...parseEvents(content), ...this.events];
    this.#tailNeedsNewline ||= endsInsideLine(content);
    this.loaded = true;
  }

  /**
   * Get the number of events in the ledger.
   */
  get size(): number {
    this.loadSyncIfCold();
    return this.events.length;
  }

  // ==================== Event Emitter Integration ====================

  /**
   * Wait until every append that an `attachToEmitter` listener started has settled.
   *
   * A listener cannot return a promise to the code that emitted the event, so a caller that must
   * not lose a ledger line, or must remove the ledger folder next, awaits this first. A listener
   * that is already detached still has its started appends counted.
   *
   * @returns A promise that never rejects: a failed append goes to the `onError` handler.
   */
  async flush(): Promise<void> {
    while (this.#pendingAppends.size > 0) await Promise.allSettled([...this.#pendingAppends]);
  }

  /**
   * Attach the ledger to a GraphEventEmitter to automatically record
   * all entity, relation, and observation state changes.
   *
   * @param emitter - The GraphEventEmitter to subscribe to
   * @param onError - Optional error handler for failed appends (default: no-op)
   * @returns Unsubscribe function to detach all listeners
   */
  attachToEmitter(emitter: GraphEventEmitter, onError?: (error: unknown) => void): () => void {
    const unsubscribers: (() => void)[] = [];
    const handleAppend = (event: Omit<TransitionEvent, 'id' | 'timestamp'>) => {
      const pending = this.append(event);
      this.#pendingAppends.add(pending);
      const settle = (): void => { this.#pendingAppends.delete(pending); };
      pending.then(settle, settle);
      pending.catch((err) => {
        if (onError) onError(err);
      });
    };

    // Entity created
    unsubscribers.push(
      emitter.on('entity:created', (event: EntityCreatedEvent) => {
        handleAppend({
          entityId: event.entity.name,
          field: 'entity',
          from: null,
          to: this.mapEntityState(event.entity),
        });
      })
    );

    // Entity updated
    unsubscribers.push(
      emitter.on('entity:updated', (event: EntityUpdatedEvent) => {
        const changes = event.changes;
        const previous = event.previousValues ?? {};

        for (const field of Object.keys(changes) as (keyof typeof changes)[]) {
          if (field === 'lastModified') continue; // Skip timestamp noise
          handleAppend({
            entityId: event.entityName,
            field: String(field),
            from: previous[field] ?? null,
            to: changes[field],
          });
        }
      })
    );

    // Entity deleted
    unsubscribers.push(
      emitter.on('entity:deleted', (event: EntityDeletedEvent) => {
        handleAppend({
          entityId: event.entityName,
          field: 'entity',
          from: event.entity ? this.mapEntityState(event.entity) : null,
          to: null,
        });
      })
    );

    // Relation created
    unsubscribers.push(
      emitter.on('relation:created', (event: RelationCreatedEvent) => {
        handleAppend({
          entityId: event.relation.from,
          field: 'relation',
          from: null,
          to: {
            to: event.relation.to,
            relationType: event.relation.relationType,
          },
        });
      })
    );

    // Relation deleted
    unsubscribers.push(
      emitter.on('relation:deleted', (event: RelationDeletedEvent) => {
        handleAppend({
          entityId: event.from,
          field: 'relation',
          from: {
            to: event.to,
            relationType: event.relationType,
          },
          to: null,
        });
      })
    );

    // Observation added/deleted are intentionally NOT subscribed here (DES-3):
    // the `entity:updated` handler above already records the `observations`
    // field diff, so subscribing to `observation:*` would double-record.

    return () => {
      for (const unsub of unsubscribers) {
        unsub();
      }
    };
  }

  // ==================== Private Helpers ====================

  /**
   * Map entity state to a consistent audit format.
   * Extracts only the core data fields to avoid metadata noise.
   */
  private mapEntityState(entity: Entity) {
    return {
      entityType: entity.entityType,
      observations: entity.observations,
      tags: entity.tags,
      importance: entity.importance,
    };
  }

  /**
   * Deep equality check for transition values.
   * Handles primitives, arrays, and plain objects.
   */
  private valuesEqual(a: unknown, b: unknown): boolean {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (typeof a !== typeof b) return false;
    if (typeof a !== 'object') return false;

    return JSON.stringify(a) === JSON.stringify(b);
  }
}

/** The size of a file in bytes, 0 when the file is missing, `undefined` when the size cannot be read. */
function fileSizeOrZero(file: string): number | undefined {
  try {
    return statSync(file).size;
  } catch (error: unknown) {
    return isMissingFile(error) ? 0 : undefined;
  }
}

/** The message of an error, or the text of another thrown value. */
function errorText(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

/** Report whether an error is a missing-file error. */
function isMissingFile(error: unknown): boolean {
  return error instanceof Error && (error as NodeJS.ErrnoException).code === 'ENOENT';
}

/** Report whether the text ends inside a line: it has text and its last character is not a newline. */
function endsInsideLine(content: string): boolean {
  return content.length > 0 && !content.endsWith('\n');
}

/** Parse ledger lines. A malformed line (a partial write) is skipped. */
function parseEvents(content: string): TransitionEvent[] {
  const events: TransitionEvent[] = [];
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      events.push(JSON.parse(trimmed) as TransitionEvent);
    } catch {
      // Skip malformed lines (partial writes, corruption)
    }
  }
  return events;
}
