/**
 * SQLite Storage
 *
 * Handles storage operations for the knowledge graph using Node's built-in
 * `node:sqlite` through the narrow better-sqlite3-shaped facade in
 * `./nodeSqliteAdapter.js`. Implements the IGraphStorage interface for storage
 * abstraction.
 *
 * Benefits over sql.js (WASM):
 * - Ships inside Node: no native addon to build, no ABI to mismatch
 * - SQLite's own FTS5 full-text search
 * - ACID transactions with proper durability
 * - Concurrent read access support
 * - No memory overhead from WASM runtime
 * - Direct disk I/O (no manual export/import)
 *
 * Features:
 * - Built-in indexes for O(1) lookups
 * - Referential integrity with ON DELETE CASCADE
 * - FTS5 full-text search on entity names and observations
 *
 * @module core/SQLiteStorage
 */

import { borrowGraphView, deepCopyPlain } from '../utils/graphCopy.js';
import {
  createNodeSqliteDatabaseCtor,
  isNodeSqliteAvailable,
  type SqliteDatabase,
  type SqliteStatement,
} from './nodeSqliteAdapter.js';
import { chmodSync, existsSync, statSync } from 'node:fs';

/**
 * The database handle type `SQLiteStorage` holds. Since Sprint 9 the only
 * driver is `node:sqlite`, behind the narrow better-sqlite3-shaped facade in
 * `./nodeSqliteAdapter.js`, so the shape is ours rather than a third-party
 * type package's.
 */
type DatabaseType = SqliteDatabase;

/** The prepared-statement type of that driver. */
type Statement = SqliteStatement;

/**
 * Resolve the SQLite driver constructor.
 *
 * `node:sqlite` is the only driver since Sprint 9 removed the native
 * `better-sqlite3` addon. `MEMORY_SQLITE_DRIVER` is still accepted so an
 * operator (or the CI step that re-runs the suite on the node driver) does not
 * have to change its environment; `node` is the only value it can select.
 *
 * The constructor is resolved lazily, on first use, and cached: importing this
 * module (transitively, via the core barrel or the root package entry) does not
 * load `node:sqlite`. `createRequire` resolves in both the ESM and CJS builds
 * (tsup shims `import.meta.url` for CJS).
 */
export type DatabaseCtor = new (path: string, options?: { readonly?: boolean }) => DatabaseType;
let cachedDatabaseCtor: DatabaseCtor | undefined;

function loadDatabaseCtor(): DatabaseCtor {
  if (cachedDatabaseCtor !== undefined) return cachedDatabaseCtor;

  if (!isNodeSqliteAvailable()) {
    throw new Error(
      `This runtime has no node:sqlite module, which SQLiteStorage needs. ` +
        `node:sqlite is built into Node 22.16.0 and later (this is Node ${process.version}).`,
    );
  }
  cachedDatabaseCtor = createNodeSqliteDatabaseCtor() as unknown as DatabaseCtor;
  return cachedDatabaseCtor;
}

/** Test seam: forget the resolved driver so a different one can be selected. */
export function __resetDatabaseCtorForTests(): void {
  cachedDatabaseCtor = undefined;
}

/**
 * Resolve the same SQLite driver constructor used by `SQLiteStorage`.
 *
 * Exported so a separate procedural-graph backing can honor the same driver
 * selection without duplicating fallback logic (A12).
 */
export function resolveSQLiteDatabaseCtor(): DatabaseCtor {
  return loadDatabaseCtor();
}

/**
 * The `synchronous` pragma mode `SQLiteStorage` applies, resolved from
 * `MEMORY_SQLITE_SYNCHRONOUS` (see `resolveSynchronousMode`). Exported so
 * sibling SQLite databases (the procedural-graph backing) honour the same
 * operator setting.
 */
export function resolveSQLiteSynchronousMode(): 'FULL' | 'NORMAL' | 'OFF' {
  const raw = (process.env.MEMORY_SQLITE_SYNCHRONOUS ?? 'NORMAL').trim().toUpperCase();
  return raw === 'FULL' || raw === 'OFF' ? raw : 'NORMAL';
}

/**
 * Replace the bare "no such module: fts5" error with one that identifies the cause.
 *
 * `SQLiteStorage` stores its full-text index in an FTS5 virtual table. `node:sqlite` includes
 * FTS5 from Node 22.16.0 (nodejs/node#57621). Older Node versions cannot create the table.
 * SQLite returns only "no such module: fts5". The function returns any other value unchanged.
 */
export function explainMissingFts5(error: unknown): unknown {
  if (!(error instanceof Error) || !/no such module: fts5/i.test(error.message)) return error;
  return new Error(
    `This SQLite build has no FTS5 module, which SQLiteStorage needs. ` +
      `node:sqlite in Node older than 22.16.0 has none (this is Node ${process.version}). ` +
      `Use Node 22.16.0 or later.`,
    { cause: error }
  );
}

/**
 * True when SQLite reports a posting in the full-text index for a row that the entities
 * table no longer holds (SQLITE_CORRUPT_VTAB, "fts5: missing row N from content table").
 * A release that replaces a row with `INSERT OR REPLACE` leaves such a posting. The message is the same on both drivers.
 */
function isStaleFtsPostingError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return (
    (error as { code?: unknown }).code === 'SQLITE_CORRUPT_VTAB' ||
    /fts5: missing row \d+ from content table/i.test(error.message)
  );
}
import { RunExclusiveMutex } from '../utils/RunExclusiveMutex.js';
import { InFlightWrites, trackWriteMethods } from '../utils/inFlightWrites.js';
import type { KnowledgeGraph, Entity, Relation, ReadonlyKnowledgeGraph, IGraphStorage, LowercaseData } from '../types/index.js';
import {
  clearAllSearchCaches,
  bumpEntityGeneration,
  bumpRelationGeneration,
} from '../utils/searchCache.js';
import { NameIndex, RelationIndex, TypeIndex, computeLowercase } from '../utils/indexes.js';
import { sanitizeObject, validateFilePath, AsyncMutex } from '../utils/index.js';
import { EntityNotFoundError, DuplicateEntityError, StorageNotLoadedError } from '../utils/errors.js';
import { setOwnValue } from '../utils/ownValue.js';
import { logger } from '../utils/logger.js';
import { readEnvPositiveIntOrDefault } from '../utils/envConfig.js';

/** Busy timeout of the writer connection, in milliseconds. */
const OPEN_BUSY_TIMEOUT_MS = 5000;

/**
 * Default busy timeout, in milliseconds, of an open that a sync read starts.
 * `MEMORY_SQLITE_SYNC_OPEN_BUSY_TIMEOUT_MS` overrides it.
 */
const SYNC_OPEN_BUSY_TIMEOUT_MS = 250;

/** Busy timeout of an open that a sync read starts. */
function syncReadBusyTimeoutMs(): number {
  return readEnvPositiveIntOrDefault('MEMORY_SQLITE_SYNC_OPEN_BUSY_TIMEOUT_MS', SYNC_OPEN_BUSY_TIMEOUT_MS);
}
import { randomUUID } from 'node:crypto';
import { PartialIndexAdvisor, type FilterObservation } from '../search/PartialIndexAdvisor.js';
import { GraphEventEmitter } from './GraphEventEmitter.js';
import {
  deleteNamesFromSnapshot,
  entitiesByTypeFromIndexes,
  rebuildRelationIndexes,
  deleteRelationsFromSnapshot,
  bindStorageCacheState,
  relationKeyOf,
  removeEntitiesFromIndexes,
  upsertEntityInCache,
  upsertRelationInCache,
  type StorageCacheOwner,
  type StorageCacheState,
} from './storageCache.js';


/**
 * The steps that differ between the entity and the relation append paths.
 * Each step receives the storage as `owner`, so that the steps can be shared
 * static values.
 *
 * `writeAll` takes the whole list. Its parameter has the name of the public
 * parameter (`entities`, `relations`), so that a list that is not iterable
 * fails with the same message as before: V8 prints the source text of the
 * failing expression.
 */
interface AppendDescriptor<T> {
  /** Writes the items to the database, without a transaction of its own. */
  writeAll(owner: SQLiteStorage, items: readonly T[]): void;
  /** Upserts one item into the cache and indexes. */
  upsert(owner: SQLiteStorage, item: T): void;
  /** Bumps the generation counter of the item kind. */
  bumpGeneration(owner: SQLiteStorage): void;
  /** Emits the created event of one item. */
  emit(owner: SQLiteStorage, item: T): void;
}

/**
 * SQLiteStorage manages persistence of the knowledge graph using native SQLite.
 *
 * Uses `node:sqlite` (Node 22.16+) with full FTS5 support,
 * referential integrity, and proper ACID transactions.
 *
 * @example
 * ```typescript
 * const storage = new SQLiteStorage('/path/to/memory.db');
 * await storage.ensureLoaded();
 * const graph = await storage.loadGraph();
 * ```
 */
export class SQLiteStorage implements IGraphStorage {
  /** Write calls that have not settled; {@link whenWritesSettled} waits for them. */
  readonly #writes = new InFlightWrites();

  static {
    trackWriteMethods(SQLiteStorage.prototype, (self) => (self as SQLiteStorage).#writes);
  }

  /**
   * Wait until every write call that started before this call has settled. Opens nothing.
   *
   * @returns A promise that never rejects.
   */
  whenWritesSettled(): Promise<void> {
    return this.#writes.whenIdle();
  }

  /**
   * Mutex for thread-safe access to storage operations.
   * Prevents concurrent writes from corrupting the cache.
   * Note: SQLite itself handles file-level locking, but we need
   * to protect our in-memory cache and index operations.
   */
  private mutex = new RunExclusiveMutex();

  /**
   * Application-level mutex for managers to serialize validate+mutate+save.
   * Mirrors `GraphStorage.graphMutex` — `EntityManager` / `RelationManager` /
   * `ObservationManager` acquire it around their read-modify-write cycles,
   * so it must exist on every backend those managers can be handed.
   * (Previously missing here, which made manager-level batch mutations
   * crash on the SQLite backend.)
   */
  readonly graphMutex = new AsyncMutex();

  /**
   * SQLite database instance for writes and write-transaction reads.
   */
  private db: DatabaseType | null = null;

  /**
   * Read-only connection pool. WAL mode (set in `initialize()`) lets these
   * read concurrently with the writer at the SQLite level. Round-robin
   * checkout via `pickReadConnection()` keeps the rotation cheap.
   *
   * Sized by `MEMORY_SQLITE_READ_POOL_SIZE` (default 4). Set to 0 or 1 to
   * route reads through the writer connection.
   */
  private readPool: DatabaseType[] = [];

  /**
   * Round-robin cursor over `readPool`. Wraps modulo pool size.
   */
  private readPoolCursor: number = 0;

  /**
   * Partial-index advisor (deprecated, DES-9). Only counts filter shapes
   * when `MEMORY_SQLITE_AUTO_INDEX` is set; it never creates indexes.
   * Legacy `idx_advisor_*` indexes are dropped on `close()`.
   */
  private readonly partialIndexAdvisor: PartialIndexAdvisor = new PartialIndexAdvisor();

  /**
   * Whether the database has been initialized.
   */
  private initialized: boolean = false;

  /** True after `close()`. A sync read then serves the retained cache and opens nothing. */
  private closed = false;

  /** True while `initialize()` runs, so a re-entrant call opens nothing. */
  private opening = false;

  /**
   * In-memory cache for fast read operations.
   * Synchronized with SQLite on writes.
   */
  private cache: KnowledgeGraph | null = null;

  /**
   * Public read-only view of the in-memory cache. Side-effect-free —
   * does NOT force a load. Returns null when the cache has not been
   * populated yet. Mirrors `GraphStorage.cachedGraph` so observability
   * code (`ctx.diagnostics`) works uniformly across both backends.
   *
   * Ownership: this is the LIVE cache in every environment (never copied
   * or frozen, updated in place). Do not mutate it or keep it as a
   * snapshot; use `getGraphForMutation()` for an independent copy.
   */
  get cachedGraph(): KnowledgeGraph | null {
    return this.cache;
  }

  /**
   * O(1) entity lookup by name.
   */
  private nameIndex: NameIndex = new NameIndex();

  /**
   * O(1) entity lookup by type.
   */
  private typeIndex: TypeIndex = new TypeIndex();

  /**
   * Pre-computed lowercase data for search optimization.
   */
  private lowercaseCache: Map<string, LowercaseData> = new Map();

  /**
   * Pending changes counter for batching disk writes.
   * Note: SQLite writes to disk immediately, but we track for API compatibility.
   */
  private pendingChanges: number = 0;

  /** True after a search met a stale full-text posting and logged it. `compact()` clears it. */
  private staleFtsPostingLogged: boolean = false;

  /**
   * Warm-cache outgoing/incoming adjacency index. Kept in lockstep with
   * `cache.relations`, matching GraphStorage's RelationIndex path, so
   * relation reads never scan the full relation array.
   */
  private relationIndex: RelationIndex = new RelationIndex();

  /**
   * Event emitter for graph change notifications. Mirrors
   * `GraphStorage.eventEmitter` so event-driven derived views
   * (`TFIDFEventSync`, `GraphRankPrior`, embedding caches, the columnar
   * observation shadow store, `TransitionLedger`) work identically on the
   * SQLite backend.
   */
  private eventEmitter: GraphEventEmitter = new GraphEventEmitter();

  /**
   * O(1) relation lookup by composite key (`from to relationType`),
   * mapping to the live relation object in `cache.relations`. Replaces
   * the previous per-append `findIndex` scan (S3: O(1) cache
   * maintenance) and powers targeted relation deletes.
   */
  private relationKeyMap: Map<string, Relation> = new Map();

  /**
   * Per-connection prepared-statement caches (S3: hoisted `prepare()`).
   * The driver does not auto-cache statements, so hot paths were
   * paying a re-compile per call. Keyed weakly by connection so pooled
   * readers get their own statements and everything is dropped
   * automatically when a connection handle is discarded (e.g.
   * `clearCache()` recreating the database).
   */
  private stmtCaches: WeakMap<DatabaseType, Map<string, Statement>> = new WeakMap();

  /** OPT-1: connection for which `ensureEmbeddingsTable` already ran. */
  private embeddingsTableReadyFor: DatabaseType | null = null;

  /**
   * Get (or lazily prepare) a cached statement for a connection.
   */
  private prepareCached(conn: DatabaseType, sql: string): Statement {
    let cache = this.stmtCaches.get(conn);
    if (!cache) {
      cache = new Map();
      this.stmtCaches.set(conn, cache);
    }
    let stmt = cache.get(sql);
    if (!stmt) {
      stmt = conn.prepare(sql);
      cache.set(sql, stmt);
    }
    return stmt;
  }

  /**
   * Validated database file path (after path traversal checks).
   */
  private readonly validatedDbFilePath: string;

  /**
   * Cache and index members for the shared cache steps. Each data member is
   * a getter, so a read takes the current value of the field.
   */
  private readonly cacheState: StorageCacheState;

  /**
   * Create a new SQLiteStorage instance.
   *
   * @param dbFilePath - Absolute path to the SQLite database file
   * @throws FileOperationError If path traversal is detected
   */
  constructor(dbFilePath: string) {
    // Security: Validate path to prevent path traversal attacks.
    // confineToBase=false: dbFilePath comes from ManagerContext, which
    // already validated it. Tests pass tmpdir() paths; the ".." segment
    // defense-in-depth check still runs.
    this.validatedDbFilePath = validateFilePath(dbFilePath, undefined, false);
    this.cacheState = SQLiteStorage.cacheStateOf(this);
    if (this.partialIndexAdvisor.enabled) {
      logger.warn(
        'MEMORY_SQLITE_AUTO_INDEX is deprecated and has no effect on query plans: ' +
          'full indexes already cover entityType/projectId/isLatest/contentHash and ' +
          'no in-tree read path records filters. The flag will be removed in v5. ' +
          '(see docs/development/DESIGN_PASS_2026-11-04.md DES-9)',
      );
    }
  }

  /**
   * Build the cache and index members for `owner`. Each getter reads the
   * owner field at the moment of use.
   */
  private static cacheStateOf(owner: SQLiteStorage): StorageCacheState {
    return bindStorageCacheState(owner as unknown as StorageCacheOwner, {
      set(entity: Entity): void {
        owner.updateLowercaseCache(entity);
      },
      remove(entity: Entity): void {
        owner.lowercaseCache.delete(entity.name);
      },
    });
  }

  /**
   * Get the event emitter for subscribing to graph changes.
   *
   * Emission parity with `GraphStorage` (one-for-one at the equivalent
   * mutation points):
   * - `graph:loaded` — after `loadCache()` populates the in-memory cache
   * - `graph:saved` — after `saveGraph()` commits a full-graph write
   * - `entity:created` — `appendEntity()`
   * - `relation:created` — `appendRelation()`
   * - `entity:updated` — `updateEntity()` (with `previousValues`)
   * - rename events (`entity:renamed` → `entity:deleted` → `entity:created`)
   *   are emitted by `EntityManager.renameEntity` (manager level, same as
   *   the JSONL path) — `renameEntity()` here intentionally emits nothing
   *   so each event fires exactly once.
   *
   * @returns GraphEventEmitter instance
   *
   * @example
   * ```typescript
   * const storage = new SQLiteStorage('/data/memory.db');
   *
   * storage.events.on('entity:created', (event) => {
   *   console.log(`Entity ${event.entity.name} created`);
   * });
   * ```
   */
  get events(): GraphEventEmitter {
    return this.eventEmitter;
  }

  /**
   * Resolve the `synchronous` pragma mode from `MEMORY_SQLITE_SYNCHRONOUS`.
   *
   * **Durability tradeoff (S3):** the default is `NORMAL` — the canonical
   * pairing with WAL mode. In WAL, `NORMAL` only fsyncs at checkpoint
   * time instead of on every commit (~2–10× commit throughput). The
   * database can never be corrupted by this setting (WAL commits are
   * still crash-consistent); the exposure is that the most recent
   * commit(s) since the last checkpoint may be lost on **power loss /
   * OS crash** (not on application crash). Operators who need every
   * commit fsynced can set `MEMORY_SQLITE_SYNCHRONOUS=FULL`; `OFF`
   * trades all durability for speed (testing / ephemeral data only).
   * Invalid values fall back to `NORMAL`.
   */
  private static resolveSynchronousMode(): 'FULL' | 'NORMAL' | 'OFF' {
    return resolveSQLiteSynchronousMode();
  }

  /**
   * Open the database, create the schema and load the cache when the
   * database is not open yet.
   */
  private initialize(busyTimeoutMs = OPEN_BUSY_TIMEOUT_MS): void {
    if (this.initialized || this.opening) return;
    this.opening = true;
    let counts: { entities: number; relations: number };
    try {
      counts = this.openAndPrepare(busyTimeoutMs);
    } catch (error) {
      // A failed start must not leave the writer or read pool open.
      // The next call opens a new set. Open handles keep the file locked on Windows.
      // The storage is not closed, so the next sync read tries the open again.
      this.releaseHandles();
      throw error;
    } finally {
      this.opening = false;
    }
    // The storage is fully usable before the event fires, so a listener
    // that reads the storage opens nothing again.
    this.eventEmitter.emitGraphLoaded(counts.entities, counts.relations);
  }

  private openAndPrepare(busyTimeoutMs: number): { entities: number; relations: number } {
    // Open database (creates file if it doesn't exist). The native addon is
    // loaded lazily here — see loadDatabaseCtor.
    const Database = loadDatabaseCtor();
    this.db = new Database(this.validatedDbFilePath);
    if (process.platform !== 'win32') {
      try {
        const currentMode = statSync(this.validatedDbFilePath).mode & 0o777;
        const restrictedMode = currentMode & 0o600;
        if (currentMode !== restrictedMode) {
          chmodSync(this.validatedDbFilePath, restrictedMode);
        }
      } catch (error) {
        // Permission hardening is best-effort on filesystems/platforms that do
        // not implement POSIX chmod semantics; database initialization proceeds.
        logger.warn(
          `[SQLiteStorage] Could not restrict database permissions: ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      }
    }

    // Enable foreign keys and WAL mode for better performance
    this.db.pragma('foreign_keys = ON');
    this.db.pragma('journal_mode = WAL');

    // S3 write-side tuning:
    // - synchronous: see resolveSynchronousMode() for the durability
    //   tradeoff (default NORMAL, override via MEMORY_SQLITE_SYNCHRONOUS)
    // - busy_timeout: wait up to 5s on a locked database instead of
    //   failing immediately with SQLITE_BUSY
    // - cache_size: 64 MB page cache (negative value = KiB)
    // - temp_store: keep temp tables/indices in memory
    this.db.pragma(`synchronous = ${SQLiteStorage.resolveSynchronousMode()}`);
    this.db.pragma(`busy_timeout = ${busyTimeoutMs}`);
    this.db.pragma('cache_size = -64000');
    this.db.pragma('temp_store = MEMORY');

    // Spin up the read pool while the writer connection is still live so
    // file creation and pragmas have already happened.
    this.initReadPool();

    // Create tables and indexes
    this.createTables();

    // Drop the postings that an older release left in the full-text index
    this.repairFullTextIndex();

    // Load cache from database
    const counts = this.loadCache();
    if (busyTimeoutMs !== OPEN_BUSY_TIMEOUT_MS) {
      this.db.pragma(`busy_timeout = ${OPEN_BUSY_TIMEOUT_MS}`);
    }

    this.initialized = true;
    this.closed = false;
    return counts;
  }

  /**
   * Open the database for a sync read when the storage was never opened.
   * Every sync accessor calls this method first, so a sync read on a fresh
   * storage sees the stored records. The method opens nothing after
   * `close()`, whatever was called since; only `ensureLoaded()` reopens a
   * closed storage. It opens nothing while an open runs, and nothing when
   * the database file does not exist, so a read returns not-found and
   * creates no file. The open waits at most the sync-read busy timeout for
   * a lock that another connection holds.
   *
   * @throws StorageNotLoadedError with the cause attached when the database
   *   cannot be opened.
   */
  private openForSyncRead(): void {
    if (this.initialized || this.closed || this.opening) return;
    if (!existsSync(this.validatedDbFilePath)) return;
    try {
      this.initialize(syncReadBusyTimeoutMs());
    } catch (error) {
      throw new StorageNotLoadedError(this.validatedDbFilePath, 'the database cannot be opened', error);
    }
  }

  /**
   * Create database tables, indexes, and FTS5 virtual table.
   */
  private createTables(): void {
    if (!this.db) throw new Error('Database not initialized');
    const db = this.db;
    const isFreshSchema =
      db.prepare(`SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'entities'`).get() === undefined;

    const applySchema = (): void => {
      // Entities table with referential integrity for parentId.
      // contentHash and agentMetadata are added by migrateEntitiesTable for
      // backwards compatibility with v1.10 and earlier DBs; new DBs created
      // here also get them via that same migration call below.
      db.exec(`
      CREATE TABLE IF NOT EXISTS entities (
        name TEXT PRIMARY KEY,
        id TEXT,
        entityType TEXT NOT NULL,
        observations TEXT NOT NULL,
        tags TEXT,
        importance INTEGER,
        parentId TEXT REFERENCES entities(name) ON DELETE SET NULL,
        createdAt TEXT NOT NULL,
        lastModified TEXT NOT NULL,
        projectId TEXT,
        version INTEGER DEFAULT 1,
        parentEntityName TEXT,
        rootEntityName TEXT,
        isLatest INTEGER DEFAULT 1,
        supersededBy TEXT,
        contentHash TEXT,
        agentMetadata TEXT
      )
    `);

      // Relations table with referential integrity (CASCADE delete)
      // Phase 1 Sprint 5: Added weight, confidence, properties, metadata columns
      db.exec(`
      CREATE TABLE IF NOT EXISTS relations (
        fromEntity TEXT NOT NULL REFERENCES entities(name) ON DELETE CASCADE,
        toEntity TEXT NOT NULL REFERENCES entities(name) ON DELETE CASCADE,
        relationType TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        lastModified TEXT NOT NULL,
        weight REAL,
        confidence REAL,
        properties TEXT,
        metadata TEXT,
        PRIMARY KEY (fromEntity, toEntity, relationType)
      )
    `);

      // Schema migration for existing DBs (Phase 1 Sprint 5)
      this.migrateRelationsTable();

      // Schema migration for existing DBs (v1.8.0)
      this.migrateEntitiesTable();
      this.migrateEmbeddingsTable();

      // Indexes for fast lookups
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_type ON entities(entityType)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_parent ON entities(parentId)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entities_projectId ON entities(projectId)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entities_isLatest ON entities(isLatest)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_relation_from ON relations(fromEntity)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_relation_to ON relations(toEntity)`);

      // Phase 4 Sprint 1: Additional indexes for range queries (O(n) -> O(log n))
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_importance ON entities(importance)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_lastmodified ON entities(lastModified)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_createdat ON entities(createdAt)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_relation_type ON relations(relationType)`);
      db.exec(`
      CREATE INDEX IF NOT EXISTS idx_entities_session_created_at
      ON entities(
        CASE
          WHEN json_valid(agentMetadata)
          THEN json_extract(agentMetadata, '$.sessionId')
        END,
        createdAt
      )
    `);

      // Phase 1 Sprint 5: Indexes for relation metadata queries
      db.exec(`CREATE INDEX IF NOT EXISTS idx_relation_weight ON relations(weight)`);
      db.exec(`CREATE INDEX IF NOT EXISTS idx_relation_confidence ON relations(confidence)`);

      // Composite index for common query patterns (type + importance filtering)
      db.exec(`CREATE INDEX IF NOT EXISTS idx_entity_type_importance ON entities(entityType, importance)`);

      // FTS5 virtual table for full-text search
      // content='' makes it an external content table (we manage content ourselves)
      try {
        db.exec(`
        CREATE VIRTUAL TABLE IF NOT EXISTS entities_fts USING fts5(
          name,
          entityType,
          observations,
          tags,
          content='entities',
          content_rowid='rowid'
        )
      `);
      } catch (error) {
        throw explainMissingFts5(error);
      }

      // Triggers to keep FTS5 index in sync with entities table
      db.exec(`
      CREATE TRIGGER IF NOT EXISTS entities_ai AFTER INSERT ON entities BEGIN
        INSERT INTO entities_fts(rowid, name, entityType, observations, tags)
        VALUES (NEW.rowid, NEW.name, NEW.entityType, NEW.observations, NEW.tags);
      END
    `);

      db.exec(`
      CREATE TRIGGER IF NOT EXISTS entities_ad AFTER DELETE ON entities BEGIN
        INSERT INTO entities_fts(entities_fts, rowid, name, entityType, observations, tags)
        VALUES ('delete', OLD.rowid, OLD.name, OLD.entityType, OLD.observations, OLD.tags);
      END
    `);

      db.exec(`
      CREATE TRIGGER IF NOT EXISTS entities_au AFTER UPDATE ON entities BEGIN
        INSERT INTO entities_fts(entities_fts, rowid, name, entityType, observations, tags)
        VALUES ('delete', OLD.rowid, OLD.name, OLD.entityType, OLD.observations, OLD.tags);
        INSERT INTO entities_fts(rowid, name, entityType, observations, tags)
        VALUES (NEW.rowid, NEW.name, NEW.entityType, NEW.observations, NEW.tags);
      END
    `);
    };

    // On a fresh database, wrap all DDL statements in a single IMMEDIATE
    // transaction (1 commit instead of ~25 autocommit commits). On an existing
    // database, run directly so clean opens take no write lock and any
    // migration backfill honors SQLite's busy_timeout without deferred-upgrade
    // SQLITE_BUSY aborts.
    if (isFreshSchema) {
      db.transaction(applySchema).immediate!();
    } else {
      applySchema();
    }
  }

  /**
   * Value of `PRAGMA user_version` for a database whose full-text index holds no
   * posting of a replaced row. A database from an older release reads 0.
   */
  private static readonly FTS_REPAIRED_VERSION = 1;

  /**
   * Rebuild the full-text index once for a database that an older release wrote.
   * That release replaced rows with `INSERT OR REPLACE`. The write left the
   * postings of the old rows in the index. The marker in `user_version` stops a
   * rebuild on later opens. A new database holds no rows, so its rebuild costs nothing.
   */
  private repairFullTextIndex(): void {
    const db = this.db!;
    const version = db.pragma('user_version', { simple: true }) as number;
    if (version >= SQLiteStorage.FTS_REPAIRED_VERSION) return;

    db.transaction(() => {
      db.exec(`INSERT INTO entities_fts(entities_fts) VALUES('rebuild')`);
      db.pragma(`user_version = ${SQLiteStorage.FTS_REPAIRED_VERSION}`);
    })();
  }

  /**
   * Add each column that `table` lacks, in the order given. Reads the
   * table's columns once, before the first `ALTER`. A caller that has read
   * them already passes them as `present`, so the table is not read twice.
   */
  private ensureColumns(
    table: 'relations' | 'entities' | 'embeddings',
    columns: ReadonlyArray<readonly [name: string, ddl: string]>,
    present: ReadonlyArray<{ name: string }> = this.db!.pragma(`table_info(${table})`) as Array<{ name: string }>,
  ): void {
    const existing = new Set(present.map(c => c.name));
    for (const [name, ddl] of columns) {
      if (!existing.has(name)) {
        this.db!.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${ddl}`);
      }
    }
  }

  /**
   * Phase 1 Sprint 5: Migrate relations table to add metadata columns.
   * Checks if columns exist and adds them if not for backward compatibility.
   */
  private migrateRelationsTable(): void {
    if (!this.db) return;

    // Add missing columns for metadata support
    this.ensureColumns('relations', [
      ['weight', 'REAL'],
      ['confidence', 'REAL'],
      ['properties', 'TEXT'],
      ['metadata', 'TEXT'],
    ]);
  }

  /**
   * v1.8.0: Migrate entities table to add version chain and projectId columns.
   * Checks if columns exist and adds them if not for backward compatibility.
   */
  private migrateEntitiesTable(): void {
    if (!this.db) return;

    // Add missing columns for v1.8.0 fields
    this.ensureColumns('entities', [
      ['projectId', 'TEXT'],
      ['version', 'INTEGER DEFAULT 1'],
      ['parentEntityName', 'TEXT'],
      ['rootEntityName', 'TEXT'],
      ['isLatest', 'INTEGER DEFAULT 1'],
      ['supersededBy', 'TEXT'],
      ['contentHash', 'TEXT'],
      // Single JSON-blob column for AgentEntity / SessionEntity /
      // ArtifactEntity extension fields. Subsumes the field-list drift
      // problem: future schema additions just extend the JSON shape.
      ['agentMetadata', 'TEXT'],
      // Stable opaque entity identifier (survives renames). New DBs get
      // the column via CREATE TABLE; this ALTER covers pre-existing DBs.
      ['id', 'TEXT'],
    ]);

    // Backfill: assign a stable id to any row that lacks one (pre-id DBs,
    // or rows written by code paths that bypass EntityManager). Idempotent
    // — the WHERE clause makes re-runs a no-op. Done in JS (not
    // randomblob SQL) so ids are proper RFC 4122 UUIDs, matching
    // EntityManager.createEntities.
    const missing = this.db.prepare('SELECT name FROM entities WHERE id IS NULL').all() as Array<{ name: string }>;
    if (missing.length > 0) {
      const backfill = this.db.prepare('UPDATE entities SET id = ? WHERE name = ?');
      const tx = this.db.transaction(() => {
        for (const row of missing) {
          backfill.run(randomUUID(), row.name);
        }
      });
      tx();
    }

    // Create indexes (idempotent)
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_entities_projectId ON entities(projectId)`);
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_entities_isLatest ON entities(isLatest)`);
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_entities_content_hash ON entities(contentHash)`);
  }

  /**
   * Migrate the embeddings table to add the contentHash column.
   * Does nothing when the table does not exist yet; `ensureEmbeddingsTable`
   * creates it with the column.
   */
  private migrateEmbeddingsTable(): void {
    if (!this.db) return;

    const columns = this.db.pragma('table_info(embeddings)') as Array<{ name: string }>;
    if (columns.length === 0) return;

    this.ensureColumns('embeddings', [['contentHash', 'TEXT']], columns);
  }

  /**
   * Fields that round-trip through the `agentMetadata` JSON blob column.
   * Native columns (importance, projectId, version, contentHash, etc.) are
   * stored separately for SQL-side queryability. Everything else lives in
   * the blob to avoid schema-migration drift as the type system evolves.
   * Mirrors `OPTIONAL_PERSISTED_ENTITY_FIELDS` (persistedEntityFields.ts) minus
   * the fields that already have native columns.
   */
  private static readonly EXTENSION_FIELDS: ReadonlyArray<string> = [
    // Core Entity (not in native columns)
    'ttl', 'confidence',
    // η.4.4 temporal versioning expansion
    'validFrom', 'validUntil', 'observationMeta',
    // Entity state machine
    'lifecycleStatus',
    'causedByFailureId',
    // AgentEntity (types/agent-memory.ts)
    'memoryType', 'sessionId', 'conversationId', 'taskId',
    'expiresAt', 'isWorkingMemory', 'promotedAt', 'promotedFrom', 'markedForPromotion',
    'accessCount', 'lastAccessedAt', 'accessPattern',
    'confirmationCount', 'decayRate',
    'agentId', 'visibility', 'source',
    'allowedRoles', 'visibleFrom', 'visibleUntil',
    // SessionEntity (types/agent-memory.ts)
    'startedAt', 'endedAt', 'status',
    'goalDescription', 'taskType', 'userIntent',
    'memoryCount', 'consolidatedCount',
    'previousSessionId', 'relatedSessionIds',
    'outcome', 'failureCauses',
    // ArtifactEntity (types/artifact.ts)
    'artifactType', 'toolName', 'shortId',
    // v2.1.x subclass-manager record fields (GraphStorage parity)
    'heuristicRecord',
    'planRecord',
    'decisionRecord', 'exclusionRule', 'projectContextRecord', 'toolAffordanceRecord',
    'prospectiveRecord', 'failureRecord', 'reflectionRecord',
    // ProspectiveEntity (types/agent-memory.ts)
    'trigger', 'action', 'lifecycle', 'maxFireCount', 'cancelOnEvent',
    // Recursa record fields (types/skills.ts, types/learning.ts)
    'skillRecord',
    'instructionSetRecord',
    'knowledgeSnapshotRecord',
    'knowledgeRevisionRecord',
    'navigationNodeRecord',
    'coverageRecord',
    'taskRecord',
    'learningTraceRecord',
  ];

  private static readonly EXTENSION_FIELD_SET: ReadonlySet<string> = new Set(
    SQLiteStorage.EXTENSION_FIELDS,
  );

  /** Build the JSON blob payload for the `agentMetadata` column. */
  private serializeExtensionFields(entity: Entity): string | null {
    const src = entity as unknown as Record<string, unknown>;
    const keys = Object.keys(src);
    let remaining = 0;
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i]!;
      if (SQLiteStorage.EXTENSION_FIELD_SET.has(key) && src[key] !== undefined) {
        remaining++;
      }
    }
    if (remaining === 0) return null;

    const out: Record<string, unknown> = {};
    const fields = SQLiteStorage.EXTENSION_FIELDS;
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i]!;
      const v = src[field];
      if (v !== undefined) {
        out[field] = v;
        if (--remaining === 0) break;
      }
    }
    return JSON.stringify(out);
  }

  /** Inverse of `serializeExtensionFields`. Tolerant of malformed JSON. */
  private parseExtensionFields(blob: string | null): Record<string, unknown> {
    if (!blob) return {};
    try {
      const parsed: unknown = JSON.parse(blob);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }

  /**
   * Load all data from SQLite into memory cache.
   */
  private loadCache(): { entities: number; relations: number } {
    if (!this.db) throw new Error('Database not initialized');

    // Load entities
    const entityRows = this.prepareCached(this.db, `SELECT * FROM entities`).all() as EntityRow[];
    const entities = new Array<Entity>(entityRows.length);
    for (let i = 0; i < entityRows.length; i++) {
      const entity = this.rowToEntity(entityRows[i]!);
      entities[i] = entity;
      this.updateLowercaseCache(entity);
    }

    // Load relations
    const relationRows = this.prepareCached(this.db, `SELECT * FROM relations`).all() as RelationRow[];
    const relations = new Array<Relation>(relationRows.length);
    for (let i = 0; i < relationRows.length; i++) {
      relations[i] = this.rowToRelation(relationRows[i]!);
    }

    this.cache = { entities, relations };

    // Build indexes for O(1) lookups
    this.nameIndex.build(entities);
    this.typeIndex.build(entities);
    this.rebuildRelationIndexes(relations);

    // initialize() emits graph:loaded once the storage is fully open.
    return { entities: entities.length, relations: relations.length };
  }

  /**
   * Rebuild the adjacency and composite-key indexes from a relation array.
   */
  private rebuildRelationIndexes(relations: Relation[]): void {
    rebuildRelationIndexes(this.relationIndex, this.relationKeyMap, relations);
  }

  /**
   * Convert a database row to an Entity object.
   */
  private rowToEntity(row: EntityRow): Entity {
    let observations: string[];
    let tags: string[] | undefined;
    try {
      observations = JSON.parse(row.observations);
    } catch {
      logger.warn(`SQLiteStorage: malformed JSON in observations for entity "${row.name}"`);
      observations = [];
    }
    try {
      tags = row.tags ? JSON.parse(row.tags) : undefined;
    } catch {
      logger.warn(`SQLiteStorage: malformed JSON in tags for entity "${row.name}"`);
      tags = undefined;
    }
    const entity: Entity = {
      name: row.name,
      entityType: row.entityType,
      observations,
      tags,
      importance: row.importance ?? undefined,
      parentId: row.parentId ?? undefined,
      createdAt: row.createdAt,
      lastModified: row.lastModified,
    };

    // Stable entity id (survives renames)
    if (row.id != null) entity.id = row.id;

    // v1.8.0: version chain and projectId fields
    if (row.projectId != null) entity.projectId = row.projectId;
    if (row.version != null) entity.version = row.version;
    if (row.parentEntityName != null) entity.parentEntityName = row.parentEntityName;
    if (row.rootEntityName != null) entity.rootEntityName = row.rootEntityName;
    if (row.isLatest != null) entity.isLatest = row.isLatest === 1;
    if (row.supersededBy != null) entity.supersededBy = row.supersededBy;

    // v1.11.0: contentHash + AgentEntity / SessionEntity / ArtifactEntity
    // extension fields. contentHash has its own indexed column; everything
    // else round-trips through the agentMetadata JSON blob.
    if (row.contentHash != null) entity.contentHash = row.contentHash;
    if (row.agentMetadata) {
      const ext = this.parseExtensionFields(row.agentMetadata);
      // JSON.parse makes `constructor` and `prototype` safe own keys, and
      // setOwnValue keeps an own `__proto__` key as data.
      const target = entity as unknown as Record<string, unknown>;
      const keys = Object.keys(ext);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i]!;
        if (key === '__proto__') {
          setOwnValue(target, key, ext[key]);
        } else {
          target[key] = ext[key];
        }
      }
    }

    return entity;
  }

  /**
   * Convert a database row to a Relation object.
   * Phase 1 Sprint 5: Includes metadata fields.
   */
  private rowToRelation(row: RelationRow): Relation {
    const relation: Relation = {
      from: row.fromEntity,
      to: row.toEntity,
      relationType: row.relationType,
      createdAt: row.createdAt,
      lastModified: row.lastModified,
    };

    // Only include optional metadata fields if present
    if (row.weight !== null) relation.weight = row.weight;
    if (row.confidence !== null) relation.confidence = row.confidence;
    if (row.properties !== null) {
      try { relation.properties = JSON.parse(row.properties); } catch {
        logger.warn(`SQLiteStorage: malformed JSON in properties for relation "${row.fromEntity}->${row.toEntity}"`);
      }
    }
    if (row.metadata !== null) {
      try { relation.metadata = JSON.parse(row.metadata); } catch {
        logger.warn(`SQLiteStorage: malformed JSON in metadata for relation "${row.fromEntity}->${row.toEntity}"`);
      }
    }

    return relation;
  }

  /**
   * Update lowercase cache for an entity.
   */
  private updateLowercaseCache(entity: Entity): void {
    this.lowercaseCache.set(entity.name, computeLowercase(entity));
  }

  // ==================== IGraphStorage Implementation ====================

  /**
   * Load the knowledge graph (read-only access).
   *
   * Ownership: the result is a READ-ONLY BORROWED VIEW. Do not mutate
   * it or any nested object, and do not keep it across writes. In
   * production it is the live cache (O(1), no copy). Outside production
   * (`NODE_ENV !== 'production'`) it is a deep-frozen copy, so a mutation
   * throws a TypeError. To change data, use getGraphForMutation().
   *
   * @returns Promise resolving to read-only knowledge graph view
   */
  async loadGraph(): Promise<ReadonlyKnowledgeGraph> {
    await this.ensureLoaded();
    return borrowGraphView(this.cache!);
  }

  /**
   * Get a mutable copy of the graph for write operations.
   *
   * Ownership: the result is a fully independent deep copy. The caller
   * owns every nested object, and edits never reach the live cache.
   *
   * @returns Promise resolving to mutable knowledge graph copy
   */
  async getGraphForMutation(): Promise<KnowledgeGraph> {
    await this.ensureLoaded();
    return deepCopyPlain(this.cache!);
  }

  /** Report whether the database is open and the cache is loaded. */
  isLoaded(): boolean {
    return this.initialized;
  }

  /**
   * Ensure the storage is loaded/initialized.
   *
   * @returns Promise resolving when ready
   */
  async ensureLoaded(): Promise<void> {
    if (!this.initialized) {
      this.initialize();
    }
  }

  /**
   * Save the entire knowledge graph to storage.
   *
   * THREAD-SAFE: Uses mutex to prevent concurrent write operations.
   * The storage saves and caches a copy of the graph, so a later change to
   * the caller's graph does not reach the cache.
   *
   * @param callerGraph - The knowledge graph to save
   * @returns Promise resolving when save is complete
   */
  async saveGraph(callerGraph: KnowledgeGraph): Promise<void> {
    const graph = deepCopyPlain(callerGraph);
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      // Disable foreign keys for bulk replace operation
      // This allows inserting entities with parentId references that may not exist
      // and relations with dangling references (which matches the original JSONL behavior)
      this.db.pragma('foreign_keys = OFF');

      try {
        const fallbackTimestamp = new Date().toISOString();
        const entityStmt = this.prepareCached(this.db, `
          INSERT INTO entities (name, id, entityType, observations, tags, importance, parentId, createdAt, lastModified, projectId, version, parentEntityName, rootEntityName, isLatest, supersededBy, contentHash, agentMetadata)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        const relationStmt = this.prepareCached(this.db, `
          INSERT INTO relations (fromEntity, toEntity, relationType, createdAt, lastModified, weight, confidence, properties, metadata)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        // Use transaction for atomicity
        const transaction = this.db.transaction(() => {
          // Clear existing data
          this.db!.exec('DELETE FROM relations');
          this.db!.exec('DELETE FROM entities');

          // Insert all entities
          const entities = graph.entities;
          for (let i = 0; i < entities.length; i++) {
            const entity = entities[i]!;
            entityStmt.run(
              entity.name,
              entity.id ?? null,
              entity.entityType,
              JSON.stringify(entity.observations),
              entity.tags ? JSON.stringify(entity.tags) : null,
              entity.importance ?? null,
              entity.parentId ?? null,
              entity.createdAt || fallbackTimestamp,
              entity.lastModified || fallbackTimestamp,
              entity.projectId ?? null,
              entity.version ?? 1,
              entity.parentEntityName ?? null,
              entity.rootEntityName ?? null,
              entity.isLatest === false ? 0 : 1,
              entity.supersededBy ?? null,
              entity.contentHash ?? null,
              this.serializeExtensionFields(entity),
            );
          }

          // Insert all relations (Phase 1 Sprint 5: with metadata)
          const relations = graph.relations;
          for (let i = 0; i < relations.length; i++) {
            const relation = relations[i]!;
            relationStmt.run(
              relation.from,
              relation.to,
              relation.relationType,
              relation.createdAt || fallbackTimestamp,
              relation.lastModified || fallbackTimestamp,
              relation.weight ?? null,
              relation.confidence ?? null,
              relation.properties ? JSON.stringify(relation.properties) : null,
              relation.metadata ? JSON.stringify(relation.metadata) : null,
            );
          }
        });

        transaction();
      } finally {
        // PRAGMA foreign_keys is connection-scoped, so always restore it even
        // when statement preparation or the transaction fails.
        this.db.pragma('foreign_keys = ON');
      }

      // Update cache
      this.cache = graph;
      this.lowercaseCache.clear();
      for (const entity of graph.entities) {
        this.updateLowercaseCache(entity);
      }

      // Rebuild indexes
      this.nameIndex.build(graph.entities);
      this.typeIndex.build(graph.entities);
      this.rebuildRelationIndexes(graph.relations);

      this.pendingChanges = 0;

      // Clear search caches (full clear is retained for true full-graph
      // writes; delta ops use generation bumps)
      clearAllSearchCaches();
      bumpEntityGeneration(this);
      bumpRelationGeneration(this);

      // Emit graph:saved (parity with GraphStorage.saveGraphInternal)
      this.eventEmitter.emitGraphSaved(graph.entities.length, graph.relations.length);
    });
  }

  /**
   * SQL for the entity upsert used by `appendEntity`/`appendEntities`.
   * Prepared once per connection via `prepareCached` (S3).
   *
   * An existing name is updated in place. `INSERT OR REPLACE` deletes the old row
   * first. With foreign keys on, that delete drops the relations of the entity and
   * clears the `parentId` of its children. The old full-text posting stays in the
   * index, because `recursive_triggers` is off and `entities_ad` does not fire.
   */
  private static readonly UPSERT_ENTITY_SQL = `
        INSERT INTO entities (name, id, entityType, observations, tags, importance, parentId, createdAt, lastModified, projectId, version, parentEntityName, rootEntityName, isLatest, supersededBy, contentHash, agentMetadata)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(name) DO UPDATE SET
          id = excluded.id, entityType = excluded.entityType, observations = excluded.observations,
          tags = excluded.tags, importance = excluded.importance, parentId = excluded.parentId,
          createdAt = excluded.createdAt, lastModified = excluded.lastModified, projectId = excluded.projectId,
          version = excluded.version, parentEntityName = excluded.parentEntityName,
          rootEntityName = excluded.rootEntityName, isLatest = excluded.isLatest,
          supersededBy = excluded.supersededBy, contentHash = excluded.contentHash,
          agentMetadata = excluded.agentMetadata
      `;

  /**
   * Run the entity upsert row write (no cache side effects).
   */
  private runEntityUpsert(entity: Entity): void {
    const now = !entity.createdAt || !entity.lastModified ? new Date().toISOString() : '';
    this.prepareCached(this.db!, SQLiteStorage.UPSERT_ENTITY_SQL).run(
      entity.name,
      entity.id ?? null,
      entity.entityType,
      JSON.stringify(entity.observations),
      entity.tags ? JSON.stringify(entity.tags) : null,
      entity.importance ?? null,
      entity.parentId ?? null,
      entity.createdAt || now,
      entity.lastModified || now,
      entity.projectId ?? null,
      entity.version ?? 1,
      entity.parentEntityName ?? null,
      entity.rootEntityName ?? null,
      entity.isLatest === false ? 0 : 1,
      entity.supersededBy ?? null,
      entity.contentHash ?? null,
      this.serializeExtensionFields(entity),
    );
  }

  /**
   * Append a single entity to storage.
   *
   * THREAD-SAFE: Uses mutex to prevent concurrent write operations.
   * The cache keeps a copy of the entity, not the caller's object.
   *
   * @param entity - The entity to append
   * @returns Promise resolving when append is complete
   */
  async appendEntity(entity: Entity): Promise<void> {
    const owned = deepCopyPlain(entity);
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      this.appendOneLocked(owned, SQLiteStorage.ENTITY_APPEND);
    });
  }

  /**
   * Append multiple entities in a single transaction (S2 delta
   * persistence). One transaction, one cached prepared statement —
   * O(changed) instead of the previous manager-level DELETE-all +
   * reinsert-all `saveGraph`. Emits `entity:created` exactly once per
   * entity; no `graph:saved` (reserved for true full-graph writes).
   * The cache keeps copies of the entities, not the caller's objects.
   *
   * @param entities - Entities to append (no-op when empty)
   */
  async appendEntities(entities: Entity[]): Promise<void> {
    if (entities.length === 0) return;
    const owned = deepCopyPlain(entities);
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      this.appendManyLocked(owned, SQLiteStorage.ENTITY_APPEND);
    });
  }

  /**
   * Append a single relation to storage.
   *
   * THREAD-SAFE: Uses mutex to prevent concurrent write operations.
   * The cache keeps a copy of the relation, not the caller's object.
   *
   * @param relation - The relation to append
   * @returns Promise resolving when append is complete
   */
  async appendRelation(relation: Relation): Promise<void> {
    const owned = deepCopyPlain(relation);
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      this.appendOneLocked(owned, SQLiteStorage.RELATION_APPEND);
    });
  }

  /**
   * SQL for the relation upsert used by `appendRelation`/`appendRelations`.
   *
   * An existing key is updated in its row, as for `UPSERT_ENTITY_SQL`. Every
   * field takes the value of the new relation. The row keeps its rowid, so a
   * reload returns the relation at the position of its first write, as on
   * JSONL. `INSERT OR REPLACE` deleted the old row and added a new one at the
   * end.
   */
  private static readonly UPSERT_RELATION_SQL = `
        INSERT INTO relations (fromEntity, toEntity, relationType, createdAt, lastModified, weight, confidence, properties, metadata)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(fromEntity, toEntity, relationType) DO UPDATE SET
          createdAt = excluded.createdAt, lastModified = excluded.lastModified, weight = excluded.weight,
          confidence = excluded.confidence, properties = excluded.properties, metadata = excluded.metadata
      `;

  /**
   * Run the relation upsert row write (no cache side effects).
   */
  private runRelationUpsert(relation: Relation): void {
    const now = !relation.createdAt || !relation.lastModified ? new Date().toISOString() : '';
    this.prepareCached(this.db!, SQLiteStorage.UPSERT_RELATION_SQL).run(
      relation.from,
      relation.to,
      relation.relationType,
      relation.createdAt || now,
      relation.lastModified || now,
      relation.weight ?? null,
      relation.confidence ?? null,
      relation.properties ? JSON.stringify(relation.properties) : null,
      relation.metadata ? JSON.stringify(relation.metadata) : null,
    );
  }

  /**
   * Append multiple relations in a single transaction (S2 delta
   * persistence). Emits `relation:created` exactly once per relation; no
   * `graph:saved`. The cache keeps copies of the relations.
   *
   * @param relations - Relations to append (no-op when empty)
   */
  async appendRelations(relations: Relation[]): Promise<void> {
    if (relations.length === 0) return;
    const owned = deepCopyPlain(relations);
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      this.appendManyLocked(owned, SQLiteStorage.RELATION_APPEND);
    });
  }

  /** Entity steps for the append helpers. Each step receives the storage as its owner. */
  private static readonly ENTITY_APPEND: AppendDescriptor<Entity> = {
    writeAll: (owner, entities) => {
      for (const entity of entities) owner.runEntityUpsert(entity);
    },
    upsert: (owner, entity) => upsertEntityInCache(owner.cacheState, entity),
    bumpGeneration: owner => bumpEntityGeneration(owner),
    emit: (owner, entity) => owner.eventEmitter.emitEntityCreated(entity),
  };

  /** Relation steps for the append helpers. Each step receives the storage as its owner. */
  private static readonly RELATION_APPEND: AppendDescriptor<Relation> = {
    writeAll: (owner, relations) => {
      for (const relation of relations) owner.runRelationUpsert(relation);
    },
    upsert: (owner, relation) => upsertRelationInCache(owner.cacheState, relation),
    bumpGeneration: owner => bumpRelationGeneration(owner),
    emit: (owner, relation) => owner.eventEmitter.emitRelationCreated(relation),
  };

  /**
   * Write one item in a single statement, then update the cache, the
   * indexes and the events. Runs inside the mutex and takes no transaction.
   *
   * @param item - The entity or relation to append
   * @param d - The steps that differ between entities and relations
   */
  private appendOneLocked<T>(item: T, d: AppendDescriptor<T>): void {
    if (!this.db) throw new Error('Database not initialized');

    // The upsert statement handles an existing name (cached statement — S3)
    d.writeAll(this, [item]);

    // Update cache + indexes in O(1)
    d.upsert(this, item);
    d.bumpGeneration(this);

    this.pendingChanges++;

    d.emit(this, item);
  }

  /**
   * Write many items in one transaction, then update the cache, the indexes
   * and the events. Runs inside the mutex.
   *
   * @param items - The entities or relations to append. The list holds at least one item.
   * @param d - The steps that differ between entities and relations
   */
  private appendManyLocked<T>(items: readonly T[], d: AppendDescriptor<T>): void {
    if (!this.db) throw new Error('Database not initialized');

    const tx = this.db.transaction(() => {
      d.writeAll(this, items);
    });
    tx();

    for (const item of items) {
      d.upsert(this, item);
    }
    d.bumpGeneration(this);

    this.pendingChanges += items.length;

    for (const item of items) {
      d.emit(this, item);
    }
  }

  /**
   * Update an entity in storage.
   *
   * THREAD-SAFE: Uses mutex to prevent concurrent write operations.
   *
   * @param entityName - Name of the entity to update
   * @param updates - Partial entity updates to apply
   * @returns Promise resolving to true if found and updated
   */
  async updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean> {
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      // Find entity in cache using index (O(1))
      const entity = this.nameIndex.get(entityName);
      if (!entity) {
        return false;
      }

      // Track old type for index update
      const oldType = entity.entityType;

      // Capture previous values for the entity:updated event BEFORE the
      // in-place mutation (parity with GraphStorage.updateEntity).
      const previousValues: Partial<Entity> = {};
      for (const key of Object.keys(updates) as Array<keyof Entity>) {
        if (key in entity) {
          // TS can't prove the per-key value-type alignment when `key` is a
          // union — runtime correctness holds because `key` is narrowed to a
          // single Entity field per iteration.
          (previousValues as Record<string, unknown>)[key] = entity[key];
        }
      }

      // Apply updates to cached entity (sanitized to prevent prototype pollution)
      Object.assign(entity, sanitizeObject(updates as Record<string, unknown>));
      entity.lastModified = new Date().toISOString();

      // Update in database (cached statement — S3)
      this.runEntityUpdateRow(entity, entityName);

      // Update indexes
      this.nameIndex.add(entity); // Update reference
      if (updates.entityType && updates.entityType !== oldType) {
        this.typeIndex.updateType(entityName, oldType, updates.entityType);
      }
      this.updateLowercaseCache(entity);
      bumpEntityGeneration(this);

      this.pendingChanges++;

      // Emit entity:updated (parity with GraphStorage.updateEntity)
      this.eventEmitter.emitEntityUpdated(entityName, updates, previousValues);

      return true;
    });
  }

  /**
   * SQL for the entity UPDATE used by `updateEntity`/`updateEntities`.
   */
  private static readonly UPDATE_ENTITY_SQL = `
        UPDATE entities SET
          id = ?,
          entityType = ?,
          observations = ?,
          tags = ?,
          importance = ?,
          parentId = ?,
          lastModified = ?,
          projectId = ?,
          version = ?,
          parentEntityName = ?,
          rootEntityName = ?,
          isLatest = ?,
          supersededBy = ?,
          contentHash = ?,
          agentMetadata = ?
        WHERE name = ?
      `;

  /**
   * Run the entity UPDATE row write from the (already merged) entity
   * state (no cache side effects).
   */
  private runEntityUpdateRow(entity: Entity, entityName: string): void {
    this.prepareCached(this.db!, SQLiteStorage.UPDATE_ENTITY_SQL).run(
      entity.id ?? null,
      entity.entityType,
      JSON.stringify(entity.observations),
      entity.tags ? JSON.stringify(entity.tags) : null,
      entity.importance ?? null,
      entity.parentId ?? null,
      entity.lastModified,
      entity.projectId ?? null,
      entity.version ?? 1,
      entity.parentEntityName ?? null,
      entity.rootEntityName ?? null,
      entity.isLatest === false ? 0 : 1,
      entity.supersededBy ?? null,
      entity.contentHash ?? null,
      this.serializeExtensionFields(entity),
      entityName,
    );
  }

  /**
   * Update multiple entities in a single transaction (S2 delta
   * persistence).
   *
   * Validates that every named entity exists **before** applying anything
   * (all-or-nothing, matching the atomicity of the previous
   * full-graph-save path). Emits `entity:updated` exactly once per entity
   * (with `previousValues`); no `graph:saved`.
   *
   * Timestamp semantics: an explicit `updates.lastModified` wins;
   * otherwise `options.timestamp`; otherwise the current time.
   *
   * @param batch - Per-entity partial updates
   * @param options - Optional shared timestamp for the batch
   * @returns The live updated entity objects (same order as `batch`)
   * @throws EntityNotFoundError If any named entity does not exist
   *   (checked before any mutation)
   */
  async updateEntities(
    batch: Array<{ name: string; updates: Partial<Entity> }>,
    options?: { timestamp?: string },
  ): Promise<Entity[]> {
    if (batch.length === 0) return [];
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      for (const { name } of batch) {
        if (!this.nameIndex.has(name)) {
          throw new EntityNotFoundError(name);
        }
      }

      const defaultTimestamp = options?.timestamp ?? new Date().toISOString();

      const prepared: Array<{
        entity: Entity;
        sanitized: Record<string, unknown>;
        updates: Partial<Entity>;
        previousValues: Partial<Entity>;
        lastModified: string;
        oldType: string;
      }> = [];

      for (const { name, updates } of batch) {
        const entity = this.nameIndex.get(name)!;
        const sanitized = sanitizeObject(updates as Record<string, unknown>);
        const lastModified =
          typeof sanitized.lastModified === 'string'
            ? sanitized.lastModified
            : defaultTimestamp;

        const previousValues: Partial<Entity> = {};
        for (const key of Object.keys(updates)) {
          if (key in entity) {
            (previousValues as Record<string, unknown>)[key] =
              (entity as unknown as Record<string, unknown>)[key];
          }
        }

        prepared.push({ entity, sanitized, updates, previousValues, lastModified, oldType: entity.entityType });
      }

      // Apply to cache, then write all rows in one transaction. On
      // transaction failure SQLite rolls the rows back; the cache
      // is restored from previousValues via the merged state being
      // recomputed on next load — in practice the transaction only fails
      // on I/O errors, matching the pre-change saveGraph failure mode.
      const tx = this.db.transaction(() => {
        for (const p of prepared) {
          Object.assign(p.entity, p.sanitized);
          p.entity.lastModified = p.lastModified;
          this.runEntityUpdateRow(p.entity, p.entity.name);
        }
      });
      tx();

      for (const p of prepared) {
        this.nameIndex.add(p.entity);
        if (p.updates.entityType && p.updates.entityType !== p.oldType) {
          this.typeIndex.updateType(p.entity.name, p.oldType, p.updates.entityType);
        }
        this.updateLowercaseCache(p.entity);
      }
      bumpEntityGeneration(this);

      this.pendingChanges += prepared.length;

      for (const p of prepared) {
        this.eventEmitter.emitEntityUpdated(p.entity.name, p.updates, p.previousValues);
      }

      return prepared.map(p => p.entity);
    });
  }

  /**
   * Delete entities with targeted row operations (S2 delta persistence).
   *
   * Runs one transaction that deletes the named entity rows, every
   * relation touching them, and their embedding rows (when the embeddings
   * table exists). Foreign keys are toggled OFF around the transaction to
   * preserve the historical cascade semantics of the previous
   * `saveGraph`-based delete path: children of a deleted parent keep
   * their (dangling) `parentId`, exactly as the JSONL backend does —
   * with FK ON, SQLite's `ON DELETE SET NULL` would silently null them
   * out, a behavior change. Relations are therefore deleted explicitly
   * rather than via the FK cascade. The FTS5 `entities_ad` trigger still
   * fires per deleted row, keeping the full-text index clean.
   *
   * Emits `entity:deleted` once per deleted entity and `relation:deleted`
   * once per cascaded relation; no `graph:saved`. Unknown names are
   * silently ignored; a call that deletes nothing performs no writes and
   * emits nothing.
   *
   * @param names - Entity names to delete
   * @returns The deleted entities and cascaded relations
   */
  async deleteEntities(
    names: string[],
  ): Promise<{ deletedEntities: Entity[]; deletedRelations: Relation[] }> {
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      const nameSet = new Set(names);
      const deletedEntities = this.cache!.entities.filter(e => nameSet.has(e.name));
      const deletedRelations = this.cache!.relations.filter(
        r => nameSet.has(r.from) || nameSet.has(r.to),
      );

      if (deletedEntities.length === 0 && deletedRelations.length === 0) {
        return { deletedEntities, deletedRelations };
      }

      const hasEmbeddings = this.db
        .prepare(`SELECT 1 FROM sqlite_master WHERE type='table' AND name='embeddings'`)
        .get() !== undefined;

      // FK toggle must happen outside the transaction (PRAGMA is a no-op
      // inside one) — same pattern as saveGraph/renameEntity.
      this.db.pragma('foreign_keys = OFF');
      try {
        const deleteRelationsStmt = this.prepareCached(
          this.db,
          'DELETE FROM relations WHERE fromEntity = ? OR toEntity = ?',
        );
        const deleteEntityStmt = this.prepareCached(
          this.db,
          'DELETE FROM entities WHERE name = ?',
        );
        const deleteEmbeddingsStmt = hasEmbeddings
          ? this.prepareCached(this.db, 'DELETE FROM embeddings WHERE entityName = ?')
          : null;
        const tx = this.db.transaction(() => {
          for (const name of nameSet) {
            deleteRelationsStmt.run(name, name);
            deleteEntityStmt.run(name);
            if (deleteEmbeddingsStmt) {
              // FK cascade is disabled while foreign_keys = OFF, so clean
              // embeddings explicitly.
              deleteEmbeddingsStmt.run(name);
            }
          }
        });
        tx();
      } finally {
        this.db.pragma('foreign_keys = ON');
      }

      // Apply to cache + indexes incrementally (O(deleted))
      deleteNamesFromSnapshot(this.cache!, nameSet);
      removeEntitiesFromIndexes(this.cacheState, deletedEntities, deletedRelations);

      if (deletedEntities.length > 0) bumpEntityGeneration(this);
      if (deletedRelations.length > 0) bumpRelationGeneration(this);

      this.pendingChanges++;

      for (const e of deletedEntities) {
        this.eventEmitter.emitEntityDeleted(e.name, e);
      }
      for (const r of deletedRelations) {
        this.eventEmitter.emitRelationDeleted(r.from, r.to, r.relationType);
      }

      return { deletedEntities, deletedRelations };
    });
  }

  /**
   * Delete relations by composite key with targeted row operations (S2
   * delta persistence).
   *
   * `options.touchEntities` bumps `lastModified` on the named entities in
   * the same transaction (preserving `RelationManager`'s historical
   * "affected entities get a timestamp bump" semantics); unknown names
   * are ignored.
   *
   * Emits `relation:deleted` once per actually-deleted relation and
   * `entity:updated` (changes = `{ lastModified }`) once per touched
   * entity; no `graph:saved`. A call that deletes nothing and touches
   * nothing performs no writes and emits nothing.
   *
   * @param keys - Relation keys (`from`/`to`/`relationType`) to delete
   * @param options - Optional entity-timestamp bump + shared timestamp
   * @returns The actually-deleted relations
   */
  async deleteRelations(
    keys: Array<Pick<Relation, 'from' | 'to' | 'relationType'>>,
    options?: { touchEntities?: string[]; timestamp?: string },
  ): Promise<Relation[]> {
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      const keySet = new Set(keys.map(relationKeyOf));
      const deletedRelations = this.cache!.relations.filter(r =>
        keySet.has(relationKeyOf(r)),
      );

      const timestamp = options?.timestamp ?? new Date().toISOString();
      const touchedEntities: Entity[] = [];
      const seenTouched = new Set<string>();
      for (const name of options?.touchEntities ?? []) {
        if (seenTouched.has(name)) continue;
        seenTouched.add(name);
        const entity = this.nameIndex.get(name);
        if (entity) touchedEntities.push(entity);
      }

      if (deletedRelations.length === 0 && touchedEntities.length === 0) {
        return deletedRelations;
      }

      const deleteStmt = this.prepareCached(
        this.db,
        'DELETE FROM relations WHERE fromEntity = ? AND toEntity = ? AND relationType = ?',
      );
      const touchStmt = this.prepareCached(
        this.db,
        'UPDATE entities SET lastModified = ? WHERE name = ?',
      );
      const tx = this.db.transaction(() => {
        for (const r of deletedRelations) {
          deleteStmt.run(r.from, r.to, r.relationType);
        }
        for (const entity of touchedEntities) {
          touchStmt.run(timestamp, entity.name);
        }
      });
      tx();

      const previousTimestamps = touchedEntities.map(e => e.lastModified);

      // Apply to cache + indexes incrementally
      deleteRelationsFromSnapshot(
        this.cache!,
        this.cacheState,
        keySet,
        deletedRelations,
        touchedEntities,
        timestamp,
      );

      if (deletedRelations.length > 0) bumpRelationGeneration(this);
      if (touchedEntities.length > 0) bumpEntityGeneration(this);

      this.pendingChanges++;

      for (const r of deletedRelations) {
        this.eventEmitter.emitRelationDeleted(r.from, r.to, r.relationType);
      }
      touchedEntities.forEach((entity, i) => {
        this.eventEmitter.emitEntityUpdated(
          entity.name,
          { lastModified: timestamp },
          { lastModified: previousTimestamps[i] },
        );
      });

      return deletedRelations;
    });
  }

  /**
   * Atomically rename an entity, rewriting every stored reference to the
   * old name inside a single SQLite transaction:
   * - `entities.name` (+ `lastModified` bump on the renamed row)
   * - `relations.fromEntity` / `relations.toEntity`
   * - other entities' `parentId`
   * - version-chain columns (`parentEntityName`, `rootEntityName`,
   *   `supersededBy` — all native columns, not JSON fields)
   * - `embeddings.entityName` (when the embeddings table exists)
   *
   * FTS5 stays in sync automatically: the `entities_au` AFTER UPDATE
   * trigger re-indexes each touched row (delete old values / insert new).
   *
   * Foreign keys are toggled OFF around the transaction (same pattern as
   * `saveGraph`): `relations.fromEntity/toEntity` and `entities.parentId`
   * reference `entities(name)` with no ON UPDATE action, so renaming the
   * parent key first would otherwise fail the FK check mid-flight.
   *
   * Referencing rows keep their own timestamps (a rename is a pure
   * reference rewrite; their content did not change).
   *
   * Does NOT emit entity events itself — `EntityManager.renameEntity`
   * emits `entity:renamed` + `entity:deleted` + `entity:created` after
   * the storage write succeeds (same division of responsibility as the
   * JSONL path). Emitting here as well would double-fire those events.
   * Unlike `GraphStorage.renameEntity` (which routes through
   * `saveGraphInternal` and therefore also emits `graph:saved` as an
   * implementation artifact of the full-file rewrite), this targeted SQL
   * transaction emits no `graph:saved` — no full-graph write happens.
   *
   * @param oldName - Current entity name (must exist)
   * @param newName - New entity name (must not exist)
   * @returns The renamed entity
   * @throws EntityNotFoundError If `oldName` does not exist
   * @throws DuplicateEntityError If `newName` already exists
   */
  async renameEntity(oldName: string, newName: string): Promise<Entity> {
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) throw new Error('Database not initialized');

      const entity = this.nameIndex.get(oldName);
      if (!entity) {
        throw new EntityNotFoundError(oldName);
      }
      if (this.nameIndex.has(newName)) {
        throw new DuplicateEntityError(newName);
      }

      const timestamp = new Date().toISOString();

      const hasEmbeddings = this.db
        .prepare(`SELECT 1 FROM sqlite_master WHERE type='table' AND name='embeddings'`)
        .get() !== undefined;

      // FK toggle must happen outside the transaction (PRAGMA foreign_keys
      // is a no-op inside one).
      this.db.pragma('foreign_keys = OFF');
      try {
        const db = this.db;
        const tx = db.transaction(() => {
          this.prepareCached(db, 'UPDATE entities SET name = ?, lastModified = ? WHERE name = ?')
            .run(newName, timestamp, oldName);
          this.prepareCached(db, 'UPDATE relations SET fromEntity = ? WHERE fromEntity = ?')
            .run(newName, oldName);
          this.prepareCached(db, 'UPDATE relations SET toEntity = ? WHERE toEntity = ?')
            .run(newName, oldName);
          this.prepareCached(db, 'UPDATE entities SET parentId = ? WHERE parentId = ?')
            .run(newName, oldName);
          this.prepareCached(db, 'UPDATE entities SET parentEntityName = ? WHERE parentEntityName = ?')
            .run(newName, oldName);
          this.prepareCached(db, 'UPDATE entities SET rootEntityName = ? WHERE rootEntityName = ?')
            .run(newName, oldName);
          this.prepareCached(db, 'UPDATE entities SET supersededBy = ? WHERE supersededBy = ?')
            .run(newName, oldName);
          if (hasEmbeddings) {
            this.prepareCached(db, 'UPDATE embeddings SET entityName = ? WHERE entityName = ?')
              .run(newName, oldName);
          }
        });
        tx();
      } finally {
        this.db.pragma('foreign_keys = ON');
      }

      // Update the in-memory cache to mirror the committed transaction.
      entity.name = newName;
      entity.lastModified = timestamp;
      for (const e of this.cache!.entities) {
        if (e.parentId === oldName) e.parentId = newName;
        if (e.parentEntityName === oldName) e.parentEntityName = newName;
        if (e.rootEntityName === oldName) e.rootEntityName = newName;
        if (e.supersededBy === oldName) e.supersededBy = newName;
      }
      for (const r of this.cache!.relations) {
        if (r.from === oldName) r.from = newName;
        if (r.to === oldName) r.to = newName;
      }

      // Rebuild name/type indexes (key changed) and refresh caches.
      this.nameIndex.build(this.cache!.entities);
      this.typeIndex.build(this.cache!.entities);
      this.rebuildRelationIndexes(this.cache!.relations);
      this.lowercaseCache.delete(oldName);
      this.updateLowercaseCache(entity);
      clearAllSearchCaches();
      bumpEntityGeneration(this);
      bumpRelationGeneration(this);

      this.pendingChanges++;

      return entity;
    });
  }

  /**
   * Compact the storage (runs VACUUM to reclaim space).
   *
   * THREAD-SAFE: Uses mutex to prevent concurrent operations.
   *
   * @returns Promise resolving when compaction is complete
   */
  async compact(): Promise<void> {
    await this.ensureLoaded();

    return this.mutex.runExclusive(async () => {
      if (!this.db) return;

      // Run SQLite VACUUM to reclaim space and defragment
      this.db.exec('VACUUM');

      // Rebuild FTS index for optimal search performance
      this.db.exec(`INSERT INTO entities_fts(entities_fts) VALUES('rebuild')`);

      this.staleFtsPostingLogged = false;
      this.pendingChanges = 0;
    });
  }

  /**
   * Clear any in-memory cache.
   */
  clearCache(): void {
    this.cache = null;
    this.nameIndex.clear();
    this.typeIndex.clear();
    this.lowercaseCache.clear();
    this.relationIndex.clear();
    this.relationKeyMap.clear();
    this.initialized = false;
    // Close the read pool first so its connections can't outlive the
    // writer connection (reproducible test re-init was leaking handles).
    this.closeReadPool();
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }

  // ==================== Index Operations ====================

  /**
   * Get an entity by name in O(1) time.
   *
   * OPTIMIZED: Uses NameIndex for constant-time lookup.
   *
   * @param name - Entity name to look up
   * @returns Entity if found, undefined otherwise
   */
  getEntityByName(name: string): Entity | undefined {
    this.openForSyncRead();
    return this.nameIndex.get(name);
  }

  /**
   * Check if an entity exists by name in O(1) time.
   *
   * @param name - Entity name to check
   * @returns True if entity exists
   */
  hasEntity(name: string): boolean {
    this.openForSyncRead();
    return this.nameIndex.has(name);
  }

  /**
   * Get all entities of a given type in O(1) time.
   *
   * OPTIMIZED: Uses TypeIndex for constant-time lookup of entity names,
   * then uses NameIndex for O(1) entity retrieval.
   *
   * @param entityType - Entity type to filter by (case-insensitive)
   * @returns Array of entities with the given type
   */
  getEntitiesByType(entityType: string): Entity[] {
    this.openForSyncRead();
    return entitiesByTypeFromIndexes(this.typeIndex, this.nameIndex, entityType);
  }

  /**
   * Get all unique entity types in the graph.
   *
   * @returns Array of unique entity types (lowercase)
   */
  getEntityTypes(): string[] {
    this.openForSyncRead();
    return this.typeIndex.getTypes();
  }

  /**
   * Get pre-computed lowercase data for an entity.
   *
   * @param entityName - Entity name to get lowercase data for
   * @returns LowercaseData if entity exists, undefined otherwise
   */
  getLowercased(entityName: string): LowercaseData | undefined {
    this.openForSyncRead();
    return this.lowercaseCache.get(entityName);
  }

  /**
   * Use the native contentHash index for exact MemoryEngine dedup.
   */
  getEntitiesByContentHash(contentHash: string): Entity[] {
    this.openForSyncRead();
    if (!this.db) return [];
    const reader = this.pickReadConnection();
    const rows = this.prepareCached(
      reader,
      'SELECT * FROM entities WHERE contentHash = ?',
    ).all(contentHash) as EntityRow[];
    return rows.map(row => this.rowToEntity(row));
  }

  /**
   * Query only the rows belonging to one agent-memory session. The
   * expression matches idx_entities_session_created_at.
   */
  getSessionEntities(
    sessionId: string,
    options: {
      limit?: number;
      role?: 'user' | 'assistant' | 'system';
      order?: 'asc' | 'desc';
    } = {},
  ): Entity[] {
    this.openForSyncRead();
    if (!this.db) return [];
    if (options.limit === 0) return [];

    const clauses = [`
      CASE
        WHEN json_valid(agentMetadata)
        THEN json_extract(agentMetadata, '$.sessionId')
      END = ?
    `];
    const params: Array<string | number> = [sessionId];
    if (options.role) {
      clauses.push(`
        CASE
          WHEN json_valid(observations)
          THEN json_extract(observations, '$[0]')
        END LIKE ?
      `);
      params.push(`[role=${options.role}] %`);
    }

    const order = options.order === 'desc' ? 'DESC' : 'ASC';
    let sql = `
      SELECT * FROM entities
      WHERE ${clauses.join(' AND ')}
      ORDER BY createdAt ${order}, rowid ${order}
    `;
    if (
      options.limit !== undefined
      && Number.isSafeInteger(options.limit)
      && options.limit > 0
    ) {
      sql += ' LIMIT ?';
      params.push(options.limit);
    }

    const reader = this.pickReadConnection();
    const rows = this.prepareCached(reader, sql).all(...params) as EntityRow[];
    return rows.map(row => this.rowToEntity(row));
  }

  /**
   * Count session turns without materializing or sorting them.
   */
  countSessionEntities(sessionId: string): number {
    this.openForSyncRead();
    if (!this.db) return 0;
    const reader = this.pickReadConnection();
    const row = this.prepareCached(reader, `
      SELECT COUNT(*) AS count
      FROM entities
      WHERE CASE
        WHEN json_valid(agentMetadata)
        THEN json_extract(agentMetadata, '$.sessionId')
      END = ?
    `).get(sessionId) as { count: number };
    return row.count;
  }

  // ==================== FTS5 Full-Text Search ====================

  /**
   * Perform full-text search using FTS5.
   *
   * @param query - Search query (supports FTS5 query syntax)
   * @param options.limit - Maximum number of rows to return (default 100)
   * @param options.rank - Set `false` to fetch matching names only.
   *   The query skips BM25 scoring and sorting.
   *   Every `score` value is 0.
   *   The rows are in storage order.
   *   The query returns the entities that exist now, so it skips a stale index posting.
   *   The set equals the ranked set if `limit` is at least the number of matches.
   *   If `limit` is lower, the query does not keep the best rows.
   *   Default is `true`.
   * @returns Array of matching entity names with relevance scores
   */
  fullTextSearch(
    query: string,
    options: { limit?: number; rank?: boolean } = {},
  ): Array<{ name: string; score: number }> {
    this.openForSyncRead();
    if (!this.db) return [];

    try {
      // Sanitize FTS5 special characters to prevent query injection and resource exhaustion
      const sanitized = query
        .replace(/["{}()^~:]/g, ' ')  // Remove FTS5 operators and column filter syntax
        .replace(/\bNEAR\b/gi, '')     // Remove NEAR operator
        .replace(/\bAND\b/gi, '')      // Remove AND operator
        .replace(/\bOR\b/gi, '')       // Remove OR operator
        .replace(/\bNOT\b/gi, '')      // Remove NOT operator
        .replace(/\*/g, '')            // Remove wildcard prefix operator
        .replace(/\s+/g, ' ')         // Collapse whitespace
        .trim();

      if (!sanitized) return [];
      // FTS5's whitespace default is AND, while MemoryJS lexical search
      // historically returns documents matching any query term. An explicit
      // OR preserves that candidate-retrieval behavior.
      const ftsQuery = sanitized
        .split(' ')
        .filter(Boolean)
        .map(term => `"${term.replace(/"/g, '""')}"`)
        .join(' OR ');
      if (!ftsQuery) return [];
      const requestedLimit = options.limit ?? 100;
      const limit = Number.isSafeInteger(requestedLimit) && requestedLimit > 0
        ? requestedLimit
        : 100;

      // Use FTS5 MATCH for full-text search with BM25 ranking. Reads check
      // out a pooled connection so they can run concurrently with writes
      // at the SQLite level (WAL mode).
      const reader = this.pickReadConnection();
      // Scoring and sorting the whole match set dominates the cost when most of
      // the corpus matches. A caller that only needs the set can skip both.
      // The unranked query takes each name from the entities table. A posting of
      // a replaced row has no entities row, so the join skips it. Reading the
      // name through the full-text table instead throws SQLITE_CORRUPT_VTAB.
      const ranked = options.rank !== false;
      const stmt = this.prepareCached(reader, !ranked
        ? `
        SELECT e.name AS name, 0 AS score
        FROM entities_fts f
        JOIN entities e ON e.rowid = f.rowid
        WHERE entities_fts MATCH ?
        LIMIT ?
      `
        : `
        SELECT name, bm25(entities_fts, 10, 5, 3, 1) as score
        FROM entities_fts
        WHERE entities_fts MATCH ?
        ORDER BY score
        LIMIT ?
      `);

      try {
        return stmt.all(ftsQuery, limit) as Array<{ name: string; score: number }>;
      } catch (error) {
        // The unranked query reads names from the entities table, so only the ranked one can meet a stale posting.
        if (!ranked || !isStaleFtsPostingError(error)) throw error;
        if (!this.staleFtsPostingLogged) {
          this.staleFtsPostingLogged = true;
          logger.warn(
            '[SQLiteStorage] The full-text index holds a posting of a row that no longer exists. ' +
              'Search results stay correct, but each ranked search that reaches the posting runs twice. ' +
              'Call compact() to rebuild the index.',
          );
        }
        // Same ranking, with the name taken from the entities table. The join skips the stale posting.
        const safe = this.prepareCached(reader, `
        SELECT e.name AS name, bm25(entities_fts, 10, 5, 3, 1) AS score
        FROM entities_fts
        JOIN entities e ON e.rowid = entities_fts.rowid
        WHERE entities_fts MATCH ?
        ORDER BY score
        LIMIT ?
      `);
        return safe.all(ftsQuery, limit) as Array<{ name: string; score: number }>;
      }
    } catch (error) {
      // The query text is sanitized above, so a failure here is not a syntax error. Return no results, but say why.
      logger.warn(
        `[SQLiteStorage] fullTextSearch failed and returned no results: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      return [];
    }
  }

  /**
   * Perform a simple text search (LIKE-based, case-insensitive).
   *
   * @param searchTerm - Term to search for
   * @returns Array of matching entity names
   */
  simpleSearch(searchTerm: string): string[] {
    this.openForSyncRead();
    if (!this.db) return [];

    // Escape LIKE wildcards to prevent matching manipulation
    const escaped = searchTerm.replace(/\\/g, '\\\\').replace(/%/g, '\\%').replace(/_/g, '\\_');
    const pattern = `%${escaped}%`;
    const reader = this.pickReadConnection();
    const stmt = this.prepareCached(reader, `
      SELECT name FROM entities
      WHERE name LIKE ? ESCAPE '\\' COLLATE NOCASE
         OR entityType LIKE ? ESCAPE '\\' COLLATE NOCASE
         OR observations LIKE ? ESCAPE '\\' COLLATE NOCASE
         OR tags LIKE ? ESCAPE '\\' COLLATE NOCASE
    `);

    const results = stmt.all(pattern, pattern, pattern, pattern) as Array<{ name: string }>;
    return results.map(r => r.name);
  }

  // ==================== Utility Operations ====================

  /**
   * Get the storage path/location.
   *
   * @returns The storage path
   */
  getFilePath(): string {
    return this.validatedDbFilePath;
  }

  /**
   * Get the current pending changes count.
   *
   * @returns Number of pending changes since last reset
   */
  getPendingAppends(): number {
    return this.pendingChanges;
  }

  /**
   * Force persistence to disk (SQLite writes immediately; this checkpoints WAL).
   *
   * @returns Promise resolving when persistence is complete
   */
  async flush(): Promise<void> {
    // SQLite writes to disk immediately, but we run a checkpoint for WAL mode
    if (this.db) {
      this.db.pragma('wal_checkpoint(TRUNCATE)');
    }
    this.pendingChanges = 0;
  }

  /**
   * Close the database connection (and any pooled read connections).
   */
  close(): void {
    // Drop legacy advisor-managed indexes (created by older versions when
    // MEMORY_SQLITE_AUTO_INDEX was set) so existing databases stay clean.
    // Runs regardless of the env flag: the advisor no longer creates them.
    if (this.db) {
      this.dropLegacyAdvisorIndexes(this.db);
    }
    this.releaseHandles();
    this.closed = true;
  }

  /** Close the read pool and the writer, and mark the storage as not open. */
  private releaseHandles(): void {
    this.closeReadPool();
    if (this.db) {
      this.db.close();
      this.db = null;
    }
    this.initialized = false;
  }

  /**
   * Drop every `idx_advisor_*` index present in the database. Best-effort:
   * a failure here must never block close.
   */
  private dropLegacyAdvisorIndexes(db: DatabaseType): void {
    try {
      const rows = db
        .prepare("SELECT name FROM sqlite_master WHERE type = 'index' AND name LIKE 'idx_advisor\\_%' ESCAPE '\\'")
        .all() as Array<{ name: string }>;
      for (const { name } of rows) {
        db.exec(`DROP INDEX IF EXISTS "${name.replace(/"/g, '""')}"`);
      }
    } catch {
      // Best-effort — never block close on advisor cleanup.
    }
  }

  /**
   * Initialise the read connection pool. Size comes from
   * `MEMORY_SQLITE_READ_POOL_SIZE` (default 4). A size of 0 or 1 means
   * "route reads through the writer connection" — the pool stays empty
   * and `pickReadConnection()` returns `this.db`.
   */
  private initReadPool(): void {
    const size = readEnvPositiveIntOrDefault('MEMORY_SQLITE_READ_POOL_SIZE', 4);
    if (size <= 1) return; // Single-writer fallback; reads go through this.db.

    const Database = loadDatabaseCtor();
    for (let i = 0; i < size; i++) {
      const conn = new Database(this.validatedDbFilePath, { readonly: true });
      // Foreign keys are still meaningful on a read-only handle (for
      // referential integrity in compound queries). The journal_mode
      // pragma is intentionally NOT set here — it's a write-time setting
      // that the writer connection already established for the file.
      conn.pragma('foreign_keys = ON');
      this.readPool.push(conn);
    }
  }

  /**
   * Close every pooled read connection.
   */
  private closeReadPool(): void {
    for (const conn of this.readPool) {
      try {
        conn.close();
      } catch {
        // Best-effort close; ignore.
      }
    }
    this.readPool.length = 0;
    this.readPoolCursor = 0;
  }

  /**
   * Record a search-filter observation for the partial-index advisor.
   * Deprecated (DES-9): counts only, when `MEMORY_SQLITE_AUTO_INDEX` is
   * set. No DDL is issued; no index is created.
   *
   * @internal
   * @deprecated No in-tree caller; has no effect on query plans.
   */
  recordFilter(observation: FilterObservation): void {
    if (!this.partialIndexAdvisor.enabled) return;
    this.partialIndexAdvisor.record(observation);
  }

  /**
   * Read-only snapshot of the advisor's current state.
   *
   * @internal
   * @deprecated Retained for compatibility; see `recordFilter`.
   */
  partialIndexAdvisorSnapshot(): ReturnType<PartialIndexAdvisor['snapshot']> {
    return this.partialIndexAdvisor.snapshot();
  }

  /**
   * Pick a read connection. Round-robin across the pool; falls back to the
   * writer when the pool is empty (size 0 or 1, or pool not yet
   * initialised). Throws when the storage has not been initialised at all
   * — callers no longer need to pre-check `this.db` themselves.
   */
  private pickReadConnection(): DatabaseType {
    if (!this.initialized || !this.db) {
      throw new Error('SQLiteStorage not initialized — call ensureLoaded() first');
    }
    if (this.readPool.length === 0) {
      return this.db;
    }
    const conn = this.readPool[this.readPoolCursor]!;
    this.readPoolCursor = (this.readPoolCursor + 1) % this.readPool.length;
    return conn;
  }

  // ==================== Relation Index Operations ====================

  /** Exact membership against the loaded relation index. */
  hasCachedRelation(relation: Relation): boolean {
    this.openForSyncRead();
    return this.relationKeyMap.has(relationKeyOf(relation));
  }

  /**
   * Get all relations where the entity is the source (outgoing relations).
   *
   * OPTIMIZED: Uses SQLite index on fromEntity for O(log n) lookup.
   *
   * @param entityName - Entity name to look up outgoing relations for
   * @returns Array of relations where entity is the source
   */
  getRelationsFrom(entityName: string): Relation[] {
    this.openForSyncRead();
    return this.relationsFor(entityName, 'from');
  }

  /**
   * Get all relations where the entity is the target (incoming relations).
   *
   * OPTIMIZED: Uses SQLite index on toEntity for O(log n) lookup.
   *
   * @param entityName - Entity name to look up incoming relations for
   * @returns Array of relations where entity is the target
   */
  getRelationsTo(entityName: string): Relation[] {
    this.openForSyncRead();
    return this.relationsFor(entityName, 'to');
  }

  /**
   * Get all relations involving the entity (both incoming and outgoing).
   *
   * OPTIMIZED: Phase 4 Sprint 1 - Uses bidirectional cache for O(1) repeated lookups.
   *
   * @param entityName - Entity name to look up all relations for
   * @returns Array of all relations involving the entity
   */
  getRelationsFor(entityName: string): Relation[] {
    this.openForSyncRead();
    return this.relationsFor(entityName, 'either');
  }

  getRelationsInGraphOrder(entityName: string): Relation[] {
    this.openForSyncRead();
    return this.relationsFor(entityName, 'either', true);
  }

  /** Select statements for relation lookups by direction, one constant per direction. */
  private static readonly RELATION_SELECT_SQL = {
    from: 'SELECT * FROM relations WHERE fromEntity = ?',
    to: 'SELECT * FROM relations WHERE toEntity = ?',
    either: 'SELECT * FROM relations WHERE fromEntity = ? OR toEntity = ?',
  } as const;

  /**
   * Relations that touch `entityName` in one direction. Reads the relation
   * index when the cache is loaded, otherwise runs one indexed query.
   */
  private relationsFor(entityName: string, which: 'from' | 'to' | 'either', graphOrder = false): Relation[] {
    if (this.cache) {
      if (which === 'from') return this.relationIndex.getRelationsFrom(entityName);
      if (which === 'to') return this.relationIndex.getRelationsTo(entityName);
      return this.relationIndex.getRelationsFor(entityName, graphOrder);
    }

    // Fall back to database query (Phase 1 Sprint 5: SELECT * for metadata)
    this.openForSyncRead();
    if (!this.db) return [];
    const stmt = this.prepareCached(this.db, SQLiteStorage.RELATION_SELECT_SQL[which]);
    const binds = which === 'either' ? [entityName, entityName] : [entityName];
    const rows = stmt.all(...binds) as RelationRow[];
    return rows.map(row => this.rowToRelation(row));
  }

  /**
   * Check if an entity has any relations.
   *
   * @param entityName - Entity name to check
   * @returns True if entity has any relations
   */
  hasRelations(entityName: string): boolean {
    this.openForSyncRead();
    if (this.cache) {
      return this.relationIndex.hasRelations(entityName);
    }

    // Fall back to database query
    if (!this.db) return false;
    const stmt = this.prepareCached(
      this.db,
      'SELECT 1 FROM relations WHERE fromEntity = ? OR toEntity = ? LIMIT 1'
    );
    const row = stmt.get(entityName, entityName);
    return row !== undefined;
  }

  // ==================== Embedding Storage (Phase 4 Sprint 11) ====================

  /**
   * Phase 4 Sprint 11: Ensure embeddings table exists.
   *
   * Creates the embeddings table if it doesn't exist.
   * Separate table from entities to avoid schema migration complexity.
   */
  private ensureEmbeddingsTable(): void {
    if (!this.db) throw new Error('Database not initialized');
    // OPT-1: DDL is idempotent; run it once per connection, not per embedding op.
    // Keyed by connection so a reopened db handle is re-checked automatically.
    if (this.embeddingsTableReadyFor === this.db) return;

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS embeddings (
        entityName TEXT PRIMARY KEY REFERENCES entities(name) ON DELETE CASCADE,
        embedding BLOB NOT NULL,
        embeddingModel TEXT NOT NULL,
        embeddingUpdatedAt TEXT NOT NULL,
        dimensions INTEGER NOT NULL,
        contentHash TEXT
      )
    `);

    // Index for quick lookup by model
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_embedding_model ON embeddings(embeddingModel)`);
    this.embeddingsTableReadyFor = this.db;
  }

  /**
   * Phase 4 Sprint 11: Store an embedding for an entity.
   *
   * @param entityName - Name of the entity
   * @param vector - Embedding vector
   * @param model - Model name used for the embedding
   * @param contentHash - Optional hash of the content the vector was made from; stored as NULL when absent
   */
  storeEmbedding(entityName: string, vector: number[], model: string, contentHash?: string): void {
    if (!this.db || !this.initialized) {
      throw new Error('Database not initialized');
    }

    this.ensureEmbeddingsTable();

    // Convert to Float32Array for efficient storage
    const buffer = Buffer.from(new Float32Array(vector).buffer);

    const stmt = this.prepareCached(this.db, `
      INSERT OR REPLACE INTO embeddings (entityName, embedding, embeddingModel, embeddingUpdatedAt, dimensions, contentHash)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run(entityName, buffer, model, new Date().toISOString(), vector.length, contentHash ?? null);
  }

  /**
   * Phase 4 Sprint 11: Get an embedding for an entity.
   *
   * @param entityName - Name of the entity
   * @returns Embedding vector if found, null otherwise
   */
  getEmbedding(entityName: string): number[] | null {
    this.openForSyncRead();
    if (!this.db) return null;

    try {
      this.ensureEmbeddingsTable();

      const stmt = this.prepareCached(this.db, `SELECT embedding FROM embeddings WHERE entityName = ?`);
      const row = stmt.get(entityName) as { embedding: Buffer } | undefined;

      if (!row) return null;

      // Convert from Buffer to number array
      const float32Array = new Float32Array(row.embedding.buffer, row.embedding.byteOffset, row.embedding.length / 4);
      return Array.from(float32Array);
    } catch {
      return null;
    }
  }

  /**
   * Phase 4 Sprint 11: Load all embeddings from storage.
   *
   * @returns Array of [entityName, vector] pairs
   */
  async loadAllEmbeddings(): Promise<[string, number[]][]> {
    this.openForSyncRead();
    if (!this.db) return [];

    try {
      this.ensureEmbeddingsTable();

      const stmt = this.db.prepare(`SELECT entityName, embedding FROM embeddings`);
      const rows = stmt.all() as Array<{ entityName: string; embedding: Buffer }>;

      return rows.map(row => {
        const float32Array = new Float32Array(row.embedding.buffer, row.embedding.byteOffset, row.embedding.length / 4);
        return [row.entityName, Array.from(float32Array)] as [string, number[]];
      });
    } catch {
      return [];
    }
  }

  /**
   * Load the metadata of every stored embedding, without the vectors.
   *
   * @returns One entry per embedding with its entity name, model and content hash (null when none was stored)
   */
  async loadEmbeddingMetadata(): Promise<Array<{ entityName: string; embeddingModel: string; contentHash: string | null }>> {
    this.openForSyncRead();
    if (!this.db) return [];

    try {
      this.ensureEmbeddingsTable();

      const stmt = this.db.prepare(`SELECT entityName, embeddingModel, contentHash FROM embeddings`);
      return stmt.all() as Array<{ entityName: string; embeddingModel: string; contentHash: string | null }>;
    } catch {
      return [];
    }
  }

  /**
   * Phase 4 Sprint 11: Remove an embedding for an entity.
   *
   * @param entityName - Name of the entity
   */
  removeEmbedding(entityName: string): void {
    this.openForSyncRead();
    if (!this.db) return;

    try {
      this.ensureEmbeddingsTable();
      const stmt = this.prepareCached(this.db, `DELETE FROM embeddings WHERE entityName = ?`);
      stmt.run(entityName);
    } catch {
      // Ignore errors if table doesn't exist
    }
  }

  /**
   * Phase 4 Sprint 11: Clear all embeddings from storage.
   */
  clearAllEmbeddings(): void {
    this.openForSyncRead();
    if (!this.db) return;

    try {
      this.ensureEmbeddingsTable();
      this.db.exec(`DELETE FROM embeddings`);
    } catch {
      // Ignore errors if table doesn't exist
    }
  }

  /**
   * Phase 4 Sprint 11: Check if an entity has an embedding.
   *
   * @param entityName - Name of the entity
   * @returns True if embedding exists
   */
  hasEmbedding(entityName: string): boolean {
    this.openForSyncRead();
    if (!this.db) return false;

    try {
      this.ensureEmbeddingsTable();
      const stmt = this.prepareCached(this.db, `SELECT 1 FROM embeddings WHERE entityName = ? LIMIT 1`);
      const row = stmt.get(entityName);
      return row !== undefined;
    } catch {
      return false;
    }
  }

  /**
   * Phase 4 Sprint 11: Get embedding statistics.
   *
   * @returns Stats about stored embeddings
   */
  getEmbeddingStats(): { count: number; models: string[] } {
    this.openForSyncRead();
    if (!this.db) {
      return { count: 0, models: [] };
    }

    try {
      this.ensureEmbeddingsTable();

      const countRow = this.db.prepare(`SELECT COUNT(*) as count FROM embeddings`).get() as { count: number };
      const modelRows = this.db.prepare(`SELECT DISTINCT embeddingModel FROM embeddings`).all() as Array<{ embeddingModel: string }>;

      return {
        count: countRow.count,
        models: modelRows.map(r => r.embeddingModel),
      };
    } catch {
      return { count: 0, models: [] };
    }
  }
}

// ==================== Type Definitions for Database Rows ====================

interface EntityRow {
  name: string;
  /** Stable opaque entity identifier (survives renames). */
  id: string | null;
  entityType: string;
  observations: string;
  tags: string | null;
  importance: number | null;
  parentId: string | null;
  createdAt: string;
  lastModified: string;
  // v1.8.0: version chain and projectId fields
  projectId: string | null;
  version: number | null;
  parentEntityName: string | null;
  rootEntityName: string | null;
  isLatest: number | null;
  supersededBy: string | null;
  // v1.11.0: contentHash + AgentEntity-extension JSON blob
  contentHash: string | null;
  agentMetadata: string | null;
}

interface RelationRow {
  fromEntity: string;
  toEntity: string;
  relationType: string;
  createdAt: string;
  lastModified: string;
  // Phase 1 Sprint 5: Metadata columns
  weight: number | null;
  confidence: number | null;
  properties: string | null;
  metadata: string | null;
}
