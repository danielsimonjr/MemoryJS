import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity, KnowledgeGraph } from '../../../src/types/index.js';
import { escapeCsvFormula, unescapeCsvFormula } from '../../../src/utils/entityUtils.js';

const HEAD = '# ENTITIES\nname,entityType,observations,createdAt,lastModified,tags,importance\n';
const REL_HEAD = '\n# RELATIONS\nfrom,to,relationType,createdAt,lastModified\n';
const ISO = '2026-01-02T03:04:05.000Z';

// Text that the CSV format must carry: line breaks, quotes, commas, formula and comment prefixes.
const SAMPLES = [
  'line1\nline2', 'crlf1\r\ncrlf2', 'say "hi"', 'a,b', '"leading quote', 'trailing quote"', 'mixed, "all"\nof it',
  '#hash', '# RELATIONS', 'x\n# RELATIONS\ny,z,w', '=cmd', "'=x", "''-1", '+1', '@at', '-dash', "it's", 'tab\there', "'plain",
];

describe('IOManager CSV import and export', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `memory-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-csv-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const importCsv = async (csv: string) => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('csv', csv);
    return { result, graph: await ctx.storage.loadGraph() };
  };

  describe('quoted line breaks (RFC 4180)', () => {
    it('keeps a quoted field with a line break in one record', async () => {
      const { result, graph } = await importCsv('# ENTITIES\nh\n"A\nB",t,"o"');
      expect(result.errors).toEqual([]);
      expect(graph.entities.map(e => e.name)).toEqual(['A\nB']);
      expect(graph.entities[0].observations).toEqual(['o']);
    });

    it('keeps a CRLF inside quotes and ends records at CRLF and at LF alike', async () => {
      const { result, graph } = await importCsv(`${HEAD}"A\r\nB",t,"o\r\np",${ISO},${ISO},"g",4\r\nC,t,x,,,,\n`);
      expect(result.errors).toEqual([]);
      expect(graph.entities.map(e => e.name)).toEqual(['A\r\nB', 'C']);
      expect(graph.entities[0].observations).toEqual(['o\r\np']);
      expect(graph.entities[0].importance).toBe(4);
    });

    it('reads a doubled quote, also at the end of the input', async () => {
      const { result, graph } = await importCsv('# ENTITIES\nh\n"A ""q""",t,"o"""');
      expect(result.errors).toEqual([]);
      expect(graph.entities[0].name).toBe('A "q"');
      expect(graph.entities[0].observations).toEqual(['o"']);
    });

    it('reads a quote at the end of the input without a final line break', async () => {
      const { graph } = await importCsv('# ENTITIES\nh\nA,t,"o"');
      expect(graph.entities[0].observations).toEqual(['o']);
    });

    it('does not read a heading inside a quoted field as a heading', async () => {
      const { result, graph } = await importCsv(`${HEAD}A,t,"x\n# RELATIONS\ny,z,w"${REL_HEAD}`);
      expect(result.errors).toEqual([]);
      expect(graph.entities[0].observations).toEqual(['x\n# RELATIONS\ny,z,w']);
    });

    it('reads a quote inside an unquoted field as data', async () => {
      const { graph } = await importCsv('# ENTITIES\nh\n5" pipe,t,o');
      expect(graph.entities[0].name).toBe('5" pipe');
    });
  });

  describe('malformed records are reported, not dropped', () => {
    it('reports an unterminated quote with its line and keeps the records before it', async () => {
      const { result, graph } = await importCsv('# ENTITIES\nh\nA,t,o\n"B,t,x\nC,t,o');
      expect(graph.entities.map(e => e.name)).toEqual(['A']);
      expect(result.errors).toEqual(['CSV record at line 4: unterminated quote']);
    });

    it('reports an entity record with fewer than 2 fields and one with more than 7', async () => {
      const { result, graph } = await importCsv(`${HEAD}lonely\nA,t,o\nB,t,o,,,,,extra\n`);
      expect(graph.entities.map(e => e.name)).toEqual(['A']);
      expect(result.errors).toEqual([
        'CSV entity record at line 3: 1 field, expected 2 to 7',
        'CSV entity record at line 5: 8 fields, expected 2 to 7',
      ]);
    });

    it('reports a relation record with fewer than 3 fields', async () => {
      const { result } = await importCsv(`${HEAD}A,t,o\nB,t,o\n${REL_HEAD}A,B\nA,B,r,,\n`);
      expect(result.errors).toEqual(['CSV relation record at line 8: 2 fields, expected 3 to 5']);
      expect(result.relationsAdded).toBe(1);
    });

    it('does not save a partial import under the "fail" strategy', async () => {
      const ctx = fresh();
      const result = await ctx.ioManager.importGraph('csv', `${HEAD}lonely\nA,t,o\n`, 'fail');
      expect(result.errors).toHaveLength(1);
      expect((await ctx.storage.loadGraph()).entities).toEqual([]);
    });
  });

  describe('limits', () => {
    it('accepts data of exactly the size limit and refuses one character more', async () => {
      const limit = 10 * 1024 * 1024;
      const pad = (n: number) => '# ENTITIES\n#' + 'x'.repeat(n - '# ENTITIES\n#'.length);
      const ok = await importCsv(pad(limit));
      expect(ok.result.errors).toEqual([]);
      const tooBig = await importCsv(pad(limit + 1));
      expect(tooBig.result.errors).toHaveLength(1);
      expect(tooBig.result.errors[0]).toContain('CSV import data exceeds maximum size of 10MB');
    });

    it('accepts 100,000 entities and refuses the 100,001st', async () => {
      const rows = (n: number) => HEAD + Array.from({ length: n }, (_v, i) => `e${i},t,o`).join('\n');
      const ok = await importCsv(rows(100_000));
      expect(ok.result.entitiesAdded).toBe(100_000);
      const over = await importCsv(rows(100_001));
      expect(over.result.errors).toHaveLength(1);
      expect(over.result.errors[0]).toContain('CSV import exceeds maximum entity count of 100000');
    }, 120_000);
  });

  describe('round trip', () => {
    const graphOf = (): KnowledgeGraph => ({
      entities: SAMPLES.map(s => ({
        name: s, entityType: s, observations: [s, `after ${s}`], tags: [s.toLowerCase()],
        createdAt: ISO, lastModified: ISO, importance: 3,
      })),
      relations: SAMPLES.slice(1).map((s, i) => ({
        from: SAMPLES[i], to: s, relationType: SAMPLES[(i + 3) % SAMPLES.length], createdAt: ISO, lastModified: ISO,
      })),
    });
    const pickEntity = (e: Entity) => ({
      name: e.name, entityType: e.entityType, observations: e.observations, tags: e.tags,
      createdAt: e.createdAt, lastModified: e.lastModified, importance: e.importance,
    });

    it('returns every entity field and every relation field that the format holds', async () => {
      const source = graphOf();
      const csv = fresh().ioManager.exportGraph(source, 'csv');
      const { result, graph } = await importCsv(csv);
      expect(result.errors).toEqual([]);
      expect(graph.entities.map(pickEntity)).toEqual(source.entities.map(pickEntity));
      expect(graph.relations.map(r => [r.from, r.to, r.relationType, r.createdAt, r.lastModified]))
        .toEqual(source.relations.map(r => [r.from, r.to, r.relationType, r.createdAt, r.lastModified]));
    });

    it('quotes a first cell that starts with "#", so the record is not a comment', () => {
      const csv = fresh().ioManager.exportGraph({
        entities: [{ name: '#hash', entityType: 't', observations: [] }],
        relations: [{ from: '#hash', to: '#hash', relationType: 'r' }],
      }, 'csv');
      expect(csv).toContain('\n"#hash",t,');
      expect(csv).toContain('\n"#hash",#hash,r');
    });

    // Pinned limits of the format (the schema and the list syntax decide them; they are not defects of the reader).
    it('trims a name and a type (the entity schema trims them, as createEntities does)', async () => {
      const { graph } = await importCsv(`${HEAD}"  padded  ","  kind ",o,,,,\n`);
      expect([graph.entities[0].name, graph.entities[0].entityType]).toEqual(['padded', 'kind']);
    });

    it('trims each observation and each tag, drops empty ones and splits them at a semicolon', async () => {
      const { graph } = await importCsv(`${HEAD}A,t,"  one  ;two;; three",,,"x; Y ;z",\n`);
      expect(graph.entities[0].observations).toEqual(['one', 'two', 'three']);
      expect(graph.entities[0].tags).toEqual(['x', 'y', 'z']);
    });
  });

  describe('formula guard on a round trip', () => {
    it('exports a formula prefix with an apostrophe, as before', () => {
      const csv = fresh().ioManager.exportGraph({
        entities: [{ name: '=cmd', entityType: '+t', observations: ['-o', '=second'], tags: ['@g'] }], relations: [],
      }, 'csv');
      expect(csv).toContain("\n'=cmd,'+t,'-o; =second,,,'@g,");
    });

    it('imports the exported value back unchanged, in every cell that the exporter guards', async () => {
      const source: KnowledgeGraph = {
        entities: [
          { name: '=cmd', entityType: '+t', observations: ['-o', '=second'], tags: ['@g', '=h'] },
          { name: "'=genuine", entityType: "''+t", observations: ["'-o"] },
          { name: '\tx', entityType: 't', observations: [] },
        ],
        relations: [{ from: '=cmd', to: "'=genuine", relationType: '@r' }],
      };
      const csv = fresh().ioManager.exportGraph(source, 'csv');
      const { result, graph } = await importCsv(csv);
      expect(result.errors).toEqual([]);
      expect(graph.entities.map(e => [e.name, e.entityType, e.observations, e.tags])).toEqual([
        ['=cmd', '+t', ['-o', '=second'], ['@g', '=h']],
        ["'=genuine", "''+t", ["'-o"], undefined],
        // The entity schema trims the name: the tab is gone, as for createEntities.
        ['x', 't', [], undefined],
      ]);
      expect(graph.relations.map(r => [r.from, r.to, r.relationType])).toEqual([['=cmd', "'=genuine", '@r']]);
    });

    it('strips one apostrophe from a guarded value in a file that carries the format marker', async () => {
      const { graph } = await importCsv(`# memoryjs-csv v2\n${HEAD}'=cmd,'plain,o,,,,\n`);
      expect(graph.entities[0].name).toBe('=cmd');
      expect(graph.entities[0].entityType).toBe("'plain");
    });

    it('keeps every apostrophe of a file without the marker, as the released reader did', async () => {
      const { graph } = await importCsv(`${HEAD}'=cmd,'plain,o,,,,\n`);
      expect(graph.entities[0].name).toBe("'=cmd");
      expect(graph.entities[0].entityType).toBe("'plain");
    });

    it('the guard maps every string to a different string and the strip undoes it', () => {
      const values = ['', "'", "''", "'a", '=', "'=", "''=", '+', '-', '@', '\t', '\r', "'\t", "'\r", "''\r", 'a=', '=a', "a'=", '-1', "'-1"];
      const guarded = new Set<string>();
      for (const v of values) {
        const g = escapeCsvFormula(v);
        expect(unescapeCsvFormula(g)).toBe(v);
        guarded.add(g);
      }
      expect(guarded.size).toBe(values.length);
    });

    it('still guards every formula character', () => {
      for (const c of ['=', '+', '-', '@', '\t', '\r']) expect(escapeCsvFormula(`${c}x`)).toBe(`'${c}x`);
      expect(escapeCsvFormula('x=')).toBe('x=');
    });
  });
});
