import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { IOManager } from '../../../src/features/IOManager.js';
import type { Entity, KnowledgeGraph } from '../../../src/types/index.js';

const ent = (name: string): Entity => ({ name, entityType: 't', observations: [] });

/** Node ids in the order of the entities, and the edges as [fromId, type, toId]. */
function mermaidNodes(text: string): { ids: string[]; labels: string[]; edges: Array<[string, string, string]> } {
  const ids: string[] = [];
  const labels: string[] = [];
  const edges: Array<[string, string, string]> = [];
  for (const line of text.split('\n')) {
    const node = /^ {2}(\S*)\["(.*)"\]$/.exec(line);
    const edge = /^ {2}(\S+) -->\|"(.*)"\| (\S+)$/.exec(line);
    if (node) { ids.push(node[1]); labels.push(node[2].split('<br/>')[0]); }
    else if (edge) edges.push([edge[1], edge[2], edge[3]]);
  }
  return { ids, labels, edges };
}

describe('IOManager Mermaid export: node ids', () => {
  let tmpDir: string;
  let io: IOManager;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-ids-'));
    io = new ManagerContext(path.join(tmpDir, 'memory.jsonl')).ioManager;
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const render = (names: string[], relations: Array<[string, string]> = []): ReturnType<typeof mermaidNodes> => {
    const graph: KnowledgeGraph = {
      entities: names.map(ent),
      relations: relations.map(([from, to]) => ({ from, to, relationType: 'r' })),
    };
    return mermaidNodes(io.exportGraph(graph, 'mermaid'));
  };

  it('keeps the ids of a graph without a collision', () => {
    const out = io.exportGraph({
      entities: [ent('Alice'), ent('Bob Smith')],
      relations: [{ from: 'Alice', to: 'Bob Smith', relationType: 'knows' }],
    }, 'mermaid');
    expect(out).toBe([
      'graph LR',
      '  %% Knowledge Graph',
      '',
      '  Alice["Alice<br/>Type: t"]',
      '  Bob_Smith["Bob Smith<br/>Type: t"]',
      '',
      '  Alice -->|"knows"| Bob_Smith',
    ].join('\n'));
  });

  it('(a) gives two entities of one name two ids; an edge refers to the first of them', () => {
    const { ids, edges } = render(['X', 'X', 'Y'], [['X', 'Y']]);
    expect(ids).toEqual(['X', 'X_2', 'Y']);
    expect(edges).toEqual([['X', 'r', 'Y']]);
  });

  it('(b) gives names with the same sanitised form different ids, and each edge keeps its endpoints', () => {
    const { ids, edges } = render(['a b', 'a_b', 'a-b'], [['a b', 'a-b'], ['a_b', 'a b']]);
    expect(ids).toEqual(['a_b', 'a_b_2', 'a_b_3']);
    expect(edges).toEqual([['a_b', 'r', 'a_b_3'], ['a_b_2', 'r', 'a_b']]);
  });

  it('(c) gives a name that sanitises to nothing a usable id, and keeps its edges', () => {
    const { ids, edges } = render(['', 'Z'], [['', 'Z'], ['Z', '']]);
    expect(ids.every(id => /^[A-Za-z0-9_]+$/.test(id))).toBe(true);
    expect(new Set(ids).size).toBe(2);
    expect(edges).toEqual([[ids[0], 'r', ids[1]], [ids[1], 'r', ids[0]]]);
  });

  it('(c) does not let the id of an empty name take the id of a later entity', () => {
    const { ids } = render(['', 'node']);
    expect(new Set(ids).size).toBe(2);
    expect(ids[1]).toBe('node');
  });

  it('(d) never gives a generated suffix id to an entity that owns that name', () => {
    for (const names of [['X', 'X', 'X_2'], ['X_2', 'X', 'X'], ['X', 'X_2', 'X'], ['X_2', 'X_2', 'X', 'X']]) {
      const { ids } = render(names);
      expect(new Set(ids).size).toBe(names.length);
      // The first entity of each name keeps its own sanitised name as the id.
      names.forEach((name, i) => {
        if (names.indexOf(name) === i) expect(ids[i]).toBe(name);
      });
    }
    expect(render(['X', 'X', 'X_2']).ids).toEqual(['X', 'X_3', 'X_2']);
  });

  it('draws one node for every entity and every edge to a known entity', () => {
    const names = ['a b', 'a_b', 'a-b', 'a b', '', '!!', '??'];
    const { ids, edges } = render(names, [['a b', '!!'], ['??', 'a-b'], ['a_b', 'missing']]);
    expect(ids).toHaveLength(names.length);
    expect(new Set(ids).size).toBe(names.length);
    // '!!' and '??' both sanitise to '__'; the edge to an unknown entity is not drawn.
    expect(edges).toEqual([[ids[0], 'r', ids[5]], [ids[6], 'r', ids[2]]]);
  });

  it('is stable: the same graph gives the same text twice', () => {
    const names = ['a b', 'a_b', 'a-b', 'a b', ''];
    expect(render(names)).toEqual(render(names));
  });
});

describe('IOManager exports that name a node by its escaped name: distinct names stay distinct nodes', () => {
  let tmpDir: string;
  let io: IOManager;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-ids2-'));
    io = new ManagerContext(path.join(tmpDir, 'memory.jsonl')).ioManager;
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const graph: KnowledgeGraph = {
    entities: ['a b', 'a_b', 'a-b', 'X', 'X_2'].map(ent),
    relations: [{ from: 'a b', to: 'a-b', relationType: 'r' }],
  };

  it('DOT, GraphML and GEXF use one distinct id for each name', () => {
    const dot = io.exportGraph(graph, 'dot');
    for (const name of ['a b', 'a_b', 'a-b', 'X', 'X_2']) expect(dot).toContain(`  "${name}" [label=`);
    expect(dot).toContain('"a b" -> "a-b"');
    const graphml = io.exportGraph(graph, 'graphml');
    expect([...graphml.matchAll(/<node id="([^"]*)"/g)].map(m => m[1])).toEqual(['a b', 'a_b', 'a-b', 'X', 'X_2']);
    expect(graphml).toContain('source="a b" target="a-b"');
    const gexf = io.exportGraph(graph, 'gexf');
    expect([...gexf.matchAll(/<node id="([^"]*)"/g)].map(m => m[1])).toEqual(['a b', 'a_b', 'a-b', 'X', 'X_2']);
    expect(gexf).toContain('source="a b" target="a-b"');
  });

  it('the HTML page uses the name as the node id', async () => {
    const ctx = new ManagerContext(path.join(tmpDir, 'html.jsonl'));
    await ctx.entityManager.createEntities(graph.entities.map(e => ({ ...e })));
    const html = await ctx.ioManager.visualizeGraph();
    const nodes = JSON.parse(/const nodes = (.*);\n/.exec(html)![1]) as Array<{ id: string }>;
    expect(nodes.map(n => n.id).sort()).toEqual(['X', 'X_2', 'a b', 'a-b', 'a_b']);
  });
});
