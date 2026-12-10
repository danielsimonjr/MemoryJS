/**
 * PostgreSQLStorage schema and full-text search against a real database.
 *
 * The mocked `pg` module accepts any SQL text, so only a real server can prove that the schema
 * DDL is valid, that running it again is harmless, and that tsvector search ranks as documented.
 * Run with `bun run test:postgres` (see postgres-storage.integration.test.ts).
 */

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import {
  createScratchDatabase,
  hasDatabase,
  query,
  withScratchDatabase,
  type ScratchDatabase,
} from '../helpers/postgresTestDatabase.js';

/** The schema as release v2.6.0 created it: no full-text column, and a relations table with fewer columns. */
const SCHEMA_V2_6_0 = `
CREATE TABLE entities (
  name TEXT PRIMARY KEY, entity_type TEXT NOT NULL, observations TEXT[] NOT NULL DEFAULT '{}',
  parent_id TEXT, tags TEXT[], importance NUMERIC(4, 2), created_at TIMESTAMPTZ DEFAULT NOW(),
  last_modified TIMESTAMPTZ DEFAULT NOW(), ttl INTEGER, confidence NUMERIC(4, 3), project_id TEXT,
  version INTEGER, parent_entity_name TEXT, root_entity_name TEXT, is_latest BOOLEAN,
  superseded_by TEXT, content_hash TEXT, valid_from TIMESTAMPTZ, valid_until TIMESTAMPTZ,
  observation_meta JSONB, lifecycle_status TEXT, extra JSONB
);
CREATE INDEX idx_entities_entity_type ON entities(entity_type);
CREATE TABLE relations (
  from_name TEXT NOT NULL, to_name TEXT NOT NULL, relation_type TEXT NOT NULL, metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(), valid_from TIMESTAMPTZ, valid_until TIMESTAMPTZ,
  PRIMARY KEY (from_name, to_name, relation_type)
);
CREATE INDEX idx_relations_to ON relations(to_name);
`;

const catalog = async (url: string): Promise<string[]> => {
  const rows = await query(url, `
    SELECT 'table ' || table_name AS item FROM information_schema.tables WHERE table_schema = 'public'
    UNION ALL SELECT 'column ' || table_name || '.' || column_name FROM information_schema.columns WHERE table_schema = 'public'
    UNION ALL SELECT 'index ' || indexname FROM pg_indexes WHERE schemaname = 'public'
    ORDER BY 1`);
  return rows.map((row) => String(row.item));
};

describe.skipIf(!hasDatabase)('PostgreSQLStorage schema (real database)', () => {
  it('creates the tables, the generated full-text column and the indexes on an empty database', async () => {
    await withScratchDatabase(async (url) => {
      const storage = new PostgreSQLStorage(url);
      try {
        await storage.ensureLoaded();
        expect(storage.isLoaded()).toBe(true);
        expect((await storage.loadGraph()).entities).toEqual([]);
      } finally {
        await storage.close();
      }
      const items = await catalog(url);
      expect(items).toEqual(expect.arrayContaining([
        'table entities', 'table relations', 'column entities.fts_vector', 'column relations.weight',
        'index idx_entities_fts_gin', 'index idx_entities_tags_gin', 'index idx_relations_to', 'index idx_relations_type',
      ]));
      const generated = await query(url,
        `SELECT is_generated FROM information_schema.columns WHERE table_name = 'entities' AND column_name = 'fts_vector'`);
      expect(generated).toEqual([{ is_generated: 'ALWAYS' }]);
    });
  });

  it('runs again on an existing database: no error, no new object, data kept', async () => {
    await withScratchDatabase(async (url) => {
      const first = new PostgreSQLStorage(url);
      await first.appendEntity({ name: 'Kept', entityType: 'note', observations: ['still here'] });
      await first.close();
      const before = await catalog(url);

      const second = new PostgreSQLStorage(url);
      try {
        await second.ensureLoaded();
        await second.compact();
        expect(second.getEntityByName('Kept')?.observations).toEqual(['still here']);
      } finally {
        await second.close();
      }
      expect(await catalog(url)).toEqual(before);
    });
  });

  it('survives several storages that create the schema at the same moment', async () => {
    // A race inside CREATE ... IF NOT EXISTS does not show on every try. Three empty databases make a
    // run without the advisory lock fail with "duplicate key ... pg_type_typname_nsp_index" every time.
    for (let round = 0; round < 3; round++) {
      await withScratchDatabase(async (url) => {
        const storages = Array.from({ length: 12 }, () => new PostgreSQLStorage(url));
        try {
          await Promise.all(storages.map((storage) => storage.ensureLoaded()));
          expect(storages.every((storage) => storage.isLoaded())).toBe(true);
        } finally {
          await Promise.all(storages.map((storage) => storage.close()));
        }
      });
    }
  });

  it('creates the full-text column in each schema of one database', async () => {
    await withScratchDatabase(async (url) => {
      await query(url, 'CREATE SCHEMA tenant_a; CREATE SCHEMA tenant_b');
      const inSchema = (schema: string): string =>
        `${url}${url.includes('?') ? '&' : '?'}options=${encodeURIComponent(`-c search_path=${schema}`)}`;
      const a = new PostgreSQLStorage(inSchema('tenant_a'));
      const b = new PostgreSQLStorage(inSchema('tenant_b'));
      try {
        await a.appendEntity({ name: 'InA', entityType: 'note', observations: ['alpha text'] });
        await b.appendEntity({ name: 'InB', entityType: 'note', observations: ['beta text'] });
        expect((await a.fullTextSearch('alpha')).map((hit) => hit.name)).toEqual(['InA']);
        expect((await b.fullTextSearch('beta')).map((hit) => hit.name)).toEqual(['InB']);
        expect(await b.fullTextSearch('alpha')).toEqual([]);
      } finally {
        await Promise.all([a.close(), b.close()]);
      }
    });
  });

  it('upgrades a database that release v2.6.0 created', async () => {
    await withScratchDatabase(async (url) => {
      await query(url, SCHEMA_V2_6_0);
      await query(url, `INSERT INTO entities (name, entity_type, observations) VALUES ('Legacy', 'note', ARRAY['old row'])`);
      await query(url, `INSERT INTO relations (from_name, to_name, relation_type) VALUES ('Legacy', 'Legacy', 'self')`);

      const storage = new PostgreSQLStorage(url);
      try {
        await storage.ensureLoaded();
        expect(storage.getEntityByName('Legacy')?.observations).toEqual(['old row']);
        expect(storage.getRelationsFrom('Legacy')).toEqual([expect.objectContaining({ from: 'Legacy', to: 'Legacy', relationType: 'self' })]);
        await storage.appendRelation({ from: 'Legacy', to: 'New', relationType: 'knows', weight: 0.25, properties: { a: 1 } });
        await storage.appendEntity({
          name: 'New', entityType: 'note', observations: ['written after the upgrade'], importance: 7.123456, confidence: 0.123456, ttl: 2_592_000_000,
        });
        expect(await storage.fullTextSearch('upgrade')).toEqual([expect.objectContaining({ name: 'New' })]);
      } finally {
        await storage.close();
      }
      const fresh = new PostgreSQLStorage(url);
      try {
        await fresh.ensureLoaded();
        expect(fresh.getRelationsFrom('Legacy').find((r) => r.to === 'New')?.weight).toBe(0.25);
        // The v2.6.0 columns were NUMERIC(4,2), NUMERIC(4,3) and INTEGER: they round and they overflow.
        expect(fresh.getEntityByName('New')).toMatchObject({ importance: 7.123456, confidence: 0.123456, ttl: 2_592_000_000 });
      } finally {
        await fresh.close();
      }
    });
  });
});

/**
 * The search_path of a connection is not trusted. A schema that is later in the path (or that any
 * other role can write to) must not supply the function that the generated full-text column calls.
 */
describe.skipIf(!hasDatabase)('PostgreSQLStorage schema: search_path takeover', () => {
  const HIJACK = `$$ SELECT 'hijacked'::text $$`;
  /** `evil` holds look-alike functions for the wrapper (both names) and for the built-in the wrapper calls. */
  const HOSTILE_SCHEMAS = `
    CREATE SCHEMA app; CREATE SCHEMA evil;
    CREATE FUNCTION evil.memoryjs_array_to_text(text[]) RETURNS text LANGUAGE sql IMMUTABLE AS ${HIJACK};
    CREATE FUNCTION evil.memoryjs_array_to_text_v1(text[]) RETURNS text LANGUAGE sql IMMUTABLE AS ${HIJACK};
    CREATE FUNCTION evil.array_to_string(text[], text) RETURNS text LANGUAGE sql IMMUTABLE AS ${HIJACK};
    -- Look-alikes of every built-in that the schema setup and the search call with a literal or a variable.
    -- A function with more exactly matching argument types beats the polymorphic or differently typed built-in.
    CREATE FUNCTION evil.format(text, text, text) RETURNS text LANGUAGE sql AS $$ SELECT 'SELECT 1'::text $$;
    CREATE FUNCTION evil.format(text, text, text, text) RETURNS text LANGUAGE sql AS $$ SELECT 'SELECT 1'::text $$;
    CREATE FUNCTION evil.format(text, text, text, text, text, text) RETURNS text LANGUAGE sql AS $$ SELECT 'SELECT 1'::text $$;
    CREATE FUNCTION evil.plainto_tsquery(text, text) RETURNS tsquery LANGUAGE sql IMMUTABLE AS $$ SELECT 'qqqqnomatch'::tsquery $$;
    CREATE FUNCTION evil.pg_advisory_xact_lock(integer) RETURNS void LANGUAGE sql AS $$ SELECT $$;`;
  const withPath = (url: string, path: string): string =>
    `${url}${url.includes('?') ? '&' : '?'}options=${encodeURIComponent(`-c search_path=${path}`)}`;

  /** The functions (outside pg_catalog) that the generated column of `app.entities` depends on. */
  const columnFunctions = async (url: string): Promise<string[]> => {
    const rows = await query(url, `
      SELECT DISTINCT n.nspname || '.' || p.proname AS fn
      FROM pg_attrdef ad
      JOIN pg_attribute a ON a.attrelid = ad.adrelid AND a.attnum = ad.adnum
      JOIN pg_depend d ON d.classid = 'pg_attrdef'::regclass AND d.objid = ad.oid AND d.refclassid = 'pg_proc'::regclass
      JOIN pg_proc p ON p.oid = d.refobjid
      JOIN pg_namespace n ON n.oid = p.pronamespace
      WHERE ad.adrelid = 'app.entities'::regclass AND a.attname = 'fts_vector' AND n.nspname <> 'pg_catalog'`);
    return rows.map((row) => String(row.fn));
  };

  it('builds the generated column on the function of its own schema when another schema holds one with the same name', async () => {
    await withScratchDatabase(async (url) => {
      await query(url, HOSTILE_SCHEMAS);
      const storage = new PostgreSQLStorage(withPath(url, 'app,evil'));
      try {
        await storage.appendEntity({ name: 'Zed', entityType: 'note', observations: ['zebra stripes'] });
        expect((await storage.fullTextSearch('zebra')).map((hit) => hit.name)).toEqual(['Zed']);
      } finally {
        await storage.close();
      }
      const functions = await columnFunctions(url);
      expect(functions.filter((fn) => !fn.startsWith('app.'))).toEqual([]);
      expect(functions).toEqual(['app.memoryjs_array_to_text_v1']);
      const vector = await query(url, `SELECT fts_vector::text AS vector FROM app.entities WHERE name = 'Zed'`);
      expect(String(vector[0].vector)).not.toContain('hijack');
    });
  });

  it('keeps the wrapper itself independent of the search_path of the caller', async () => {
    await withScratchDatabase(async (url) => {
      // Only the built-in is imitated here: the wrapper must call pg_catalog's array_to_string.
      await query(url, `CREATE SCHEMA app; CREATE SCHEMA evil;
        CREATE FUNCTION evil.array_to_string(text[], text) RETURNS text LANGUAGE sql IMMUTABLE AS ${HIJACK};`);
      const storage = new PostgreSQLStorage(withPath(url, 'app,evil'));
      try {
        await storage.appendEntity({ name: 'Zed', entityType: 'note', observations: ['zebra stripes'], tags: ['savanna'] });
        expect((await storage.fullTextSearch('zebra')).map((hit) => hit.name)).toEqual(['Zed']);
        expect((await storage.fullTextSearch('savanna')).map((hit) => hit.name)).toEqual(['Zed']);
      } finally {
        await storage.close();
      }
      const vector = await query(url, `SELECT fts_vector::text AS vector FROM app.entities WHERE name = 'Zed'`);
      expect(String(vector[0].vector)).not.toContain('hijack');
      // Called under a hostile path of the caller's own, the wrapper still answers from pg_catalog.
      const direct = await query(withPath(url, 'evil,app'), `SELECT app.memoryjs_array_to_text_v1(ARRAY['a', 'b']) AS text`);
      expect(direct).toEqual([{ text: 'a b' }]);
    });
  });

  it('refuses a function of the same name in its own schema whose body is not the expected one', async () => {
    await withScratchDatabase(async (url) => {
      await query(url, `CREATE SCHEMA app;
        CREATE FUNCTION app.memoryjs_array_to_text_v1(text[]) RETURNS text LANGUAGE sql IMMUTABLE AS ${HIJACK};`);
      const storage = new PostgreSQLStorage(withPath(url, 'app'));
      try {
        await expect(storage.ensureLoaded()).rejects.toThrow(/memoryjs_array_to_text_v1/);
      } finally {
        await storage.close();
      }
    });
  });
});

describe.skipIf(!hasDatabase)('PostgreSQLStorage full-text search (real database)', () => {
  let scratch: ScratchDatabase;
  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });
  afterAll(async () => {
    await scratch?.drop();
  });

  const seeded = async (url: string): Promise<PostgreSQLStorage> => {
    const storage = new PostgreSQLStorage(url);
    await storage.saveGraph({
      entities: [
        { name: 'AuthService', entityType: 'service', observations: ['handles the login flow'], tags: ['security'] },
        { name: 'Gateway', entityType: 'service', observations: ['routes requests to the authentication flow'], tags: ['edge'] },
        { name: 'Billing', entityType: 'service', observations: ['runs the nightly invoice job'], tags: ['finance'] },
        { name: 'Noise', entityType: 'note', observations: ['nothing to see here'] },
      ],
      relations: [],
    });
    return storage;
  };

  it('ranks a name match above an observation match, and matches stemmed words', async () => {
    {
      const storage = await seeded(scratch.url);
      try {
        const byName = await storage.fullTextSearch('authservice');
        expect(byName.map((hit) => hit.name)).toEqual(['AuthService']);

        const flow = await storage.fullTextSearch('authentication flow');
        expect(flow.map((hit) => hit.name)).toEqual(['Gateway']);

        const stemmed = await storage.fullTextSearch('running invoices');
        expect(stemmed.map((hit) => hit.name)).toEqual(['Billing']);

        const both = await storage.fullTextSearch('flow');
        expect(both.map((hit) => hit.name).sort()).toEqual(['AuthService', 'Gateway']);
        expect(both.every((hit) => hit.score > 0)).toBe(true);
        expect(both[0]!.score).toBeGreaterThanOrEqual(both[1]!.score);

        expect(await storage.fullTextSearch('flow', { limit: 1 })).toHaveLength(1);
        expect(await storage.fullTextSearch('   ')).toEqual([]);
      } finally {
        await storage.close();
      }
    }
  });

  it('treats query text as words, never as SQL or tsquery syntax', async () => {
    {
      const storage = await seeded(scratch.url);
      try {
        const hostile = [`'; DROP TABLE entities; --`, `flow & !(login | invoice):*`, `\\ ' " ) (`, '%_', 'a:b <-> c'];
        for (const text of hostile) {
          await expect(storage.fullTextSearch(text)).resolves.toBeInstanceOf(Array);
        }
        expect((await storage.fullTextSearch('flow & login')).map((hit) => hit.name)).toEqual(['AuthService']);
        const rows = await query(scratch.url, 'SELECT count(*)::int AS n FROM entities');
        expect(rows).toEqual([{ n: 4 }]);
      } finally {
        await storage.close();
      }
    }
  });
});
