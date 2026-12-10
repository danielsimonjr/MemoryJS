import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { IOManager, type ExportFormat } from '../../../src/features/IOManager.js';
import type { Entity, KnowledgeGraph, Relation } from '../../../src/types/index.js';

// A call that spreads an array into its arguments fails with a RangeError above a limit of the engine.
// Node 26 (V8) allows about 125,000 arguments, and the GEXF export spread six lines per entity.
// 200,000 is well above the limit of any current engine.
const BIG = 200_000;

const count = (haystack: string, needle: string): number => {
  let n = 0;
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, at + needle.length)) n++;
  return n;
};

describe('IOManager: a graph above the argument limit of the engine', () => {
  let tmpDir: string;
  let ctx: ManagerContext;
  let graph: KnowledgeGraph;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-large-'));
    ctx = new ManagerContext(path.join(tmpDir, 'memory.jsonl'));
    const entities: Entity[] = [];
    const relations: Relation[] = [];
    for (let i = 0; i < BIG; i++) {
      entities.push({ name: `n${i}`, entityType: 't', observations: [`o${i}`] });
      relations.push({ from: `n${i}`, to: `n${(i + 1) % BIG}`, relationType: 'next' });
    }
    graph = { entities, relations };
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('exports 200,000 nodes and 200,000 edges as GEXF', () => {
    const xml = ctx.ioManager.exportGraph(graph, 'gexf');
    expect(count(xml, '<node id="')).toBe(BIG);
    expect(count(xml, '<edge id="')).toBe(BIG);
    const lines = xml.split('\n');
    // 10 head lines, "<nodes>", six lines per node, "</nodes>", "<edges>", one line per edge, 3 tail lines.
    expect(lines).toHaveLength(10 + 1 + 6 * BIG + 1 + 1 + BIG + 3);
    expect(lines.slice(10, 19)).toEqual([
      '    <nodes>',
      '      <node id="n0" label="n0">',
      '        <attvalues>',
      '          <attvalue for="0" value="t"/>',
      '          <attvalue for="1" value="o0"/>',
      '        </attvalues>',
      '      </node>',
      '      <node id="n1" label="n1">',
      '        <attvalues>',
    ]);
    expect(lines[10 + 1 + 6 * BIG]).toBe('    </nodes>');
    expect(lines[10 + 1 + 6 * BIG + 1]).toBe('    <edges>');
    expect(lines[10 + 1 + 6 * BIG + 2]).toBe('      <edge id="0" source="n0" target="n1" label="next"/>');
    expect(lines.slice(-3)).toEqual(['    </edges>', '  </graph>', '</gexf>']);
  }, 300_000);

  it.each<ExportFormat>(['json', 'csv', 'graphml', 'dot', 'markdown', 'mermaid', 'turtle', 'rdf-xml', 'json-ld'])(
    'exports 200,000 nodes and 200,000 edges as %s',
    format => {
      const text = ctx.ioManager.exportGraph(graph, format);
      expect(text).toContain('n199999');
    },
    300_000,
  );

  it('ingests 200,000 chunks and passes all their relations to the validator', async () => {
    let produced = 0;
    const io = new IOManager(ctx.storage, {
      entityManager: { createEntities: async (entities: Entity[]) => entities } as never,
      relationManager: { createRelations: async (relations: Relation[]) => relations } as never,
    });
    const messages = Array.from({ length: BIG }, (_v, i) => ({ role: 'user' as const, content: `message ${i}` }));
    const result = await io.ingest({ messages, source: 'big' }, {
      chunkBy: 'paragraph',
      mode: 'accurate',
      validate: async p => {
        produced = p.relations.length;
        return { valid: true };
      },
    });
    expect(result.entitiesCreated).toBe(BIG);
    expect(produced).toBe(BIG);
  }, 300_000);
});
