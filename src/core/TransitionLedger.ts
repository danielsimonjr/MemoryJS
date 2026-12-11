/**
 * Transition Ledger
 *
 * Phase 2B: Append-only audit trail for state changes in the knowledge graph.
 * Records all entity, relation, and observation mutations with full context
 * including previous values, change reasons, and agent attribution.
 *
 * @module core/TransitionLedger
 */

import { promises as fs, readFileSync } from 'fs';
import { randomBytes } from 'crypto';
import * as path from 'path';
import type { GraphEventEmitter } from './GraphEventEmitter.js';
import { ContextClosedError, StorageNotLoadedError } from '../utils/errors.js';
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
  private readonly pendingAppends = new Set<Promise<TransitionEvent>>();
  /** Detach functions of the live `attachToEmitter` listeners; `close()` calls them. */
  private readonly detachers = new Set<() => void>();
  /** `open` writes and makes a missing folder; `closing` writes but makes no folder; `closed` refuses an append. */
  private state: 'open' | 'closing' | 'closed' = 'open';
  /** Tail of the chain of file writes, so lines reach the file in the order of the `append` calls. */
  private writeChain: Promise<void> = Promise.resolve();
  /** True after the events were read from the file. */
  private loaded = false;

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
    if (this.state === 'closed') throw new ContextClosedError('TransitionLedger', 'append');
    const fullEvent: TransitionEvent = {
      ...event,
      id: `txn_${Date.now()}_${randomBytes(4).toString('hex')}`,
      timestamp: new Date().toISOString(),
    };

    this.loadSyncIfCold();
    this.events.push(fullEvent);

    try {
      await this.serialized(() => this.writeLine(JSON.stringify(fullEvent) + '\n'));
    } catch (error) {
      // Memory holds only the events that are on disk: a failed line leaves memory too.
      const at = this.events.indexOf(fullEvent);
      if (at >= 0) this.events.splice(at, 1);
      throw error;
    }

    return fullEvent;
  }

  /**
   * Run one file write after the writes that were queued before it. Two concurrent `fs.appendFile` calls can
   * land in either order, and a compaction that rewrites the file must not overtake an append.
   * A failed write does not stop the writes after it.
   */
  private serialized(job: () => Promise<void>): Promise<void> {
    const run = this.writeChain.then(job);
    this.writeChain = run.catch(() => undefined);
    return run;
  }

  /** Append one line to the file. A missing folder is made once, but only while the ledger is open. */
  private async writeLine(line: string): Promise<void> {
    try {
      await fs.appendFile(this.filePath, line, 'utf-8');
    } catch (error: unknown) {
      // If the directory does not exist, create it and retry. A closing or closed ledger never makes a folder:
      // its owner may have removed the folder on purpose.
      if (this.state === 'open' && error instanceof Error && 'code' in error && (error as NodeJS.ErrnoException).code === 'ENOENT') {
        await fs.mkdir(path.dirname(this.filePath), { recursive: true });
        await fs.appendFile(this.filePath, line, 'utf-8');
      } else {
        throw error;
      }
    }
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
    this.loadSyncIfCold();
    const threshold = olderThan.toISOString();
    const before = this.events.length;
    this.events = this.events.filter(e => e.timestamp >= threshold);
    const removed = before - this.events.length;

    if (removed > 0) {
      const content = this.events.map(e => JSON.stringify(e)).join('\n');
      await this.serialized(() => fs.writeFile(this.filePath, content ? content + '\n' : '', 'utf-8'));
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
    while (this.pendingAppends.size > 0) await Promise.allSettled([...this.pendingAppends]);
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
      this.pendingAppends.add(pending);
      const settle = (): void => { this.pendingAppends.delete(pending); };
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

    const detach = (): void => {
      for (const unsub of unsubscribers) {
        unsub();
      }
      this.detachers.delete(detach);
    };
    this.detachers.add(detach);
    return detach;
  }

  /**
   * Stop making folders. An append still runs and a listener still records, but a missing folder is an error.
   * `ManagerContext.close()` calls this first, so a caller that removes the folder before the drain ends does
   * not get the folder back. Idempotent.
   */
  stopCreatingFolders(): void {
    if (this.state === 'open') this.state = 'closing';
  }

  /**
   * Stop the ledger: detach every `attachToEmitter` listener and refuse further appends.
   * An append that already started finishes, but it no longer recreates a missing folder.
   * Call `flush()` to wait for those appends.
   */
  close(): void {
    this.state = 'closed';
    for (const detach of [...this.detachers]) detach();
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

/** Report whether an error is a missing-file error. */
function isMissingFile(error: unknown): boolean {
  return error instanceof Error && (error as NodeJS.ErrnoException).code === 'ENOENT';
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
