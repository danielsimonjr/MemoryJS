/**
 * PostgreSQLStorage under concurrency and faults, against a real database.
 *
 * A mock cannot run two writers against one database, cannot roll back a transaction, and cannot lose
 * its connection. The tests that stop and start the server run only under `bun run test:postgres`,
 * which gives them the control of the server (see tests/helpers/postgresTestDatabase.ts). The config
 * of that command runs the test files one after the other, so a stopped server never hurts another file.
 */

import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import type { Entity, KnowledgeGraph, Relation } from '../../src/types/index.js';
import {
  canControlServer,
  createScratchDatabase,
  hasDatabase,
  query,
  startServer,
  stopServer,
  terminateConnections,
  urlForDatabase,
  type ScratchDatabase,
} from '../helpers/postgresTestDatabase.js';

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const entity = (name: string, observation = 'text'): Entity => ({ name, entityType: 'thing', observations: [observation] });
const graphOf = (prefix: string, count: number): KnowledgeGraph => ({
  entities: Array.from({ length: count }, (_, index) => entity(`${prefix}-${index}`, `${prefix} fact ${index}`)),
  relations: Array.from({ length: count }, (_, index): Relation => ({
    from: `${prefix}-${index}`, to: `${prefix}-${(index + 1) % count}`, relationType: 'next',
  })),
});
const names = (graph: { entities: Entity[] }): string[] => graph.entities.map((item) => item.name);

describe.skipIf(!hasDatabase)('PostgreSQLStorage concurrency and faults (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: PostgreSQLStorage[] = [];
  const open = (url = scratch.url): PostgreSQLStorage => {
    const storage = new PostgreSQLStorage(url);
    opened.push(storage);
    return storage;
  };
  const stored = async (): Promise<KnowledgeGraph> => open().getGraphForMutation();

  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });

  afterEach(async () => {
    await open().saveGraph({ entities: [], relations: [] });
  });

  afterAll(async () => {
    for (const storage of opened) await storage.close();
    await scratch?.drop();
  });

  describe('two storages on one database', () => {
    it('keep every entity that either one writes at the same time', async () => {
      const [a, b] = [open(), open()];
      await Promise.all([a.ensureLoaded(), b.ensureLoaded()]);
      const writes: Array<Promise<void>> = [];
      for (let index = 0; index < 60; index++) {
        writes.push(a.appendEntity(entity(`a-${index}`)), b.appendEntity(entity(`b-${index}`)));
      }
      await Promise.all(writes);
      const loaded = await stored();
      expect(loaded.entities).toHaveLength(120);
      expect(new Set(names(loaded)).size).toBe(120);
    });

    it('write the same entity name without an error, and the last write wins', async () => {
      const [a, b] = [open(), open()];
      await Promise.all([a.ensureLoaded(), b.ensureLoaded()]);
      await a.appendEntity(entity('Shared', 'from a'));
      await b.appendEntity(entity('Shared', 'from b'));
      await Promise.all([a.updateEntity('Shared', { observations: ['a again'] }), b.appendEntity(entity('Shared', 'b again'))]);
      const [row] = (await stored()).entities;
      expect(row?.name).toBe('Shared');
      expect(['a again', 'b again']).toContain(row?.observations[0]);
    });

    it('leave one complete graph when both save a whole graph at the same time', async () => {
      const [a, b] = [open(), open()];
      await Promise.all([
        a.saveGraph(graphOf('one', 1500)),
        b.saveGraph(graphOf('two', 1500)),
      ]);
      const loaded = await stored();
      const prefixes = new Set(names(loaded).map((name) => name.split('-')[0]));
      expect(prefixes.size).toBe(1);
      expect(loaded.entities).toHaveLength(1500);
      expect(loaded.relations).toHaveLength(1500);
    });
  });

  describe('a failed whole-graph save', () => {
    const original: KnowledgeGraph = { entities: [entity('Keep-1'), entity('Keep-2')], relations: [{ from: 'Keep-1', to: 'Keep-2', relationType: 'kept' }] };

    it('rolls back after the first batch of rows was inserted, and keeps the cache and the data', async () => {
      const writer = open();
      await writer.saveGraph(original);
      const bad = graphOf('bad', 2500);
      (bad.entities[2100] as Entity).createdAt = 'not a date';
      await expect(writer.saveGraph(bad)).rejects.toThrow(/timestamp/);
      expect(names(writer.cachedGraph as KnowledgeGraph)).toEqual(['Keep-1', 'Keep-2']);
      expect(await stored()).toEqual(original);
    });

    it('rolls back after the entities were inserted and a relation fails', async () => {
      const writer = open();
      await writer.saveGraph(original);
      const bad = graphOf('bad', 50);
      (bad.relations[10] as Relation).createdAt = 'not a date';
      await expect(writer.saveGraph(bad)).rejects.toThrow(/timestamp/);
      expect(await stored()).toEqual(original);
    });

    it('gives the connection back each time, so many failures do not use up the pool', async () => {
      const writer = open();
      await writer.saveGraph(original);
      const bad = graphOf('bad', 5);
      (bad.entities[3] as Entity).createdAt = 'not a date';
      for (let attempt = 0; attempt < 25; attempt++) await expect(writer.saveGraph(bad)).rejects.toThrow();
      await writer.saveGraph(graphOf('good', 5));
      expect(names(await stored())).toEqual(names(graphOf('good', 5)));
    });
  });

  describe('close and reuse', () => {
    it('opens a new pool when a closed storage is used again, and close can run twice', async () => {
      const storage = open();
      await storage.appendEntity(entity('Before'));
      await storage.close();
      await storage.close();
      await storage.appendEntity(entity('After'));
      expect(names(await stored())).toEqual(['Before', 'After']);
      storage.clearCache();
      await storage.close();
      expect(names(await storage.getGraphForMutation())).toEqual(['Before', 'After']);
    });
  });

  describe('a failed start', () => {
    it('is not kept: the same storage works once the database exists', async () => {
      const name = `mjs_late_${Date.now().toString(36)}`;
      const storage = open(urlForDatabase(name));
      await expect(storage.ensureLoaded()).rejects.toThrow(/does not exist/);
      expect(storage.isLoaded()).toBe(false);
      await query(scratch.url, `CREATE DATABASE "${name}"`);
      try {
        await storage.ensureLoaded();
        expect(storage.isLoaded()).toBe(true);
        await storage.appendEntity(entity('Late'));
        expect(names(await open(urlForDatabase(name)).getGraphForMutation())).toEqual(['Late']);
      } finally {
        await storage.close();
        await query(scratch.url, `DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
      }
    });
  });

  describe('lost connections', () => {
    it('keeps working after the server closes its idle connections, with no uncaught exception', async () => {
      const storage = open();
      await storage.appendEntity(entity('One'));
      // The pool has an error listener. Without one, pg's "error" event is thrown by the event emitter.
      const pool = (storage as unknown as { pool: { listenerCount(event: string): number } | null }).pool;
      expect(pool?.listenerCount('error')).toBeGreaterThan(0);
      // Record what would end the process. (Vitest reports such an error for the run, not for this test,
      // so this test would stay green without the listener if it did not look at it itself.)
      const uncaught: Error[] = [];
      const record = (error: Error): void => { uncaught.push(error); };
      process.on('uncaughtException', record);
      try {
        expect(await terminateConnections(scratch.url)).toBeGreaterThan(0);
        await sleep(300);
      } finally {
        process.off('uncaughtException', record);
      }
      expect(uncaught.map((error) => error.message)).toEqual([]);
      await storage.appendEntity(entity('Two'));
      expect(names(await stored())).toEqual(['One', 'Two']);
    });

    it.skipIf(!canControlServer)('keeps working after the whole server restarts', async () => {
      const storage = open();
      await storage.appendEntity(entity('One'));
      stopServer();
      startServer();
      await sleep(500);
      await storage.appendEntity(entity('Two'));
      expect(names(await stored())).toEqual(['One', 'Two']);
    });

    it.skipIf(!canControlServer)('loads after a restart when the server was down at the first load', async () => {
      await open().saveGraph({ entities: [entity('Seed')], relations: [] });
      const storage = open();
      stopServer();
      try {
        await expect(storage.ensureLoaded()).rejects.toThrow();
        expect(storage.isLoaded()).toBe(false);
      } finally {
        startServer();
      }
      await storage.ensureLoaded();
      expect(storage.isLoaded()).toBe(true);
      expect(storage.getEntityByName('Seed')).toBeDefined();
    });

    it.skipIf(!canControlServer)('keeps the previous graph when the server crashes in the middle of saveGraph', async () => {
      const original: KnowledgeGraph = { entities: [entity('Keep')], relations: [] };
      const writer = open();
      await writer.saveGraph(original);

      // The server dies after the first batch of 1000 rows and before the second.
      const internals = writer as unknown as { insertEntityRows: (db: unknown, rows: Entity[]) => Promise<void> };
      const insertRows = internals.insertEntityRows.bind(writer);
      internals.insertEntityRows = async (db, rows) => {
        const client = db as { query: (...args: unknown[]) => Promise<unknown> };
        const send = client.query.bind(client);
        let batches = 0;
        client.query = async (...args) => {
          if (typeof args[0] === 'string' && args[0].includes('INSERT INTO entities') && ++batches === 2) stopServer('immediate');
          return send(...args);
        };
        await insertRows(client, rows);
      };
      await expect(writer.saveGraph(graphOf('big', 3500))).rejects.toThrow();
      expect(names(writer.cachedGraph as KnowledgeGraph)).toEqual(['Keep']);
      internals.insertEntityRows = insertRows;

      startServer();
      await sleep(500);
      expect(await stored()).toEqual(original);
      await writer.saveGraph(graphOf('after', 10));
      expect(names(await stored())).toEqual(names(graphOf('after', 10)));
    });
  });
});
