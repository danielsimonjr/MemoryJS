import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { StreamingExporter } from '../../../src/features/StreamingExporter.js';
import type { Entity, KnowledgeGraph } from '../../../src/types/index.js';

// A seeded round trip: a few hundred graphs whose names, types, observations, tags and relation types come from
// every hostile class. Each format has a contract; the test asserts exactly what the contract keeps.
//
// All formats: the schema trims names, types, relation types and tags and lowercases tags, and refuses an empty value;
// those values are generated non-empty, and an empty observation or tag is covered by its own test below.
// - json: every value is kept as it is.
// - csv (in memory): every value is kept; the writer quotes a cell with edge whitespace, a first cell that starts
//   with `#`, and a cell that holds a separator, quote or line break.
// - csv (streamed): as csv, except that a lone surrogate is written as U+FFFD (the file is UTF-8).
// - graphml: as csv, except that a character that XML 1.0 forbids (a control character other than tab, line feed and
//   carriage return, U+FFFE, U+FFFF, a lone surrogate) is written as U+FFFD.
const ISO = '2026-01-02T03:04:05.000Z';
const CLASSES = [
  'plain', 'with "quotes"', 'a,b', 'cr\rhere', 'lf\nhere', 'crlf\r\nhere', 'semi;colon', 'back\\slash', 'trail\\', '=formula', '+1', '-1', '@at',
  "'=apos", "''=apos2", "'", '\ttab', 'mid\ttab', '\u{1F600} astral', 'lone \uD800 high', 'lone \uDC00 low', ' ', '   ', ' lead', 'trail ',
  '# ENTITIES', '# RELATIONS', '# memoryjs-csv v2', '#hash', ' # ENTITIES', 'a\\;b', '\\\\', 'x;y;z', 'café', '\u0000ctl', 'ctl\u0001mid', '\uFFFE', 'ok',
];
const NAMEABLE = CLASSES.filter(c => c.trim() !== '');
// eslint-disable-next-line no-control-regex -- the XML 1.0 Char production
const XML_ILLEGAL = /[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

type Format = 'json' | 'csv' | 'csv-streamed' | 'graphml';
const FORMATS: Format[] = ['json', 'csv', 'csv-streamed', 'graphml'];
const kept = (format: Format, text: string): string =>
  format === 'csv-streamed' ? text.toWellFormed() : format === 'graphml' ? text.replace(XML_ILLEGAL, '\uFFFD') : text;

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGraphs(count: number): KnowledgeGraph[] {
  const rnd = mulberry32(20260101);
  const pick = <T,>(list: T[]): T => list[Math.floor(rnd() * list.length)];
  return Array.from({ length: count }, (_, g) => {
    const entities: Entity[] = Array.from({ length: 1 + Math.floor(rnd() * 3) }, (_, j) => ({
      name: `${pick(NAMEABLE)}~${g}.${j}`, entityType: pick(NAMEABLE), createdAt: ISO, lastModified: ISO,
      observations: Array.from({ length: Math.floor(rnd() * 4) }, () => pick(CLASSES)),
      tags: Array.from({ length: Math.floor(rnd() * 3) }, () => pick(NAMEABLE)),
    }));
    const relations = entities.length < 2 ? [] : [{
      from: entities[0].name, to: entities[1].name, relationType: `${pick(NAMEABLE)}~r${g}`, createdAt: ISO, lastModified: ISO,
    }];
    return { entities, relations };
  });
}

function mergeInBatches(graphs: KnowledgeGraph[], size: number): KnowledgeGraph[] {
  const batches: KnowledgeGraph[] = [];
  for (let i = 0; i < graphs.length; i += size) {
    const part = graphs.slice(i, i + size);
    batches.push({ entities: part.flatMap(g => g.entities), relations: part.flatMap(g => g.relations) });
  }
  return batches;
}

describe('IOManager: a seeded round trip over hostile values', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  let shared: ManagerContext; // exports only

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-prop-'));
    shared = fresh();
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  async function roundTrip(format: Format, graph: KnowledgeGraph) {
    const source = shared;
    let text: string;
    if (format === 'csv-streamed') {
      const file = path.join(tmpDir, `s-${counter++}.csv`);
      await new StreamingExporter(file).streamCSV(graph, { importable: true });
      text = fs.readFileSync(file, 'utf8');
    } else {
      text = source.ioManager.exportGraph(graph, format);
    }
    const target = fresh();
    const result = await target.ioManager.importGraph(format === 'csv-streamed' ? 'csv' : format, text);
    const loaded = await target.storage.loadGraph();
    return { result, loaded };
  }

  const expectedEntities = (format: Format, graph: KnowledgeGraph) => graph.entities.map(e => ({
    name: kept(format, e.name).trim(),
    entityType: kept(format, e.entityType).trim(),
    observations: e.observations.map(o => kept(format, o)),
    tags: (e.tags ?? []).map(t => kept(format, t).trim().toLowerCase()),
  })).sort((a, b) => (a.name < b.name ? -1 : 1));

  it.each(FORMATS)('keeps every value of 300 seeded graphs through %s, within the contract of the format', async format => {
    const mismatches: unknown[] = [];
    // A save is slow on Windows (it restricts the file permissions), so the 300 graphs go in 12 batches of 25. Names end in the
    // graph and entity index, so a batch is one graph with the same values.
    for (const [index, graph] of mergeInBatches(makeGraphs(300), 25).entries()) {
      const { result, loaded } = await roundTrip(format, graph);
      const got = loaded.entities.map(e => ({ name: e.name, entityType: e.entityType, observations: e.observations, tags: e.tags ?? [] }))
        .sort((a, b) => (a.name < b.name ? -1 : 1));
      const want = expectedEntities(format, graph);
      const wantRelations = graph.relations.map(r => `${kept(format, r.from).trim()}|${kept(format, r.to).trim()}|${kept(format, r.relationType).trim()}`);
      const gotRelations = loaded.relations.map(r => `${r.from}|${r.to}|${r.relationType}`);
      if (JSON.stringify([got, gotRelations, result.errors]) !== JSON.stringify([want, wantRelations, []])) {
        mismatches.push({ index, format, errors: result.errors, want, got, wantRelations, gotRelations });
        if (mismatches.length >= 2) break;
      }
    }
    expect(mismatches).toEqual([]);
  }, 240_000);

  it('a value that equals a section marker or the format marker neither starts a section nor switches the mode', async () => {
    const markers = ['# ENTITIES', '# RELATIONS', '# memoryjs-csv v2', '# memoryjs-csv v1'];
    const graph: KnowledgeGraph = {
      entities: markers.map((m, i) => ({ name: `${m}`, entityType: m, observations: [m, ' # ENTITIES', 'a\\;b'], tags: [`t${i}`], createdAt: ISO, lastModified: ISO })),
      relations: [{ from: markers[0], to: markers[2], relationType: markers[1], createdAt: ISO, lastModified: ISO }],
    };
    for (const format of ['csv', 'csv-streamed', 'graphml'] as Format[]) {
      const { result, loaded } = await roundTrip(format, graph);
      expect(result.errors, format).toEqual([]);
      expect(loaded.entities.map(e => e.name), format).toEqual(markers.map(m => m.trim()));
      expect(loaded.entities.map(e => e.observations), format).toEqual(markers.map(m => [m, ' # ENTITIES', 'a\\;b']));
      expect(loaded.relations.map(r => `${r.from}|${r.relationType}|${r.to}`), format).toEqual([`# ENTITIES|# RELATIONS|# memoryjs-csv v2`]);
    }
  });

  it('an empty observation is refused by JSON and dropped by CSV and GraphML, by contract', async () => {
    const graph: KnowledgeGraph = { entities: [{ name: 'E', entityType: 't', observations: ['', 'kept'], createdAt: ISO, lastModified: ISO }], relations: [] };
    const json = await roundTrip('json', graph);
    expect(json.result.errors.join('\n')).toMatch(/Entity "E"/);
    expect(json.loaded.entities).toEqual([]);
    for (const format of ['csv', 'csv-streamed', 'graphml'] as Format[]) {
      const { result, loaded } = await roundTrip(format, graph);
      expect(result.errors, format).toEqual([]);
      expect(loaded.entities[0].observations, format).toEqual(['kept']);
    }
  });
});

describe('IOManager JSON import on the SQLite backend: keys named __proto__, constructor and prototype', () => {
  let tmpDir: string;
  const contexts: ManagerContext[] = [];
  let counter = 0;
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({ storagePath: path.join(tmpDir, `s-${counter++}.db`), storageType: 'sqlite' });
    contexts.push(ctx);
    return ctx;
  };
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-proto-sqlite-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const text = '{"entities":[{"name":"A","entityType":"t","observations":["o"],"__proto__":{"polluted":true},"constructor":"c",' +
    '"source":{"__proto__":{"polluted":true},"constructor":"c1","prototype":"p1"}},{"name":"B","entityType":"t","observations":[]}],' +
    '"relations":[{"from":"A","to":"B","relationType":"r","metadata":{"__proto__":{"polluted":true},"constructor":"m","prototype":"mp"},' +
    '"properties":{"custom":{"__proto__":{"polluted":true},"constructor":"pc"}}}]}';

  it.each(['skip', 'merge', 'replace', 'fail'] as const)('imports the keys as data and changes no prototype (%s, twice)', async strategy => {
    const ctx = fresh();
    for (let round = 0; round < 2; round++) {
      const result = await ctx.ioManager.importGraph('json', text, strategy);
      expect(({} as { polluted?: unknown }).polluted, `${strategy} round ${round}`).toBeUndefined();
      if (round === 0) expect(result.errors).toEqual([]);
    }
    const graph = await ctx.storage.loadGraph();
    const entity = graph.entities.find(e => e.name === 'A') as unknown as { source: Record<string, unknown> };
    expect(Object.getPrototypeOf(entity)).toBe(Object.prototype);
    expect(Object.getPrototypeOf(entity.source)).toBe(Object.prototype);
    expect(entity.source.constructor).toBe('c1');
    expect(entity.source.prototype).toBe('p1');
    const relation = graph.relations[0] as unknown as { metadata: Record<string, unknown>; properties: { custom: Record<string, unknown> } };
    expect(Object.getPrototypeOf(relation.metadata)).toBe(Object.prototype);
    expect(relation.metadata.constructor).toBe('m');
    expect(relation.metadata.prototype).toBe('mp');
    expect(relation.properties.custom.constructor).toBe('pc');
    expect(({} as { polluted?: unknown }).polluted).toBeUndefined();
  });
});
