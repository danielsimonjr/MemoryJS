import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';

// A file with a format version above the one this reader knows is read as that version, with a warning.
// The GraphML marker counts only when its key is declared with the name `memoryjs_format`.
describe('IOManager import: format version and dry run', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const graph = { entities: [{ name: 'A', entityType: 't', observations: ['a\\;b', 'c'] }], relations: [] };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-fmt-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('warns on a CSV marker with a newer version and reads the file as version 3', async () => {
    const csv = fresh().ioManager.exportGraph(graph, 'csv').replace('# memoryjs-csv v3', '# memoryjs-csv v4');
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('csv', csv);
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual(['CSV format version 4 is newer than version 3; the file is read as version 3']);
    expect((await ctx.storage.loadGraph()).entities[0].observations).toEqual(['a\\;b', 'c']);
  });

  it('has no warning for a CSV marker of version 3', async () => {
    const result = await fresh().ioManager.importGraph('csv', fresh().ioManager.exportGraph(graph, 'csv'));
    expect(result.warnings).toEqual([]);
  });

  it('warns on a GraphML marker with a newer version and reads the file as version 3', async () => {
    const xml = fresh().ioManager.exportGraph(graph, 'graphml').replace('<data key="g0">3</data>', '<data key="g0">7</data>');
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('graphml', xml);
    expect(result.warnings).toEqual(['GraphML format version 7 is newer than version 3; the file is read as version 3']);
    expect((await ctx.storage.loadGraph()).entities[0].observations).toEqual(['a\\;b', 'c']);
  });

  it('finds the marker under another key id, in another attribute order and with single quotes', async () => {
    const xml = fresh().ioManager.exportGraph(graph, 'graphml')
      .replace('<key id="g0" for="graph" attr.name="memoryjs_format" attr.type="int"/>', "<key attr.type='int' attr.name='memoryjs_format' for='graph' id='k9'/>")
      .replace('<data key="g0">3</data>', "<data key='k9'>3</data>");
    const ctx = fresh();
    await ctx.ioManager.importGraph('graphml', xml);
    expect((await ctx.storage.loadGraph()).entities[0].observations).toEqual(['a\\;b', 'c']);
  });

  it('ignores a graph-level g0 data element whose key is not memoryjs_format', async () => {
    const xml = fresh().ioManager.exportGraph(graph, 'graphml')
      .replace('attr.name="memoryjs_format" attr.type="int"', 'attr.name="author" attr.type="string"');
    const ctx = fresh();
    await ctx.ioManager.importGraph('graphml', xml);
    // The legacy list reader splits the written `a\\\;b` at every semicolon and keeps the escapes.
    expect((await ctx.storage.loadGraph()).entities[0].observations).toEqual(['a\\\\\\', 'b', 'c']);
  });

  it('reports the same errors in a dry run as in a real run when a relation refers to a new entity', async () => {
    const data = JSON.stringify({
      entities: [{ name: 'N', entityType: 't', observations: [] }, { name: 'M', entityType: 't', observations: [] }],
      relations: [{ from: 'N', to: 'M', relationType: 'r' }, { from: 'N', to: 'M', relationType: 'r' }],
    });
    const dry = await fresh().ioManager.importGraph('json', data, 'fail', true);
    const real = await fresh().ioManager.importGraph('json', data, 'fail', false);
    expect(dry).toEqual(real);
    expect(real.relationsAdded).toBe(1);
  });

  it('gives the same result in a dry run and a real run for every strategy and format, on a store with data', async () => {
    const seed = { entities: [{ name: 'Old', entityType: 't', observations: ['o'] }, { name: 'N', entityType: 't', observations: ['n'] }], relations: [] };
    const incoming = {
      entities: [{ name: 'N', entityType: 't', observations: ['x'] }, { name: 'M', entityType: 't', observations: [] }, { name: 'M', entityType: 't', observations: ['y'] }],
      relations: [{ from: 'N', to: 'M', relationType: 'r' }, { from: 'N', to: 'M', relationType: 'r' }, { from: 'M', to: 'Gone', relationType: 'r' }],
    };
    for (const format of ['json', 'csv', 'graphml'] as const) {
      const data = format === 'json' ? JSON.stringify(incoming) : fresh().ioManager.exportGraph(incoming, format);
      for (const strategy of ['skip', 'merge', 'replace', 'fail'] as const) {
        const run = async (dryRun: boolean) => {
          const ctx = fresh();
          await ctx.ioManager.importGraph('json', JSON.stringify(seed));
          return ctx.ioManager.importGraph(format, data, strategy, dryRun);
        };
        expect(await run(true), `${format} ${strategy}`).toEqual(await run(false));
      }
    }
  });

  it('counts a repeated entity name the same way in a dry run and a real run', async () => {
    const data = JSON.stringify({
      entities: [{ name: 'N', entityType: 't', observations: ['x'] }, { name: 'N', entityType: 't', observations: ['y'] }],
      relations: [],
    });
    const dry = await fresh().ioManager.importGraph('json', data, 'merge', true);
    const real = await fresh().ioManager.importGraph('json', data, 'merge', false);
    expect(dry).toEqual(real);
  });
});
