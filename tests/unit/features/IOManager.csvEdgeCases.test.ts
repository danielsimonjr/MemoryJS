import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { mdCode } from '../../../src/features/markdownText.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

const HEADER = 'name,entityType,observations,createdAt,lastModified,tags,importance';

describe('IOManager CSV edge cases', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const read = async (text: string) => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('csv', text);
    return { result, graph: await ctx.storage.loadGraph() };
  };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-csv-edge-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('reads CR, LF and CRLF as line ends outside quotes', async () => {
    const rows = ['# memoryjs-csv v2', '# ENTITIES', HEADER, 'A,t,o1,,,,', 'B,t,o2,,,,', '', '# RELATIONS', 'from,to,relationType,createdAt,lastModified', 'A,B,r,,'];
    for (const eol of ['\r', '\n', '\r\n']) {
      const { result, graph } = await read(rows.join(eol) + eol);
      expect(result.errors, JSON.stringify(eol)).toEqual([]);
      expect(graph.entities.map(e => e.name), JSON.stringify(eol)).toEqual(['A', 'B']);
      expect(graph.relations, JSON.stringify(eol)).toHaveLength(1);
    }
  });

  it('reads a lone CR as data in a file that has LF line ends, as the released reader did', async () => {
    const { graph } = await read(['# ENTITIES', HEADER, 'A,t,one\rtwo,,,,'].join('\n') + '\n');
    expect(graph.entities[0].observations).toEqual(['one\rtwo']);
  });

  it('keeps a line break inside a quoted cell, CR and CRLF too', async () => {
    const { graph } = await read(`# memoryjs-csv v2\r# ENTITIES\r${HEADER}\rA,t,"one\rtwo\r\nthree",,,,\r`);
    expect(graph.entities[0].observations).toEqual(['one\rtwo\r\nthree']);
  });

  it('skips a repeated header row and reports a warning', async () => {
    const text = ['# memoryjs-csv v2', '# ENTITIES', HEADER, 'A,t,o,,,,', HEADER, 'B,t,o,,,,'].join('\n');
    const { result, graph } = await read(text);
    expect(graph.entities.map(e => e.name)).toEqual(['A', 'B']);
    expect(result.errors).toEqual([]);
    expect(result.warnings).toHaveLength(1);
    expect(result.warnings[0]).toMatch(/repeated header row/);
  });

  it('keeps leading and trailing white space of an observation, and quotes the cell', async () => {
    const graph: KnowledgeGraph = {
      entities: [{ name: 'E', entityType: 't', observations: [' lead', 'trail ', '  both  ', ' ', '\tTab\t', 'in ner'], tags: ['x'] }],
      relations: [],
    };
    for (const format of ['csv', 'graphml'] as const) {
      const text = fresh().ioManager.exportGraph(graph, format);
      const { result, graph: loaded } = await (async () => {
        const ctx = fresh();
        const r = await ctx.ioManager.importGraph(format, text);
        return { result: r, graph: await ctx.storage.loadGraph() };
      })();
      expect(result.errors, format).toEqual([]);
      expect(loaded.entities[0].observations, format).toEqual(graph.entities[0].observations);
    }
  });

  it('quotes a cell with edge white space, so the schema (which trims names and types) sees the whole cell', async () => {
    const graph: KnowledgeGraph = { entities: [{ name: ' # ENTITIES ', entityType: ' t ', observations: [] }], relations: [] };
    const text = fresh().ioManager.exportGraph(graph, 'csv');
    expect(text).toContain('" # ENTITIES "," t ",');
    const { result, graph: loaded } = await read(text);
    expect(result.errors).toEqual([]);
    expect(loaded.entities.map(e => [e.name, e.entityType])).toEqual([['# ENTITIES', 't']]);
  });

  it('mdCode writes an empty value as a code span that Markdown accepts', () => {
    expect(mdCode('')).toBe('` `');
    expect(mdCode('a')).toBe('`a`');
    expect(mdCode(' ')).toBe('` `');
  });
});
