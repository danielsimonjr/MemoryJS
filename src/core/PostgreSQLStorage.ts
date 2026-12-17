/**
 * PostgreSQL-backed graph storage.
 *
 * Implements `IGraphStorage` against a PostgreSQL database. The schema mirrors
 * the JSONL on-disk shape: `entities` and `relations` tables with first-class
 * columns for the well-known `Entity` fields and a JSONB `extra` column for
 * v2.1.0 subclass-manager records (`heuristicRecord`, `decisionRecord`,
 * `projectContextRecord`, `toolAffordanceRecord`, `exclusionRule`,
 * `prospectiveRecord`, `failureRecord`, `planRecord`, `reflectionRecord`).
 *
 * Connection model: the constructor takes a connection-string `path` (a
 * full Postgres URL like `postgres://user:pass@host:5432/db`). The first
 * read or write call lazily creates a `pg.Pool` and runs `init()` to ensure
 * the schema exists. `pg` is an **optional peer dependency** — users only
 * install it if they want the PostgreSQL backend. A clear error message is
 * surfaced if `MEMORY_STORAGE_TYPE=postgres` is requested without the
 * package installed.
 *
 * Cache strategy: same as SQLiteStorage — the in-memory `KnowledgeGraph`
 * cache is hydrated by `loadGraph()` and the synchronous `IGraphStorage`
 * methods (`getEntityByName`, `getRelationsFor`, etc.) read from it.
 * Mutations flow through `appendEntity` / `updateEntity` and refresh the
 * cache write-through. Out-of-process writers are NOT supported in v1 —
 * `clearCache()` plus a fresh `loadGraph()` is the manual recovery path.
 *
 * Search uses PostgreSQL tsvector indexes and ts_rank scoring.
 *
 * Null and extension fields: an optional column that holds NULL loads as an absent key. A relation
 * that is saved with `metadata: null` loads without a `metadata` key, as on JSONL; SQLite returns
 * the null. A key that no column holds goes to the JSONB `extra` column and loads as an own data
 * property, also a key named `constructor`, `prototype` or `__proto__`. No key changes a prototype.
 *
 * @module core/PostgreSQLStorage
 */

import { InFlightWrites, trackWriteMethods } from '../utils/inFlightWrites.js';
import { relationKeyOf } from './storageCache.js';
import { borrowGraphView, deepCopyPlain } from '../utils/graphCopy.js';
import { computeLowercase } from '../utils/indexes.js';
import { logger } from '../utils/logger.js';
import { connectionStringSecrets, redactSecrets } from '../utils/entityUtils.js';
import { setOwnValue } from '../utils/ownValue.js';
import type {
  Entity,
  Relation,
  IGraphStorage,
  KnowledgeGraph,
  ReadonlyKnowledgeGraph,
  LowercaseData,
} from '../types/index.js';

/**
 * Minimal `pg` shape used here. Declared inline so the file doesn't import
 * `@types/pg` (which would fail at typecheck time when `pg` isn't installed).
 * Dynamic import handles the runtime side.
 */
interface PgQueryResult<R = unknown> {
  rows: R[];
  rowCount: number | null;
}
interface PgQueryable {
  query<R = unknown>(text: string, params?: unknown[]): Promise<PgQueryResult<R>>;
}
interface PgPoolClient extends PgQueryable {
  /** `true` drops the connection instead of returning it to the pool. */
  release(discard?: boolean): void;
  on?(event: 'error', listener: (error: Error) => void): unknown;
  off?(event: 'error', listener: (error: Error) => void): unknown;
}
interface PgPool extends PgQueryable {
  end(): Promise<void>;
  /** Checks out one connection; needed for a multi-statement transaction. */
  connect?(): Promise<PgPoolClient>;
  /** The pool is an EventEmitter; a custom shim may lack it. */
  on?(event: 'error', listener: (error: Error) => void): unknown;
}
interface PgPoolConstructor {
  new (config: { connectionString: string }): PgPool;
}

/**
 * Columns we map first-class. Anything else from the v2.1.0 subclass-manager
 * record fields lands in the JSONB `extra` column.
 */
const ENTITY_COLUMNS = [
  'name', 'entity_type', 'observations', 'parent_id', 'tags', 'importance',
  'created_at', 'last_modified', 'ttl', 'confidence', 'project_id', 'version',
  'parent_entity_name', 'root_entity_name', 'is_latest', 'superseded_by',
  'content_hash', 'valid_from', 'valid_until', 'observation_meta',
  'lifecycle_status', 'extra',
] as const;

// Conservative cap below PostgreSQL's 65,535 bind-parameter limit. Bounded
// batches also avoid constructing unbounded SQL strings during large imports.
const MAX_INSERT_PARAMETERS = 60_000;
const MAX_INSERT_ROWS = 1_000;

const RELATION_COLUMNS = ['from_name', 'to_name', 'relation_type', 'metadata', 'created_at',
  'last_modified', 'weight', 'confidence', 'properties', 'extra'] as const;

const FIRST_CLASS_RELATION_KEYS = new Set(['from', 'to', 'relationType', 'metadata', 'createdAt',
  'lastModified', 'weight', 'confidence', 'properties']);

const FIRST_CLASS_ENTITY_KEYS = new Set<string>([
  'name', 'entityType', 'observations', 'parentId', 'tags', 'importance',
  'createdAt', 'lastModified', 'ttl', 'confidence', 'projectId', 'version',
  'parentEntityName', 'rootEntityName', 'isLatest', 'supersededBy',
  'contentHash', 'validFrom', 'validUntil', 'observationMeta',
  'lifecycleStatus',
]);

/** Name of the IMMUTABLE text[] to text helper of the generated full-text column. The suffix is its version. */
const FTS_FUNCTION = 'memoryjs_array_to_text_v1';
/** Body of that helper: the first 100000 characters of the joined array. Built-ins carry their schema. */
const FTS_FUNCTION_BODY = `SELECT pg_catalog.left(pg_catalog.array_to_string($1, ' '), 100000)`;

const SCHEMA_DDL = `
-- One schema writer at a time. Concurrent CREATE ... IF NOT EXISTS statements race inside
-- PostgreSQL and can fail on a catalog unique index. The lock ends with this implicit transaction.
SELECT pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('memoryjs:postgres-schema'));

CREATE TABLE IF NOT EXISTS entities (
  name TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL,
  observations TEXT[] NOT NULL DEFAULT '{}',
  parent_id TEXT,
  tags TEXT[],
  importance DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_modified TIMESTAMPTZ DEFAULT NOW(),
  ttl BIGINT,
  confidence DOUBLE PRECISION,
  project_id TEXT,
  version INTEGER,
  parent_entity_name TEXT,
  root_entity_name TEXT,
  is_latest BOOLEAN,
  superseded_by TEXT,
  content_hash TEXT,
  valid_from TIMESTAMPTZ,
  valid_until TIMESTAMPTZ,
  observation_meta JSONB,
  lifecycle_status TEXT,
  extra JSONB
);

-- Releases up to v2.7 created importance as NUMERIC(4,2) and confidence as NUMERIC(4,3), which
-- round 7.123 to 7.12, and ttl as INTEGER, which overflows at 24.8 days (ttl is in milliseconds).
-- The type of an existing column changes once; a column of the new type is not touched.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = pg_catalog.current_schema()
             AND table_name = 'entities' AND column_name = 'importance' AND data_type = 'numeric') THEN
    ALTER TABLE entities ALTER COLUMN importance TYPE DOUBLE PRECISION;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = pg_catalog.current_schema()
             AND table_name = 'entities' AND column_name = 'confidence' AND data_type = 'numeric') THEN
    ALTER TABLE entities ALTER COLUMN confidence TYPE DOUBLE PRECISION;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = pg_catalog.current_schema()
             AND table_name = 'entities' AND column_name = 'ttl' AND data_type = 'integer') THEN
    ALTER TABLE entities ALTER COLUMN ttl TYPE BIGINT;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_entities_entity_type ON entities(entity_type);
CREATE INDEX IF NOT EXISTS idx_entities_project_id ON entities(project_id);
CREATE INDEX IF NOT EXISTS idx_entities_content_hash ON entities(content_hash);
CREATE INDEX IF NOT EXISTS idx_entities_tags_gin ON entities USING GIN(tags);

-- v2.8.0 — generated tsvector column for full-text search.
-- name is weighted A (highest), observations B, tags C. PostgreSQL 12+
-- supports GENERATED ALWAYS AS ... STORED; the DO block makes the column
-- add idempotent on older + newer servers without requiring CREATE OR
-- REPLACE semantics on ALTER.
-- A generated column may call only IMMUTABLE functions, and the built-in array_to_string is
-- STABLE (the server rejects the column with "generation expression is not immutable"). For a
-- text[] the result never depends on a setting, so this wrapper declares it IMMUTABLE.
-- A tsvector holds at most 1048575 bytes, and a row whose text needs more is rejected with
-- "string is too long for tsvector". Without a cap, one large observation (2 MB with many different
-- words) makes the whole entity unsavable. The wrapper keeps the first 100000 characters of the
-- observations and of the tags: at most about 2.4 bytes of tsvector per character, so the name
-- (limited by its index to about 2.7 KB) and both parts always fit. Search ignores the rest.
--
-- The search_path of a connection is not trusted. The wrapper lives in the schema that holds the
-- tables (current_schema()), is looked up and created there only, and the column calls it with a
-- schema-qualified, quoted name. The wrapper pins its own search_path and names every built-in
-- with its schema, so a look-alike function in another schema (for example a function
-- array_to_string(text[], text), which beats the polymorphic built-in) is never called.
-- The same rule holds for every call in this setup and in fullTextSearch: a function in a later
-- schema with more exactly matching argument types (format, plainto_tsquery,
-- pg_advisory_xact_lock) wins over the built-in unless the call names pg_catalog.
-- The name carries a version. A generated column stores values that the function computed, and
-- CREATE OR REPLACE would change the function without recomputing them. A later release that
-- changes the cap creates a new name and rebuilds the column. An existing function with this name
-- must have the expected body, volatility and settings, or the schema setup stops with an error.
DO $$
DECLARE
  schema_name text := pg_catalog.current_schema();
  fn_name constant text := '${FTS_FUNCTION}';
  fn_body constant text := $body$${FTS_FUNCTION_BODY}$body$;
  fn_settings constant text[] := ARRAY['search_path=pg_catalog, pg_temp'];
  existing regprocedure;
BEGIN
  existing := pg_catalog.to_regprocedure(pg_catalog.format('%I.%I(text[])', schema_name, fn_name));
  IF existing IS NULL THEN
    EXECUTE pg_catalog.format(
      'CREATE FUNCTION %I.%I(text[]) RETURNS text LANGUAGE sql IMMUTABLE PARALLEL SAFE SET search_path = pg_catalog, pg_temp AS %L',
      schema_name, fn_name, fn_body);
  ELSIF NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_proc
    WHERE oid = existing AND prosrc = fn_body AND provolatile = 'i' AND proconfig IS NOT DISTINCT FROM fn_settings
  ) THEN
    RAISE EXCEPTION 'function %.% exists but is not the memoryjs full-text helper (expected body, IMMUTABLE, search_path pinned to pg_catalog); refusing to build the full-text column on it', schema_name, fn_name;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = schema_name AND table_name = 'entities' AND column_name = 'fts_vector'
  ) THEN
    EXECUTE pg_catalog.format($ddl$
      ALTER TABLE %I.entities ADD COLUMN fts_vector tsvector
        GENERATED ALWAYS AS (
          pg_catalog.setweight(pg_catalog.to_tsvector('pg_catalog.english'::regconfig, name), 'A') OPERATOR(pg_catalog.||)
          pg_catalog.setweight(pg_catalog.to_tsvector('pg_catalog.english'::regconfig, coalesce(%I.%I(observations), '')), 'B') OPERATOR(pg_catalog.||)
          pg_catalog.setweight(pg_catalog.to_tsvector('pg_catalog.english'::regconfig, coalesce(%I.%I(tags), '')), 'C')
        ) STORED
    $ddl$, schema_name, schema_name, fn_name, schema_name, fn_name);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_entities_fts_gin ON entities USING GIN(fts_vector);

CREATE TABLE IF NOT EXISTS relations (
  from_name TEXT NOT NULL,
  to_name TEXT NOT NULL,
  relation_type TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  valid_from TIMESTAMPTZ,
  valid_until TIMESTAMPTZ,
  PRIMARY KEY (from_name, to_name, relation_type)
);

-- Row order. A table scan returns rows in physical order, and an update moves a row to the end, so
-- an updated entity changed its place after a restart. seq is set once, when the row is first
-- inserted (an upsert does not change it), and the loads sort by it. A table that an older release
-- created gets the numbers in its current scan order.
ALTER TABLE entities ADD COLUMN IF NOT EXISTS seq BIGINT GENERATED ALWAYS AS IDENTITY;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS seq BIGINT GENERATED ALWAYS AS IDENTITY;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS last_modified TIMESTAMPTZ;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS weight DOUBLE PRECISION;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS confidence DOUBLE PRECISION;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS properties JSONB;
ALTER TABLE relations ADD COLUMN IF NOT EXISTS extra JSONB;

CREATE INDEX IF NOT EXISTS idx_relations_to ON relations(to_name);
CREATE INDEX IF NOT EXISTS idx_relations_type ON relations(relation_type);
`;

/**
 * PostgreSQL-backed `IGraphStorage`. Schema is created on first use.
 *
 * @example
 * ```typescript
 * const storage = new PostgreSQLStorage('postgres://user:pass@host:5432/db');
 * await storage.ensureLoaded();
 * await storage.appendEntity({ name: 'X', entityType: 'note', observations: [] });
 * ```
 */
export class PostgreSQLStorage implements IGraphStorage {
  /** Write calls that have not settled; {@link whenWritesSettled} waits for them. */
  readonly #writes = new InFlightWrites();

  /** The {@link close} in flight, so that overlapping calls share one `pool.end()`. */
  #closing: Promise<void> | null = null;

  static {
    trackWriteMethods(PostgreSQLStorage.prototype, (self) => (self as PostgreSQLStorage).#writes);
  }

  /**
   * Wait until every write call that started before this call has settled. Opens nothing.
   *
   * @returns A promise that never rejects.
   */
  whenWritesSettled(): Promise<void> {
    return this.#writes.whenIdle();
  }

  /** A `#` field, not a `private` one: `JSON.stringify` and `util.inspect` of the storage must not show it. */
  readonly #connectionString: string;
  /** The user, the password and the host of the connection string. No error text or log line may hold them. */
  readonly #secrets: readonly string[];
  private pool: PgPool | null = null;

  /** PostgreSQL has no storage file: its path is a secret connection string. See `isFileBacked`. */
  readonly fileBacked = false;

  /** The cold load in flight, shared by concurrent `ensureLoaded` callers. */
  private loading: Promise<void> | null = null;
  private cache: KnowledgeGraph | null = null;
  private nameIndex = new Map<string, Entity>();
  private entityPositions = new Map<string, number>();
  private typeIndex = new Map<string, Set<string>>();
  private lowercaseCache = new Map<string, LowercaseData>();
  private relationKeys = new Set<string>();
  private readonly relationPositions = new WeakMap<Relation, number>();
  private outgoingRelations = new Map<string, Relation[]>();
  private incomingRelations = new Map<string, Relation[]>();
  private pendingAppends = 0;
  private schemaInitPromise: Promise<void> | null = null;

  constructor(connectionString: string) {
    this.#connectionString = connectionString;
    this.#secrets = connectionStringSecrets(connectionString);
  }

  /** The text without the secret parts of the connection string. */
  #scrub(text: string): string {
    return redactSecrets(text, this.#secrets);
  }

  /**
   * Remove the secret parts of the connection string from the message and the stack of a driver error, in place.
   * A refused connection reports the host, and a failed login reports the user.
   */
  #scrubError(error: unknown, depth = 0): unknown {
    if (error instanceof Error && depth < 4) {
      try {
        error.message = this.#scrub(error.message);
        if (typeof error.stack === 'string') error.stack = this.#scrub(error.stack);
        // A system error also holds the address and the host name as properties, and may nest other errors.
        for (const [key, value] of Object.entries(error)) {
          if (typeof value === 'string') (error as unknown as Record<string, unknown>)[key] = this.#scrub(value);
        }
        this.#scrubError(error.cause, depth + 1);
        const nested = (error as { errors?: unknown }).errors;
        if (Array.isArray(nested)) for (const inner of nested) this.#scrubError(inner, depth + 1);
      } catch { /* a frozen error object keeps its text */ }
    }
    return error;
  }

  /** Wrap the pool so that an error that a call rejects with holds no secret part of the connection string. */
  #guard(pool: PgPool): PgPool {
    const fail = (error: unknown): never => { throw this.#scrubError(error); };
    const guardClient = (client: PgPoolClient): PgPoolClient => {
      const guarded: PgPoolClient = {
        query: ((text: string, params?: unknown[]) => client.query(text, params).catch(fail)) as PgPoolClient['query'],
        release: (discard?: boolean) => client.release(discard),
      };
      if (client.on) guarded.on = (event, listener) => client.on!(event, listener);
      if (client.off) guarded.off = (event, listener) => client.off!(event, listener);
      return guarded;
    };
    const guarded: PgPool = {
      query: ((text: string, params?: unknown[]) => pool.query(text, params).catch(fail)) as PgPool['query'],
      end: () => pool.end(),
    };
    // Code that inspects the pool (a test counts its error listeners) still sees the real pool's members.
    const inspected = pool as unknown as { listenerCount?: (event: string) => number };
    if (typeof inspected.listenerCount === 'function') {
      Object.assign(guarded, { listenerCount: (event: string) => inspected.listenerCount!(event) });
    }
    if (pool.connect) guarded.connect = async () => guardClient(await pool.connect!().catch(fail));
    return guarded;
  }

  // ==================== Connection management ====================

  /**
   * Get or lazily-construct the `pg.Pool`. Throws a friendly error if
   * the `pg` package isn't installed.
   */
  private async getPool(): Promise<PgPool> {
    if (this.pool) return this.pool;
    let pgModule: { Pool: PgPoolConstructor };
    try {
      // Dynamic import keeps the dep optional. Bundler-friendly when the
      // user opts into the postgres backend; silent for everyone else.
      // The cast is necessary because `pg` isn't declared in this package's
      // dependencies — users install it themselves when they pick the
      // postgres backend.
      // @ts-expect-error -- `pg` is an optional peer dependency
      pgModule = (await import('pg')) as { Pool: PgPoolConstructor };
    } catch {
      throw new Error(
        "The 'pg' package is required for the PostgreSQL backend but is not installed. " +
        "Run: npm install pg @types/pg",
      );
    }
    // The real pool keeps this string in `pool.options`. Only the guarded pool, which holds the real one in
    // a closure, is stored on this object, so a print of the storage reaches no copy of the string.
    const rawPool = new pgModule.Pool({ connectionString: this.#connectionString });
    const pool = this.#guard(rawPool);
    // pg emits "error" on the pool when the server closes an idle connection (a restart, an admin
    // command, a network fault). With no listener Node throws it as an uncaught exception and ends
    // the process. The pool has already dropped that connection, and the next query opens a new one.
    rawPool.on?.('error', (error: Error) => {
      logger.warn(`PostgreSQLStorage: an idle connection failed and was dropped: ${this.#scrub(error.message)}`);
    });
    this.pool = pool;
    return pool;
  }

  /**
   * Run schema DDL idempotently. Called from `ensureLoaded`.
   */
  private async initSchema(): Promise<void> {
    if (this.schemaInitPromise) return this.schemaInitPromise;
    const attempt = (async () => {
      const pool = await this.getPool();
      await pool.query(SCHEMA_DDL);
    })();
    this.schemaInitPromise = attempt;
    // A failed attempt is not kept. Otherwise a server that was down, or a database that did not
    // exist yet, would fail every later call with the old error, also after it is back.
    attempt.catch(() => {
      if (this.schemaInitPromise === attempt) this.schemaInitPromise = null;
    });
    return attempt;
  }

  // ==================== Row ⇄ Entity / Relation mapping ====================

  private entityToRow(entity: Entity): Record<string, unknown> {
    const extra: Record<string, unknown> = {};
    for (const key of Object.keys(entity)) {
      // Own keys only. A key named like a prototype member is data: setOwnValue stores it as an own
      // property of `extra` and never changes the prototype of `extra`.
      if (!FIRST_CLASS_ENTITY_KEYS.has(key)) {
        setOwnValue(extra, key, (entity as unknown as Record<string, unknown>)[key]);
      }
    }
    return {
      name: entity.name,
      entity_type: entity.entityType,
      observations: entity.observations,
      parent_id: entity.parentId ?? null,
      tags: entity.tags ?? null,
      importance: entity.importance ?? null,
      created_at: entity.createdAt ?? null,
      last_modified: entity.lastModified ?? null,
      ttl: entity.ttl ?? null,
      confidence: entity.confidence ?? null,
      project_id: entity.projectId ?? null,
      version: entity.version ?? null,
      parent_entity_name: entity.parentEntityName ?? null,
      root_entity_name: entity.rootEntityName ?? null,
      is_latest: entity.isLatest ?? null,
      superseded_by: entity.supersededBy ?? null,
      content_hash: entity.contentHash ?? null,
      valid_from: entity.validFrom ?? null,
      valid_until: entity.validUntil ?? null,
      observation_meta: jsonParam(entity.observationMeta),
      lifecycle_status: entity.lifecycleStatus ?? null,
      extra: Object.keys(extra).length > 0 ? jsonParam(extra) : null,
    };
  }

  private rowToEntity(row: Record<string, unknown>): Entity {
    const entity: Entity = {
      name: columnText(row.name),
      entityType: columnText(row.entity_type),
      observations: Array.isArray(row.observations) ? row.observations as string[] : [],
    };
    applyOptionalColumns(entity, row, ENTITY_OPTIONAL_COLUMNS, FIRST_CLASS_ENTITY_KEYS);
    if (Array.isArray(row.tags)) entity.tags = row.tags as string[];
    return entity;
  }

  private rowToRelation(row: Record<string, unknown>): Relation {
    const relation: Relation = {
      from: String(row.from_name),
      to: String(row.to_name),
      relationType: String(row.relation_type),
    };
    applyOptionalColumns(relation, row, RELATION_OPTIONAL_COLUMNS, FIRST_CLASS_RELATION_KEYS);
    return relation;
  }

  // ==================== Cache management ====================

  private rebuildIndexes(graph: KnowledgeGraph): void {
    this.nameIndex.clear();
    this.entityPositions.clear();
    this.typeIndex.clear();
    this.lowercaseCache.clear();
    this.relationKeys.clear();
    this.outgoingRelations.clear();
    this.incomingRelations.clear();
    graph.entities.forEach((entity, position) => {
      this.entityPositions.set(entity.name, position);
      this.indexEntity(entity);
    });
    for (const [position, r] of graph.relations.entries()) {
      this.relationPositions.set(r, position);
      this.relationKeys.add(relationKeyOf(r));
      const outArr = this.outgoingRelations.get(r.from) ?? [];
      outArr.push(r);
      this.outgoingRelations.set(r.from, outArr);
      const inArr = this.incomingRelations.get(r.to) ?? [];
      inArr.push(r);
      this.incomingRelations.set(r.to, inArr);
    }
  }

  /** Refresh derived indexes after a successful database write. */
  private indexEntity(entity: Entity): void {
    const previous = this.nameIndex.get(entity.name);
    if (previous && previous.entityType !== entity.entityType) {
      const names = this.typeIndex.get(previous.entityType);
      names?.delete(entity.name);
      if (names?.size === 0) this.typeIndex.delete(previous.entityType);
    }
    this.nameIndex.set(entity.name, entity);
    let names = this.typeIndex.get(entity.entityType);
    if (!names) {
      names = new Set();
      this.typeIndex.set(entity.entityType, names);
    }
    names.add(entity.name);
    this.lowercaseCache.set(entity.name, computeLowercase(entity));
  }

  private cacheEntity(entity: Entity): void {
    if (!this.cache) return;
    const position = this.entityPositions.get(entity.name);
    if (position !== undefined) this.cache.entities[position] = entity;
    else {
      this.entityPositions.set(entity.name, this.cache.entities.length);
      this.cache.entities.push(entity);
    }
    this.indexEntity(entity);
  }

  // ==================== IGraphStorage — read ====================

  /**
   * Load the knowledge graph (read-only access).
   *
   * Ownership: the result is a READ-ONLY BORROWED VIEW. Do not mutate
   * it or any nested object, and do not keep it across writes. In
   * production it is the live cache (O(1), no copy). Outside production
   * (`NODE_ENV !== 'production'`) it is a deep-frozen copy, so a mutation
   * throws a TypeError. To change data, use getGraphForMutation().
   */
  async loadGraph(): Promise<ReadonlyKnowledgeGraph> {
    await this.ensureLoaded();
    return borrowGraphView(this.cache as ReadonlyKnowledgeGraph);
  }

  /** Get a fully independent deep copy of the graph for write operations. */
  async getGraphForMutation(): Promise<KnowledgeGraph> {
    await this.ensureLoaded();
    return deepCopyPlain(this.cache as KnowledgeGraph);
  }

  /** Report whether the cache is loaded. */
  isLoaded(): boolean {
    return this.cache !== null;
  }

  async ensureLoaded(): Promise<void> {
    if (this.cache) return;
    // Concurrent cold callers share one load. A failed load is not kept, so
    // the next call tries again.
    this.loading ??= this.loadFromDatabase().finally(() => {
      this.loading = null;
    });
    await this.loading;
  }

  /** Read both tables and commit them as the cache, unless a load already did. */
  private async loadFromDatabase(): Promise<void> {
    await this.initSchema();
    const pool = await this.getPool();
    const [eRes, rRes] = await Promise.all([
      pool.query<Record<string, unknown>>('SELECT * FROM entities ORDER BY seq'),
      pool.query<Record<string, unknown>>('SELECT * FROM relations ORDER BY seq'),
    ]);
    const graph: KnowledgeGraph = {
      entities: eRes.rows.map((r) => this.rowToEntity(r)),
      relations: rRes.rows.map((r) => this.rowToRelation(r)),
    };
    if (this.cache) return;
    this.commitGraph(graph);
  }

  /**
   * Build the indexes, then set the cache. When the build throws, the
   * indexes are emptied and the cache is null, so the next load tries again.
   */
  private commitGraph(graph: KnowledgeGraph): void {
    try {
      this.rebuildIndexes(graph);
    } catch (error) {
      this.cache = null;
      this.rebuildIndexes({ entities: [], relations: [] });
      throw error;
    }
    this.cache = graph;
  }

  /**
   * In-memory cached graph, or null before the first load.
   *
   * Ownership: this is the LIVE cache in every environment (never copied
   * or frozen). Do not mutate it or keep it as a snapshot; use
   * `getGraphForMutation()` for an independent copy.
   */
  get cachedGraph(): ReadonlyKnowledgeGraph | null {
    return this.cache;
  }

  // ==================== IGraphStorage — write ====================

  /**
   * Save the whole graph. The storage saves and caches a copy of the graph,
   * so a later change to the caller's graph does not reach the cache.
   *
   * @param callerGraph - The knowledge graph to save
   */
  async saveGraph(callerGraph: KnowledgeGraph): Promise<void> {
    const graph = deepCopyPlain(callerGraph);
    // Match database conflict semantics before writing, so the live cache and
    // a subsequent hydration contain the same records. Entity upserts keep
    // the last value; relations use ON CONFLICT DO NOTHING (first value).
    graph.entities = [...new Map(graph.entities.map(entity => [entity.name, entity])).values()];
    const uniqueRelations = new Map<string, Relation>();
    for (const relation of graph.relations) {
      const key = relationKeyOf(relation);
      if (!uniqueRelations.has(key)) uniqueRelations.set(key, relation);
    }
    graph.relations = [...uniqueRelations.values()];
    await this.initSchema();
    const pool = await this.getPool();
    // Truncate-and-reinsert is the simplest correct implementation. For very
    // large graphs a smarter diff would be faster; v1 keeps it simple.
    // The whole replace runs in one database transaction on one checked-out
    // connection, so a failed insert cannot leave a truncated table. A pool
    // without `connect()` (a custom shim) keeps the non-transactional path.
    const client = pool.connect ? await pool.connect() : undefined;
    const db: PgQueryable = client ?? pool;
    // A checked-out connection that fails between two statements emits "error" on the client, and
    // without a listener Node throws it as an uncaught exception. The failing statement still rejects.
    const onClientError = (error: Error): void => {
      logger.warn(`PostgreSQLStorage: the connection failed during saveGraph: ${this.#scrub(error.message)}`);
    };
    client?.on?.('error', onClientError);
    let discardConnection = false;
    try {
      if (client) await client.query('BEGIN');
      await db.query('TRUNCATE entities, relations');
      await this.insertEntityRows(db, graph.entities);
      await this.insertRelationRows(db, graph.relations);
      if (client) await client.query('COMMIT');
    } catch (error) {
      if (client) {
        try {
          await client.query('ROLLBACK');
        } catch {
          // Keep the original failure. A connection that cannot roll back is broken: the pool drops it.
          discardConnection = true;
        }
      }
      throw error;
    } finally {
      client?.off?.('error', onClientError);
      client?.release(discardConnection);
    }
    this.commitGraph(graph);
    this.pendingAppends = 0;
  }

  private async insertEntityRows(db: PgQueryable, entities: Entity[]): Promise<void> {
    const batchSize = Math.min(MAX_INSERT_ROWS, Math.floor(MAX_INSERT_PARAMETERS / ENTITY_COLUMNS.length));
    for (let start = 0; start < entities.length; start += batchSize) {
      // PostgreSQL rejects updating one conflicting key twice in a statement.
      // Last-write-wins matches the previous sequential insertion behavior.
      const batch = new Map(entities.slice(start, start + batchSize).map(entity => [entity.name, entity]));
      const params: unknown[] = [];
      const tuples: string[] = [];
      for (const entity of batch.values()) {
        const row = this.entityToRow(entity);
        tuples.push(`(${ENTITY_COLUMNS.map(column => {
          params.push(row[column]);
          return `$${params.length}`;
        }).join(', ')})`);
      }
      await db.query(
        `INSERT INTO entities (${ENTITY_COLUMNS.join(', ')}) VALUES ${tuples.join(', ')}
         ON CONFLICT (name) DO UPDATE SET ${ENTITY_COLUMNS.filter(column => column !== 'name')
           .map(column => `${column} = EXCLUDED.${column}`).join(', ')}`,
        params,
      );
    }
  }

  private async insertEntityRow(db: PgQueryable, entity: Entity): Promise<void> {
    await this.insertEntityRows(db, [entity]);
  }

  private async insertRelationRows(db: PgQueryable, relations: Relation[]): Promise<void> {
    const batchSize = Math.min(MAX_INSERT_ROWS, Math.floor(MAX_INSERT_PARAMETERS / RELATION_COLUMNS.length));
    for (let start = 0; start < relations.length; start += batchSize) {
      const params: unknown[] = [];
      const tuples = relations.slice(start, start + batchSize).map(relation => {
        const first = params.length + 1;
        const { from, to, relationType, metadata, createdAt, lastModified, weight, confidence, properties, ...extra } = relation;
        params.push(from, to, relationType, jsonParam(metadata), createdAt ?? null, lastModified ?? null,
          weight ?? null, confidence ?? null, jsonParam(properties), Object.keys(extra).length ? jsonParam(extra) : null);
        return `(${RELATION_COLUMNS.map((_, index) => `$${first + index}`).join(', ')})`;
      });
      await db.query(
        `INSERT INTO relations (${RELATION_COLUMNS.join(', ')})
         VALUES ${tuples.join(', ')} ON CONFLICT DO NOTHING`,
        params,
      );
    }
  }

  private async insertRelationRow(db: PgQueryable, relation: Relation): Promise<void> {
    await this.insertRelationRows(db, [relation]);
  }

  /**
   * Append one entity. The cache keeps a copy of the entity, not the caller's object.
   *
   * @param callerEntity - The entity to append
   */
  async appendEntity(callerEntity: Entity): Promise<void> {
    const entity = deepCopyPlain(callerEntity);
    await this.ensureLoaded();
    const pool = await this.getPool();
    await this.insertEntityRow(pool, entity);
    this.cacheEntity(entity);
    this.pendingAppends += 1;
  }

  /**
   * Append one relation. The cache keeps a copy of the relation, not the caller's object.
   *
   * @param callerRelation - The relation to append
   */
  async appendRelation(callerRelation: Relation): Promise<void> {
    const relation = deepCopyPlain(callerRelation);
    await this.ensureLoaded();
    const pool = await this.getPool();
    await this.insertRelationRow(pool, relation);
    if (!this.cache) return;
    const key = relationKeyOf(relation);
    if (!this.relationKeys.has(key)) {
      this.relationKeys.add(key);
      this.relationPositions.set(relation, this.cache.relations.length);
      this.cache.relations.push(relation);
      const outArr = this.outgoingRelations.get(relation.from) ?? [];
      outArr.push(relation);
      this.outgoingRelations.set(relation.from, outArr);
      const inArr = this.incomingRelations.get(relation.to) ?? [];
      inArr.push(relation);
      this.incomingRelations.set(relation.to, inArr);
    }
    this.pendingAppends += 1;
  }

  async updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean> {
    await this.ensureLoaded();
    const existing = this.nameIndex.get(entityName);
    if (!existing) return false;
    const merged: Entity = {
      ...existing,
      ...deepCopyPlain(updates),
      name: entityName,
      lastModified: updates.lastModified ?? new Date().toISOString(),
    };
    const pool = await this.getPool();
    await this.insertEntityRow(pool, merged);
    this.cacheEntity(merged);
    this.pendingAppends += 1;
    return true;
  }

  async compact(): Promise<void> {
    if (this.cache) await this.saveGraph(this.cache);
  }

  clearCache(): void {
    this.cache = null;
    this.nameIndex.clear();
    this.entityPositions.clear();
    this.typeIndex.clear();
    this.lowercaseCache.clear();
    this.relationKeys.clear();
    this.outgoingRelations.clear();
    this.incomingRelations.clear();
    this.pendingAppends = 0;
  }

  // ==================== IGraphStorage — sync getters ====================

  getEntityByName(name: string): Entity | undefined {
    return this.nameIndex.get(name);
  }

  hasEntity(name: string): boolean {
    return this.nameIndex.has(name);
  }

  getEntitiesByType(entityType: string): Entity[] {
    return [...(this.typeIndex.get(entityType) ?? [])]
      .sort((a, b) => this.entityPositions.get(a)! - this.entityPositions.get(b)!)
      .map(name => this.nameIndex.get(name)!);
  }

  getEntityTypes(): string[] {
    // Preserve graph order even after an entity changes type.
    return [...this.typeIndex].map(([type, names]) => {
      let position = Infinity;
      for (const name of names) position = Math.min(position, this.entityPositions.get(name)!);
      return { type, position };
    }).sort((a, b) => a.position - b.position).map(entry => entry.type);
  }

  getLowercased(entityName: string): LowercaseData | undefined {
    return this.lowercaseCache.get(entityName);
  }

  /** Exact membership against the loaded relation index. */
  hasCachedRelation(relation: Relation): boolean {
    return this.relationKeys.has(relationKeyOf(relation));
  }

  getRelationsFrom(entityName: string): Relation[] {
    return this.outgoingRelations.get(entityName) ?? [];
  }

  getRelationsTo(entityName: string): Relation[] {
    return this.incomingRelations.get(entityName) ?? [];
  }

  getRelationsFor(entityName: string): Relation[] {
    return [
      ...(this.outgoingRelations.get(entityName) ?? []),
      ...(this.incomingRelations.get(entityName) ?? []),
    ];
  }

  getRelationsInGraphOrder(entityName: string): Relation[] {
    const relations = this.getRelationsFor(entityName);
    return [...new Set(relations)].sort((a, b) => this.relationPositions.get(a)! - this.relationPositions.get(b)!);
  }

  hasRelations(entityName: string): boolean {
    return (
      (this.outgoingRelations.get(entityName)?.length ?? 0) +
        (this.incomingRelations.get(entityName)?.length ?? 0) >
      0
    );
  }

  // ==================== Full-text search ====================

  /**
   * tsvector-backed full-text search. Uses `plainto_tsquery` so the input is
   * free-form (no boolean operator syntax required); ranks via `ts_rank` on
   * the weighted `fts_vector` column (name × A, observations × B, tags × C).
   *
   * Results are ordered by descending score and capped at `options.limit`
   * (default 50). Empty / whitespace-only queries return `[]` without
   * issuing a SQL call.
   *
   * @example
   * ```typescript
   * const matches = await storage.fullTextSearch('authentication flow', { limit: 10 });
   * // → [{ name: 'AuthService', score: 0.62 }, ...]
   * ```
   */
  async fullTextSearch(
    query: string,
    options: { limit?: number } = {},
  ): Promise<Array<{ name: string; score: number }>> {
    const trimmed = query.trim();
    if (trimmed.length === 0) return [];
    await this.initSchema();
    const pool = await this.getPool();
    const limit = options.limit ?? 50;
    const res = await pool.query<{ name: string; score: number }>(
      `SELECT name, pg_catalog.ts_rank(fts_vector, pg_catalog.plainto_tsquery('pg_catalog.english'::regconfig, $1))::float AS score
       FROM entities
       WHERE fts_vector OPERATOR(pg_catalog.@@) pg_catalog.plainto_tsquery('pg_catalog.english'::regconfig, $1)
       ORDER BY score DESC
       LIMIT $2`,
      [trimmed, limit],
    );
    return res.rows.map((r) => ({ name: r.name, score: Number(r.score) }));
  }

  // ==================== Utility ====================

  /**
   * Always throws. The connection string is secret and no file path, so it is never returned. Code that names
   * sidecar files from the storage path takes the base path from `ManagerContext` instead.
   *
   * @throws Error that names the `sidecarBasePath` option and `MEMORY_SIDECAR_BASE_PATH`; the text holds no part of the connection string.
   */
  getFilePath(): string {
    throw new Error(
      'PostgreSQLStorage has no file path: its connection string is secret and no file. ' +
        'Give the sidecar files a base path with the sidecarBasePath option of ManagerContext or MEMORY_SIDECAR_BASE_PATH.',
    );
  }

  getPendingAppends(): number {
    return this.pendingAppends;
  }

  /**
   * Close the underlying `pg.Pool`. Call from process-shutdown handlers to
   * avoid keeping the event loop alive on idle connections.
   *
   * Calls that overlap share one `pool.end()`: `pg` refuses a second `end()` on the same pool.
   *
   * @returns A promise that never rejects. A failed `pool.end()` goes to the logger.
   */
  close(): Promise<void> {
    if (this.#closing) return this.#closing;
    const closing = this.#endPool().finally(() => {
      this.#closing = null;
    });
    this.#closing = closing;
    return closing;
  }

  /** End the pool and forget it. */
  async #endPool(): Promise<void> {
    if (!this.pool) return;
    try { await this.pool.end(); } catch (e) {
      logger.warn('PostgreSQLStorage.close: pool.end failed:', this.#scrub(e instanceof Error ? e.message : String(e)));
    }
    this.pool = null;
  }
}

/**
 * Parameter value for a JSONB column: JSON text, or NULL.
 *
 * `pg` turns a JS array into a PostgreSQL array literal, which a JSONB column rejects with
 * "invalid input syntax for type json" (`observationMeta` is an array of objects). It turns an
 * object into JSON text. Sending JSON text for every JSONB value treats both cases the same.
 */
function jsonParam(value: unknown): string | null {
  return value === undefined || value === null ? null : JSON.stringify(value);
}

/**
 * Text form of a `pg` column value. `pg` returns strings for text columns
 * and `Date` objects for timestamps; anything else is stringified
 * explicitly so an unexpected JSON column never becomes `[object Object]`.
 */
function columnText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'object' && value !== null) return JSON.stringify(value);
  return String(value as number | boolean | bigint | null | undefined);
}

/** ISO-8601 form of a `pg` timestamp column (Date or parseable string). */
function columnIso(value: unknown): string {
  return new Date(value instanceof Date ? value : columnText(value)).toISOString();
}

/**
 * Read an optional column, converting it only when it is neither `null` nor `undefined`.
 *
 * @param row - Result row.
 * @param column - Column name.
 * @param map - Converter applied to the raw column value.
 * @returns The converted value, or `undefined` when the column is absent or NULL.
 */
function readOptional<T>(row: Record<string, unknown>, column: string, map: (value: unknown) => T): T | undefined {
  const raw = row[column];
  return raw == null ? undefined : map(raw);
}

/**
 * Set `target[key]` only when the read found a value, so a NULL or missing column leaves no key
 * at all (matching the inline `if (...) assign` shape this replaced).
 *
 * @param target - Object to populate.
 * @param key - Property to set.
 * @param value - Converted column value, or `undefined`.
 */
function assignOptional<T extends object, K extends keyof T>(target: T, key: K, value: T[K] | undefined): void {
  if (value !== undefined) target[key] = value;
}

/** One optional column: its SQL name, the target field, and the converter for its raw value. */
interface OptionalColumn<T> {
  column: string;
  field: keyof T;
  map: (value: unknown) => unknown;
}

/** Optional entity columns in declaration order. `tags` is handled separately (array-only). */
const ENTITY_OPTIONAL_COLUMNS: readonly OptionalColumn<Entity>[] = [
  { column: 'parent_id', field: 'parentId', map: columnText },
  { column: 'importance', field: 'importance', map: Number },
  { column: 'created_at', field: 'createdAt', map: columnIso },
  { column: 'last_modified', field: 'lastModified', map: columnIso },
  { column: 'ttl', field: 'ttl', map: Number },
  { column: 'confidence', field: 'confidence', map: Number },
  { column: 'project_id', field: 'projectId', map: columnText },
  { column: 'version', field: 'version', map: Number },
  { column: 'parent_entity_name', field: 'parentEntityName', map: columnText },
  { column: 'root_entity_name', field: 'rootEntityName', map: columnText },
  { column: 'is_latest', field: 'isLatest', map: Boolean },
  { column: 'superseded_by', field: 'supersededBy', map: columnText },
  { column: 'content_hash', field: 'contentHash', map: columnText },
  { column: 'valid_from', field: 'validFrom', map: columnIso },
  { column: 'valid_until', field: 'validUntil', map: columnIso },
  { column: 'observation_meta', field: 'observationMeta', map: (v) => v as Entity['observationMeta'] },
  { column: 'lifecycle_status', field: 'lifecycleStatus', map: (v) => columnText(v) as Entity['lifecycleStatus'] },
];

/** Optional relation columns in declaration order. */
const RELATION_OPTIONAL_COLUMNS: readonly OptionalColumn<Relation>[] = [
  { column: 'metadata', field: 'metadata', map: (v) => v as Relation['metadata'] },
  { column: 'properties', field: 'properties', map: (v) => v as Relation['properties'] },
  { column: 'weight', field: 'weight', map: Number },
  { column: 'confidence', field: 'confidence', map: Number },
  { column: 'created_at', field: 'createdAt', map: columnIso },
  { column: 'last_modified', field: 'lastModified', map: columnIso },
];

/**
 * Copy every optional column in `columns` onto `target`, then merge the JSONB `extra` payload.
 *
 * A NULL or missing column contributes no key, matching the inline `if (...) assign` shape.
 *
 * @param target - Entity or relation being built.
 * @param row - Result row.
 * @param columns - Columns to read, in declaration order.
 * @param reserved - First-class keys that `extra` may not override.
 */
function applyOptionalColumns<T extends object>(
  target: T,
  row: Record<string, unknown>,
  columns: readonly OptionalColumn<T>[],
  reserved: ReadonlySet<string>,
): void {
  for (const { column, field, map } of columns) {
    assignOptional(target, field, readOptional(row, column, map) as T[typeof field]);
  }
  mergeExtensionFields(target, row.extra, reserved);
}

/**
 * Merge only extension data: canonical columns win. Every other key, also one named `constructor`,
 * `prototype` or `__proto__`, becomes an own data property: defineProperty never runs the
 * `__proto__` setter, so no prototype changes.
 */
function mergeExtensionFields(target: object, extra: unknown, reserved: ReadonlySet<string>): void {
  if (extra === null || typeof extra !== 'object' || Array.isArray(extra)) return;
  for (const [key, value] of Object.entries(extra)) {
    if (reserved.has(key)) continue;
    Object.defineProperty(target, key, { value, enumerable: true, writable: true, configurable: true });
  }
}
