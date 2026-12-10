/**
 * PostgreSQLStorage round trips against a real database.
 *
 * A mocked `pg` module returns what the test puts in. A real server converts every value: numeric
 * columns round, integer columns overflow, a JSONB column rejects a JS array that `pg` sends as a
 * PostgreSQL array, a tsvector has a size limit, and row order is physical order. Each test writes a
 * graph, then reads it with a second storage object, which is what a restarted process sees.
 * Run with `bun run test:postgres` (see postgres-storage.integration.test.ts).
 */

import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { GraphStorage } from '../../src/core/GraphStorage.js';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import { SQLiteStorage } from '../../src/core/SQLiteStorage.js';
import type { Entity, IGraphStorage, KnowledgeGraph, Relation } from '../../src/types/index.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../helpers/tempStorage.js';
import { createScratchDatabase, hasDatabase, query, type ScratchDatabase } from '../helpers/postgresTestDatabase.js';

const EMPTY: KnowledgeGraph = { entities: [], relations: [] };

function fullEntity(): Entity {
  return {
    name: 'Full',
    entityType: 'thing',
    observations: ['one', 'two'],
    id: 'b0f1c3a2-0000-4000-8000-000000000001',
    parentId: 'Parent',
    tags: ['a', 'b'],
    importance: 7.5,
    createdAt: '2024-01-02T03:04:05.678Z',
    lastModified: '2024-02-03T04:05:06.789Z',
    ttl: 3_600_000,
    confidence: 0.875,
    projectId: 'project-1',
    version: 3,
    parentEntityName: 'Parent',
    rootEntityName: 'Root',
    isLatest: false,
    supersededBy: 'Full-v4',
    contentHash: 'sha256:abc',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2025-01-01T00:00:00.000Z',
    observationMeta: [
      {
        content: 'one',
        validFrom: '2024-01-01T00:00:00.000Z',
        validUntil: '2024-06-01T00:00:00.000Z',
        recordedAt: '2024-01-01T00:00:01.000Z',
        sourceRef: 'ingest-1-chunk-0',
        meta: { source: ['a', 'b'] },
      },
      { content: 'two' },
    ],
    lifecycleStatus: 'published',
  };
}

function fullRelation(): Relation {
  return {
    from: 'Full',
    to: 'Parent',
    relationType: 'child_of',
    createdAt: '2024-03-04T05:06:07.890Z',
    lastModified: '2024-03-05T05:06:07.890Z',
    weight: 0.25,
    confidence: 0.5,
    properties: { since: '2020', notes: ['x', 'y'], nested: { deep: [1, 2, { three: null }] } },
    metadata: { source: 'import', score: 12.5, flags: [true, false] },
  };
}

/** The five prospective-intention fields, on top of the agent-memory fields, as the manager stores them. */
function prospectiveEntity(name: string, overrides: Record<string, unknown>): Entity {
  return {
    name,
    entityType: 'prospective',
    observations: ['call the customer back'],
    createdAt: '2024-05-01T00:00:00.000Z',
    lastModified: '2024-05-01T00:00:00.000Z',
    importance: 5,
    confidence: 0.9,
    memoryType: 'prospective',
    sessionId: 'session-1',
    agentId: 'agent-1',
    accessCount: 2,
    confirmationCount: 1,
    visibility: 'private',
    trigger: { kind: 'event', condition: { text: 'invoice', tags: ['finance'] } },
    action: { kind: 'tag-related', tagsToAdd: ['follow-up'], relatedEntityFilter: { entityType: 'invoice' } },
    lifecycle: { status: 'pending', fireCount: 0, lastCheckedAt: '2024-05-01T00:00:00.000Z' },
    maxFireCount: 3,
    cancelOnEvent: { text: 'paid' },
    ...overrides,
  } as unknown as Entity;
}

describe.skipIf(!hasDatabase)('PostgreSQLStorage round trips (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: PostgreSQLStorage[] = [];
  const open = (): PostgreSQLStorage => {
    const storage = new PostgreSQLStorage(scratch.url);
    opened.push(storage);
    return storage;
  };

  /** Replace the contents of the database with `graph` through `saveGraph`, then read it with a new storage. */
  const viaSave = async (graph: KnowledgeGraph): Promise<KnowledgeGraph> => {
    await open().saveGraph(graph);
    return open().getGraphForMutation();
  };

  /** Same, through `appendEntity` and `appendRelation`. */
  const viaAppend = async (graph: KnowledgeGraph): Promise<KnowledgeGraph> => {
    const writer = open();
    await writer.saveGraph(EMPTY);
    for (const entity of graph.entities) await writer.appendEntity(entity);
    for (const relation of graph.relations) await writer.appendRelation(relation);
    return open().getGraphForMutation();
  };

  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });

  afterEach(() => cleanupTempDirs());

  afterAll(async () => {
    for (const storage of opened) await storage.close();
    await scratch?.drop();
  });

  describe('entity and relation fields', () => {
    it('keeps every first-class entity field, through saveGraph and through appendEntity', async () => {
      const graph = { entities: [fullEntity()], relations: [] };
      expect((await viaSave(graph)).entities).toEqual([fullEntity()]);
      expect((await viaAppend(graph)).entities).toEqual([fullEntity()]);
    });

    it('adds no key to an entity that has only the required fields', async () => {
      const bare: Entity = { name: 'Bare', entityType: 'thing', observations: [] };
      const loaded = await viaSave({ entities: [bare], relations: [] });
      expect(loaded.entities).toStrictEqual([bare]);
    });

    it('keeps zero, false and empty values, which are not absent values', async () => {
      const zero: Entity = {
        name: 'Zero', entityType: 'thing', observations: [], tags: [], importance: 0, confidence: 0, ttl: 0,
        version: 0, isLatest: false, parentId: '', projectId: '', contentHash: '',
      };
      const loaded = await viaSave({ entities: [zero], relations: [] });
      expect(loaded.entities).toStrictEqual([zero]);
    });

    it('keeps the importance and confidence that were written, not a rounded value', async () => {
      const precise: Entity = { name: 'Precise', entityType: 'thing', observations: [], importance: 7.123456, confidence: 0.123456 };
      for (const load of [viaSave, viaAppend]) {
        const [entity] = (await load({ entities: [precise], relations: [] })).entities;
        expect(entity).toMatchObject({ importance: 7.123456, confidence: 0.123456 });
      }
    });

    it('stores a time-to-live of 30 days in milliseconds', async () => {
      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      const entity: Entity = { name: 'Lasting', entityType: 'thing', observations: [], ttl: thirtyDays };
      expect((await viaSave({ entities: [entity], relations: [] })).entities[0]?.ttl).toBe(thirtyDays);
    });

    it('stores observationMeta, which is an array of objects, in the JSON column', async () => {
      const entity: Entity = {
        name: 'Meta', entityType: 'thing', observations: ['a', 'b'],
        observationMeta: [{ content: 'a', validFrom: '2024-01-01T00:00:00.000Z' }, { content: 'b', meta: { source: ['x'] } }],
      };
      for (const load of [viaSave, viaAppend]) {
        expect((await load({ entities: [entity], relations: [] })).entities).toEqual([entity]);
      }
    });

    it('keeps every relation field, and keeps zero weight and confidence', async () => {
      const zero: Relation = { from: 'A', to: 'B', relationType: 'zero', weight: 0, confidence: 0 };
      const graph = { entities: [], relations: [fullRelation(), zero] };
      for (const load of [viaSave, viaAppend]) {
        expect((await load(graph)).relations).toEqual([fullRelation(), zero]);
      }
    });

    it('keeps relation fields that the Relation type does not name', async () => {
      const relation = { from: 'A', to: 'B', relationType: 'ext', validFrom: '2024-01-01', source: { kind: 'import' }, list: [1, 2] } as Relation;
      expect((await viaSave({ entities: [], relations: [relation] })).relations).toEqual([relation]);
    });
  });

  describe('extension fields', () => {
    it('keeps the prospective-intention fields: trigger, action, lifecycle, maxFireCount and cancelOnEvent', async () => {
      const entities = [
        prospectiveEntity('Intent-event', {}),
        prospectiveEntity('Intent-time', {
          trigger: { kind: 'time', at: '2025-01-01T09:00:00.000Z' },
          action: { kind: 'inject-context', targetSession: 'session-2', format: 'brief' },
          lifecycle: { status: 'fired', firedAt: '2025-01-01T09:00:01.000Z', fireCount: 1 },
          maxFireCount: undefined,
          cancelOnEvent: undefined,
        }),
        prospectiveEntity('Intent-window', {
          trigger: { kind: 'time-window', from: '2025-01-01T09:00:00.000Z', until: '2025-01-02T09:00:00.000Z' },
          action: { kind: 'invoke', procedureId: 'proc-1' },
          lifecycle: { status: 'expired', fireCount: 3, expiredAt: '2025-01-03T00:00:00.000Z' },
        }),
        prospectiveEntity('Intent-conditional', {
          trigger: { kind: 'conditional', predicate: 'cart.total > 100', checkIntervalMs: 60_000 },
          lifecycle: { status: 'cancelled', cancelledAt: '2025-01-04T00:00:00.000Z', fireCount: 0 },
        }),
      ];
      const expected = entities.map((entity) => JSON.parse(JSON.stringify(entity)) as Entity);
      for (const load of [viaSave, viaAppend]) {
        expect((await load({ entities, relations: [] })).entities).toEqual(expected);
      }
    });

    it('keeps nested records of every JSON type, and does not keep undefined', async () => {
      const entity = {
        name: 'Records', entityType: 'thing', observations: [],
        heuristicRecord: { id: 'h1', rules: ['a', 'b'], score: 0.5, active: true, parent: null, nested: { n: [1, [2, [3]]] } },
        decisionRecord: { text: 'tab\tnewline\nquote"backslash\\', unicode: '日本語 😀', empty: '', zero: 0, off: false },
        skipped: undefined,
      } as unknown as Entity;
      const loaded = (await viaSave({ entities: [entity], relations: [] })).entities[0] as Record<string, unknown>;
      expect(loaded.heuristicRecord).toEqual((entity as unknown as Record<string, unknown>).heuristicRecord);
      expect(loaded.decisionRecord).toEqual((entity as unknown as Record<string, unknown>).decisionRecord);
      expect(Object.hasOwn(loaded, 'skipped')).toBe(false);
    });

    it('does not let an extension field replace a first-class field', async () => {
      const row = JSON.parse('{"name":"Guarded","entityType":"thing","observations":["kept"]}') as Entity;
      await open().saveGraph({ entities: [row], relations: [] });
      await query(scratch.url, `UPDATE entities SET extra = '{"name":"evil","entityType":"evil","observations":["evil"],"ok":1}' WHERE name = 'Guarded'`);
      const loaded = (await open().getGraphForMutation()).entities[0] as Record<string, unknown>;
      expect(loaded).toMatchObject({ name: 'Guarded', entityType: 'thing', observations: ['kept'], ok: 1 });
    });
  });

  describe('text', () => {
    const awkward = [
      '😀 emoji 👩‍👩‍👧‍👦', '日本語 テキスト', 'שלום עולם', 'é combining', 'zero​width', 'line sep para',
      'tab\tnewline\ncarriage\rreturn', 'control\u0001\u001f\u007f', 'quote\'s "double" `back` \\ slash \\\\', '  padded  ', '',
    ];

    it('stores unicode, control characters and quotes verbatim in every text position', async () => {
      const entities = awkward.map((text, index): Entity => ({
        name: `name-${index}-${text}`,
        entityType: `type-${text}`,
        observations: [text, `${text}|${text}`],
        tags: [text],
        parentId: text,
        projectId: text,
        extra_text: text,
        nested: { [`key-${text}`]: [text] },
      } as unknown as Entity));
      const relations = awkward.map((text, index): Relation => ({
        from: entities[index]!.name, to: entities[(index + 1) % entities.length]!.name, relationType: `rel-${text}`,
        metadata: { text }, properties: { text } as never,
      }));
      for (const load of [viaSave, viaAppend]) {
        const loaded = await load({ entities, relations });
        expect(loaded.entities).toEqual(entities);
        expect(loaded.relations).toEqual(relations);
      }
    });

    it('stores SQL-shaped names, array-literal syntax and the word NULL as plain text', async () => {
      const names = [
        `Robert'); DROP TABLE entities;--`, `a;b`, `\\`, `\\'`, `$1`, `$$`, `%_`, `{a,b}`, `{"x"}`, `"`, `'`, `NULL`, 'null', `E'\\x41'`,
        `/* c */`, `--`, '\\N', '{}', '[]', 'a\\nb',
      ];
      const entities = names.map((name): Entity => ({ name, entityType: name, observations: [name, 'NULL', '{}', '"'], tags: [name, 'NULL'] }));
      const relations = names.map((name, index): Relation => ({ from: name, to: names[(index + 1) % names.length]!, relationType: name }));
      for (const load of [viaSave, viaAppend]) {
        const loaded = await load({ entities, relations });
        expect(loaded.entities).toEqual(entities);
        expect(loaded.relations).toEqual(relations);
      }
      const tables = await query(scratch.url, `SELECT count(*)::int AS n FROM information_schema.tables WHERE table_name = 'entities'`);
      expect(tables).toEqual([{ n: 1 }]);
    });

    it('keeps names that differ only in case or spacing apart', async () => {
      const names = ['A', 'a', 'A ', ' A', 'A\t'];
      const loaded = await viaSave({ entities: names.map((name): Entity => ({ name, entityType: 't', observations: [] })), relations: [] });
      expect(loaded.entities.map((entity) => entity.name)).toEqual(names);
    });

    it('stores a large observation, many observations, and a long name', async () => {
      const large = 'lorem ipsum dolor sit amet '.repeat(40_000);
      const entities: Entity[] = [
        { name: 'Large', entityType: 'thing', observations: [large] },
        { name: 'Many', entityType: 'thing', observations: Array.from({ length: 20_000 }, (_, index) => `observation number ${index}`) },
        { name: 'x'.repeat(2_000), entityType: 'thing', observations: ['long name'] },
      ];
      const loaded = await viaSave({ entities, relations: [] });
      expect(loaded.entities).toEqual(entities);
      expect(loaded.entities[0]!.observations[0]!.length).toBe(large.length);
    });

    it('stores an observation of 300000 different words, about 2 MB', async () => {
      const words = Array.from({ length: 300_000 }, (_, index) => `w${index}`).join(' ');
      const entity: Entity = { name: 'Vocabulary', entityType: 'thing', observations: [words] };
      const loaded = await viaSave({ entities: [entity], relations: [] });
      expect(loaded.entities[0]!.observations[0]).toBe(words);
      expect((await open().fullTextSearch('w1')).map((hit) => hit.name)).toContain('Vocabulary');
    });
  });

  describe('order', () => {
    it('keeps the graph order after an update and a restart', async () => {
      const names = ['First', 'Second', 'Third', 'Fourth'];
      const writer = open();
      await writer.saveGraph({ entities: names.map((name): Entity => ({ name, entityType: 't', observations: [] })), relations: [] });
      await writer.updateEntity('First', { observations: ['changed'] });
      await writer.appendEntity({ name: 'Second', entityType: 't', observations: ['replaced'] });
      const sameProcess = writer.cachedGraph!.entities.map((entity) => entity.name);
      const afterRestart = (await open().getGraphForMutation()).entities.map((entity) => entity.name);
      expect(sameProcess).toEqual(names);
      expect(afterRestart).toEqual(names);
    });
  });

  describe('size', () => {
    it('saves and loads a graph of 5000 entities and 5000 relations', async () => {
      const entities = Array.from({ length: 5000 }, (_, index): Entity => ({
        name: `entity-${index}`, entityType: `type-${index % 25}`, observations: [`first fact ${index}`, `second fact ${index}`, 'shared words'],
        tags: [`tag-${index % 10}`], importance: index % 10, createdAt: '2024-01-01T00:00:00.000Z',
      }));
      const relations = Array.from({ length: 5000 }, (_, index): Relation => ({
        from: `entity-${index}`, to: `entity-${(index + 1) % 5000}`, relationType: `rel-${index % 7}`, weight: (index % 100) / 100,
      }));
      const writer = open();
      let began = performance.now();
      await writer.saveGraph({ entities, relations });
      const saveMs = Math.round(performance.now() - began);
      began = performance.now();
      const loaded = await open().getGraphForMutation();
      const loadMs = Math.round(performance.now() - began);
      console.info(`PostgreSQLStorage 5000 entities and 5000 relations: saveGraph ${saveMs} ms, cold load ${loadMs} ms`);
      expect(loaded.entities).toHaveLength(5000);
      expect(loaded.relations).toHaveLength(5000);
      expect(loaded.entities[4999]).toMatchObject({ name: 'entity-4999', importance: 9 });
      expect(saveMs).toBeLessThan(60_000);
      expect(loadMs).toBeLessThan(60_000);
    });
  });
});

/**
 * Keys that name Object.prototype members. The same graph goes through all three backends; the
 * expectations below are what each one does today. The point is that no backend lets a stored key
 * change a prototype, and that the differences are known.
 */
describe.skipIf(!hasDatabase)('keys named constructor, prototype and __proto__ (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: IGraphStorage[] = [];

  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });

  afterEach(() => cleanupTempDirs());

  afterAll(async () => {
    await Promise.all(opened.map((storage) => (storage as { close?: () => Promise<void> }).close?.()));
    await scratch?.drop();
  });

  /** An entity and a relation with unsafe keys as names and as extension fields. Built with JSON.parse so `__proto__` is an own key. */
  const hostile = (): KnowledgeGraph => ({
    entities: [
      JSON.parse('{"name":"E","entityType":"thing","observations":[],"constructor":"c","prototype":"p","__proto__":{"polluted":true},"plain":"kept","nested":{"constructor":"n","__proto__":{"polluted":true}}}'),
      { name: '__proto__', entityType: 'constructor', observations: ['prototype'], tags: ['__proto__'] },
      { name: 'constructor', entityType: 'prototype', observations: [], tags: ['constructor'] },
      { name: 'prototype', entityType: '__proto__', observations: [], tags: ['prototype'] },
    ] as Entity[],
    relations: [
      JSON.parse('{"from":"__proto__","to":"constructor","relationType":"prototype","constructor":"c","__proto__":{"polluted":true},"plain":"kept"}'),
    ] as Relation[],
  });

  const fresh = (storage: IGraphStorage): IGraphStorage => {
    opened.push(storage);
    return storage;
  };

  const summary = async (storage: IGraphStorage): Promise<Record<string, unknown>> => {
    const graph = await storage.getGraphForMutation();
    const [entity] = graph.entities as unknown as Array<Record<string, unknown>>;
    const [relation] = graph.relations as unknown as Array<Record<string, unknown>>;
    return {
      names: graph.entities.map((e) => e.name),
      types: graph.entities.map((e) => e.entityType),
      tags: graph.entities.map((e) => e.tags),
      relation: [relation!.from, relation!.to, relation!.relationType],
      entityKeys: Object.keys(entity!).sort(),
      relationKeys: Object.keys(relation!).sort(),
      entityPrototypeIsObject: Object.getPrototypeOf(entity) === Object.prototype,
      relationPrototypeIsObject: Object.getPrototypeOf(relation) === Object.prototype,
      lookups: ['__proto__', 'constructor', 'prototype'].map((name) => storage.getEntityByName(name)?.entityType),
      polluted: ({} as { polluted?: boolean }).polluted === true,
    };
  };

  it('stores the three names as ordinary entity names, types, tags and relation ends', async () => {
    const storage = fresh(new PostgreSQLStorage(scratch.url));
    await storage.saveGraph(hostile());
    const reloaded = fresh(new PostgreSQLStorage(scratch.url));
    const result = await summary(reloaded);
    expect(result).toMatchObject({
      names: ['E', '__proto__', 'constructor', 'prototype'],
      types: ['thing', 'constructor', 'prototype', '__proto__'],
      relation: ['__proto__', 'constructor', 'prototype'],
      lookups: ['constructor', 'prototype', '__proto__'],
      polluted: false,
    });
    expect(result.tags).toEqual([undefined, ['__proto__'], ['constructor'], ['prototype']]);
  });

  /** The value of an own property, or a marker when the record has no own property of that name. */
  const own = (record: object, key: string): unknown =>
    Object.hasOwn(record, key) ? Object.getOwnPropertyDescriptor(record, key)?.value : '<no own property>';

  it('keeps extension keys named constructor, prototype and __proto__ as own data properties and changes no prototype', async () => {
    const storage = fresh(new PostgreSQLStorage(scratch.url));
    await storage.saveGraph(hostile());
    const graph = await fresh(new PostgreSQLStorage(scratch.url)).getGraphForMutation();
    const entity = graph.entities[0] as unknown as Record<string, unknown>;
    const relation = graph.relations[0] as unknown as Record<string, unknown>;

    expect(Object.keys(entity).sort()).toEqual(['__proto__', 'constructor', 'entityType', 'name', 'nested', 'observations', 'plain', 'prototype']);
    expect(Object.getOwnPropertyDescriptor(entity, 'constructor')).toEqual({ value: 'c', writable: true, enumerable: true, configurable: true });
    expect(own(entity, 'prototype')).toBe('p');
    expect(own(entity, '__proto__')).toEqual({ polluted: true });
    const nested = entity.nested as Record<string, unknown>;
    expect(own(nested, 'constructor')).toBe('n');
    expect(own(nested, '__proto__')).toEqual({ polluted: true });

    expect(Object.keys(relation).sort()).toEqual(['__proto__', 'constructor', 'from', 'plain', 'relationType', 'to']);
    expect(own(relation, 'constructor')).toBe('c');
    expect(own(relation, '__proto__')).toEqual({ polluted: true });

    // Own properties named like prototype members changed no prototype.
    for (const record of [entity, relation, nested]) {
      expect(Object.getPrototypeOf(record)).toBe(Object.prototype);
      expect(record.polluted).toBeUndefined();
    }
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  it('does the same for an entity that is built with Object.defineProperty and saved with appendEntity', async () => {
    const entity = { name: 'D', entityType: 'thing', observations: [] } as unknown as Entity;
    for (const [key, value] of [['constructor', { kind: 'c' }], ['prototype', ['p']], ['__proto__', { polluted: 'yes' }]] as const) {
      Object.defineProperty(entity, key, { value, enumerable: true, writable: true, configurable: true });
    }
    const storage = fresh(new PostgreSQLStorage(scratch.url));
    await storage.appendEntity(entity);
    const loaded = fresh(new PostgreSQLStorage(scratch.url));
    await loaded.ensureLoaded();
    const result = loaded.getEntityByName('D') as unknown as Record<string, unknown>;
    expect(own(result, 'constructor')).toEqual({ kind: 'c' });
    expect(own(result, 'prototype')).toEqual(['p']);
    expect(own(result, '__proto__')).toEqual({ polluted: 'yes' });
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(result.polluted).toBeUndefined();
    expect(({} as { polluted?: string }).polluted).toBeUndefined();
  });

  it('shows what JSONL and SQLite do with the same graph', async () => {
    const jsonlPath = makeTempJsonlPath();
    await new GraphStorage(jsonlPath).saveGraph(hostile());
    const jsonlResult = await summary(new GraphStorage(jsonlPath));
    const sqlite = new SQLiteStorage(makeTempSqlitePath());
    let sqliteResult: Record<string, unknown>;
    try {
      await sqlite.saveGraph(hostile());
      sqliteResult = await summary(sqlite);
    } finally {
      sqlite.close();
    }
    console.info(`keys on JSONL: entity ${JSON.stringify(jsonlResult.entityKeys)} relation ${JSON.stringify(jsonlResult.relationKeys)}; ` +
      `on SQLite: entity ${JSON.stringify(sqliteResult.entityKeys)} relation ${JSON.stringify(sqliteResult.relationKeys)}`);
    expect(jsonlResult.polluted).toBe(false);
    expect(sqliteResult.polluted).toBe(false);
    expect(jsonlResult.entityPrototypeIsObject).toBe(true);
    expect(sqliteResult.entityPrototypeIsObject).toBe(true);
  });
});

/**
 * A relation whose optional field is null. The three backends are compared on the same input.
 * PostgreSQL gives what JSONL gives: the loaded relation has no `metadata` key.
 */
describe.skipIf(!hasDatabase)('relation with metadata: null (real database)', () => {
  afterEach(() => cleanupTempDirs());

  const nullMetadata = (): KnowledgeGraph => ({
    entities: [
      { name: 'A', entityType: 'thing', observations: [] },
      { name: 'B', entityType: 'thing', observations: [] },
    ],
    relations: [{ from: 'A', to: 'B', relationType: 'r', metadata: null } as unknown as Relation],
  });

  const shape = async (storage: IGraphStorage): Promise<Record<string, unknown>> => {
    const [relation] = (await storage.getGraphForMutation()).relations as unknown as Array<Record<string, unknown>>;
    return { keys: Object.keys(relation!).sort(), hasMetadata: 'metadata' in relation!, metadata: relation!.metadata };
  };

  it('loads no metadata key on PostgreSQL, as on JSONL (SQLite returns null)', async () => {
    const jsonlPath = makeTempJsonlPath();
    await new GraphStorage(jsonlPath).saveGraph(nullMetadata());
    const jsonl = await shape(new GraphStorage(jsonlPath));

    const sqlite = new SQLiteStorage(makeTempSqlitePath());
    let sqliteShape: Record<string, unknown>;
    try {
      await sqlite.saveGraph(nullMetadata());
      sqliteShape = await shape(sqlite);
    } finally {
      sqlite.close();
    }

    const scratch = await createScratchDatabase();
    try {
      const writer = new PostgreSQLStorage(scratch.url);
      await writer.saveGraph(nullMetadata());
      await writer.close();
      const reader = new PostgreSQLStorage(scratch.url);
      let postgres: Record<string, unknown>;
      try {
        postgres = await shape(reader);
      } finally {
        await reader.close();
      }
      console.info(`relation with metadata null: JSONL ${JSON.stringify(jsonl)}; SQLite ${JSON.stringify(sqliteShape)}; PostgreSQL ${JSON.stringify(postgres)}`);
      // JSONL and PostgreSQL load a null optional field as an absent key: `metadata?: Record<...>` has no
      // null in its type. SQLite hands back `metadata: null`; that is its own behaviour and is not pinned.
      expect(jsonl).toMatchObject({ hasMetadata: false });
      expect(postgres).toEqual({ keys: ['from', 'relationType', 'to'], hasMetadata: false, metadata: undefined });
      expect(sqliteShape).toHaveProperty('hasMetadata');
    } finally {
      await scratch.drop();
    }
  });
});
