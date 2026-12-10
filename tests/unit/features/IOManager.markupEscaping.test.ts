import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { IOManager } from '../../../src/features/IOManager.js';
import type { Entity, KnowledgeGraph, Relation } from '../../../src/types/index.js';

interface El { name: string; attrs: Record<string, string>; children: El[]; text: string }

function decodeEntities(s: string): string {
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(s)) throw new Error(`bad entity in: ${s}`);
  return s.replace(/&(amp|lt|gt|quot|apos);/g, (_m, n: string) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[n]!);
}

/** A strict reader for the XML constructs the exporters write. It throws on anything that is not well-formed. */
function parseXml(xml: string): El {
  const token = /<\?xml[^?]*\?>|<\/([A-Za-z_][\w:.-]*)\s*>|<([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*="[^"<]*")*)\s*(\/?)>|([^<]+)/y;
  const stack: El[] = [];
  let root: El | undefined;
  while (token.lastIndex < xml.length) {
    const at = token.lastIndex;
    const m = token.exec(xml);
    if (!m) throw new Error(`not well-formed at offset ${at}: ${JSON.stringify(xml.slice(at, at + 60))}`);
    if (m[1] !== undefined) {
      const open = stack.pop();
      if (!open || open.name !== m[1]) throw new Error(`mismatched </${m[1]}> at offset ${at}`);
    } else if (m[2] !== undefined) {
      const attrs: Record<string, string> = {};
      for (const a of m[3].matchAll(/([A-Za-z_][\w:.-]*)="([^"]*)"/g)) attrs[a[1]] = decodeEntities(a[2]);
      const el: El = { name: m[2], attrs, children: [], text: '' };
      if (stack.length > 0) stack[stack.length - 1].children.push(el);
      else if (root) throw new Error(`second root element <${m[2]}> at offset ${at}`);
      else root = el;
      if (m[4] !== '/') stack.push(el);
    } else if (m[5] !== undefined && stack.length > 0) {
      stack[stack.length - 1].text += decodeEntities(m[5]);
    } else if (m[5] !== undefined && m[5].trim() !== '') {
      throw new Error(`text outside the root at offset ${at}`);
    }
  }
  if (stack.length > 0 || !root) throw new Error('unclosed element or no root');
  return root;
}

const all = (el: El, name: string): El[] => el.children.filter(c => c.name === name);
const H = '<evil a="1">&amp;"\'</evil></data>';

describe('IOManager exports: hostile values stay data in every markup format', () => {
  let tmpDir: string;
  let io: IOManager;
  let ctx: ManagerContext;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-markup-'));
    ctx = new ManagerContext(path.join(tmpDir, 'memory.jsonl'));
    io = ctx.ioManager;
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const entity = (name: string): Entity => ({
    name,
    entityType: `type${H}`,
    observations: [`first${H}`, `second${H}`],
    createdAt: `created${H}`,
    lastModified: `modified${H}`,
    tags: [`tag${H}`, `tag2${H}`],
    importance: `imp${H}` as unknown as number,
  });
  const relation = (type: string): Relation => ({
    from: `n1${H}`, to: `n2${H}`, relationType: type, createdAt: `rcreated${H}`, lastModified: `rmodified${H}`,
  });
  const hostile = (type = `rel${H}`): KnowledgeGraph => ({ entities: [entity(`n1${H}`), entity(`n2${H}`)], relations: [relation(type)] });

  it('GraphML: every written value, the importance included, is escaped', () => {
    const root = parseXml(io.exportGraph(hostile(), 'graphml'));
    const graph = all(root, 'graph')[0];
    const nodes = all(graph, 'node');
    const edges = all(graph, 'edge');
    expect(nodes).toHaveLength(2);
    expect(edges).toHaveLength(1);
    const data = (el: El, key: string): string | undefined => all(el, 'data').find(d => d.attrs.key === key)?.text;
    expect(nodes[0].attrs.id).toBe(`n1${H}`);
    expect(data(nodes[0], 'd0')).toBe(`type${H}`);
    expect(data(nodes[0], 'd1')).toBe(`first${H}; second${H}`);
    expect(data(nodes[0], 'd2')).toBe(`created${H}`);
    expect(data(nodes[0], 'd3')).toBe(`modified${H}`);
    expect(data(nodes[0], 'd4')).toBe(`tag${H}; tag2${H}`);
    expect(data(nodes[0], 'd5')).toBe(`imp${H}`);
    expect(edges[0].attrs.source).toBe(`n1${H}`);
    expect(edges[0].attrs.target).toBe(`n2${H}`);
    expect(data(edges[0], 'e0')).toBe(`rel${H}`);
    expect(data(edges[0], 'e1')).toBe(`rcreated${H}`);
    expect(data(edges[0], 'e2')).toBe(`rmodified${H}`);
  });

  it('GraphML: a plain importance number keeps its bytes', () => {
    for (const value of [0, 7, 7.5, -1]) {
      const xml = io.exportGraph({ entities: [{ ...entity('n'), importance: value }], relations: [] }, 'graphml');
      expect(xml).toContain(`      <data key="d5">${value}</data>`);
    }
  });

  it('GraphML: a string importance can come from a hand-edited JSONL file and is escaped', async () => {
    const file = path.join(tmpDir, 'hand-edited.jsonl');
    fs.writeFileSync(file, JSON.stringify({ type: 'entity', name: 'n', entityType: 't', observations: [], importance: '<x>' }) + '\n');
    const other = new ManagerContext(file);
    const graph = await other.storage.loadGraph();
    expect(typeof graph.entities[0].importance).toBe('string');
    const xml = other.ioManager.exportGraph(graph, 'graphml');
    expect(xml).toContain('<data key="d5">&lt;x&gt;</data>');
    expect(() => parseXml(xml)).not.toThrow();
  });

  it('GEXF: every written value is escaped', () => {
    const root = parseXml(io.exportGraph(hostile(), 'gexf'));
    const graph = all(root, 'graph')[0];
    const nodes = all(all(graph, 'nodes')[0], 'node');
    const edges = all(all(graph, 'edges')[0], 'edge');
    expect(nodes).toHaveLength(2);
    expect(edges).toHaveLength(1);
    expect(nodes[0].attrs.id).toBe(`n1${H}`);
    expect(nodes[0].attrs.label).toBe(`n1${H}`);
    const values = all(all(nodes[0], 'attvalues')[0], 'attvalue').map(v => v.attrs.value);
    expect(values).toEqual([`type${H}`, `first${H}; second${H}`]);
    expect(edges[0].attrs.source).toBe(`n1${H}`);
    expect(edges[0].attrs.target).toBe(`n2${H}`);
    expect(edges[0].attrs.label).toBe(`rel${H}`);
  });

  it('RDF/XML: every written value is escaped, for a plain and for a reified relation type', () => {
    for (const type of ['works_on', `rel${H}`]) {
      const root = parseXml(io.exportGraph(hostile(type), 'rdf-xml'));
      const descriptions = all(root, 'rdf:Description');
      expect(descriptions).toHaveLength(type === 'works_on' ? 3 : 4);
      const first = descriptions[0];
      expect(first.attrs['rdf:about']).toBe(`urn:memoryjs:entity:${encodeURIComponent(`n1${H}`)}`);
      expect(all(first, 'rdf:type')[0].attrs['rdf:resource']).toBe(`urn:memoryjs:type:${encodeURIComponent(`type${H}`)}`);
      expect(all(first, 'rdfs:label')[0].text).toBe(`n1${H}`);
      expect(all(first, 'rdfs:comment').map(c => c.text)).toEqual([`first${H}`, `second${H}`]);
      expect(all(first, 'dcterms:subject').map(c => c.text)).toEqual([`tag${H}`, `tag2${H}`]);
    }
  });

  it('HTML page: names, types, observations, relation types and the title stay data', async () => {
    await ctx.entityManager.createEntities([
      { name: `n1${H}`, entityType: `type${H}`, observations: [`first${H}`], importance: 5 },
      { name: `n2${H}`, entityType: `type${H}`, observations: [`second${H}`], importance: 4 },
    ]);
    await ctx.relationManager.createRelations([{ from: `n1${H}`, to: `n2${H}`, relationType: `rel${H}` }]);
    const html = await io.visualizeGraph({ title: `title${H}` });
    expect(html).not.toContain('<evil');
    expect(html).not.toContain('</data>');
    const nodes = JSON.parse(/const nodes = (.*);\n/.exec(html)![1]) as Array<{ id: string; type: string; observationList: string[] }>;
    const links = JSON.parse(/const links = (.*);\n/.exec(html)![1]) as Array<{ source: string; target: string; type: string }>;
    expect(nodes.map(n => n.id).sort()).toEqual([`n1${H}`, `n2${H}`]);
    expect(nodes[0].type).toBe(`type${H}`);
    expect(links).toEqual([{ source: `n1${H}`, target: `n2${H}`, type: `rel${H}` }]);
    expect(html).toContain('<title>title&lt;evil a=&quot;1&quot;&gt;&amp;amp;&quot;&#39;&lt;/evil&gt;&lt;/data&gt;</title>');
  });
});
