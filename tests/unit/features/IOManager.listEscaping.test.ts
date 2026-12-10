import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

const HEAD = '# ENTITIES\nname,entityType,observations,createdAt,lastModified,tags,importance\n';
// Items that hold the list separator, the escape character, and both in a row.
const OBSERVATIONS = ['a;b', 'c\\d', 'e\\;f', 'trail\\', ';', ';;', '\\\\', '\\', 'x; y', 'plain'];
const TAGS = ['x;y', 'p\\q', 'a\\;b', 'plain'];

describe('IOManager: a ";" or "\\" inside an observation or a tag survives CSV and GraphML', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `memory-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-list-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const graph: KnowledgeGraph = {
    entities: [{ name: 'E', entityType: 't', observations: OBSERVATIONS, tags: TAGS }],
    relations: [],
  };

  for (const format of ['csv', 'graphml'] as const) {
    it(`round-trips every observation and tag through ${format}`, async () => {
      const text = fresh().ioManager.exportGraph(graph, format);
      const target = fresh();
      const result = await target.ioManager.importGraph(format, text);
      expect(result.errors).toEqual([]);
      const entity = (await target.storage.loadGraph()).entities[0];
      expect(entity.observations).toEqual(OBSERVATIONS);
      expect(entity.tags).toEqual(TAGS);
    });
  }

  it('keeps the bytes of a list without ";" and "\\"', () => {
    const csv = fresh().ioManager.exportGraph({
      entities: [{ name: 'E', entityType: 't', observations: ['one', 'two words', 'three'], tags: ['a', 'b'] }], relations: [],
    }, 'csv');
    expect(csv).toContain('\nE,t,one; two words; three,,,a; b,');
    const graphml = fresh().ioManager.exportGraph({
      entities: [{ name: 'E', entityType: 't', observations: ['one', 'two'], tags: ['a', 'b'] }], relations: [],
    }, 'graphml');
    expect(graphml).toContain('<data key="d1">one; two</data>');
    expect(graphml).toContain('<data key="d4">a; b</data>');
  });

  it('writes the escape in front of a ";" and a "\\"', () => {
    const csv = fresh().ioManager.exportGraph({
      entities: [{ name: 'E', entityType: 't', observations: ['a;b', 'c\\d'], tags: [] }], relations: [],
    }, 'csv');
    expect(csv).toContain('\nE,t,a\\;b; c\\\\d,');
  });

  it('reads the escapes of a file with the format marker: a backslash before another character stays', async () => {
    const target = fresh();
    await target.ioManager.importGraph('csv', `# memoryjs-csv v2\n${HEAD}E,t,C:\\temp; x\\\\y; a\\;b,,,,\n`);
    expect((await target.storage.loadGraph()).entities[0].observations).toEqual(['C:\\temp', 'x\\y', 'a;b']);
  });

  it('splits a file without the marker at every semicolon and keeps every backslash, as the released reader did', async () => {
    const target = fresh();
    await target.ioManager.importGraph('csv', `${HEAD}E,t,C:\\temp; x\\\\y; a\\;b,,,,\n`);
    expect((await target.storage.loadGraph()).entities[0].observations).toEqual(['C:\\temp', 'x\\\\y', 'a\\', 'b']);
  });
});
