import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { IOManager } from '../../../src/features/IOManager.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';
import { parseXml, all } from './helpers/strictXml.js';

// XML 1.0 forbids U+0000 to U+0008, U+000B, U+000C, U+000E to U+001F, U+FFFE, U+FFFF and a lone surrogate,
// even as a character reference. The exports replace each of them with U+FFFD.
const FFFD = '\uFFFD';
const CLASSES: Array<[string, string]> = [
  ['U+0000', '\u0000'], ['U+0001', '\u0001'], ['U+0008', '\u0008'], ['U+000B', '\u000B'], ['U+000C', '\u000C'],
  ['U+000E', '\u000E'], ['U+001F', '\u001F'], ['U+FFFE', '\uFFFE'], ['U+FFFF', '\uFFFF'],
  ['a lone high surrogate', '\uD800'], ['a lone low surrogate', '\uDC00'],
];

describe('IOManager XML exports: characters that XML 1.0 forbids', () => {
  let tmpDir: string;
  let io: IOManager;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-xmlchars-'));
    io = new ManagerContext(path.join(tmpDir, 'memory.jsonl')).ioManager;
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const graphWith = (c: string): KnowledgeGraph => ({
    entities: [
      { name: `n${c}1`, entityType: `t${c}`, observations: [`o${c}`], tags: [`g${c}`], createdAt: `c${c}`, lastModified: `m${c}` },
      { name: `n2`, entityType: 't', observations: [] },
    ],
    relations: [{ from: `n${c}1`, to: 'n2', relationType: `r${c}`, createdAt: `rc${c}` }],
  });

  it.each(CLASSES)('GraphML: %s becomes U+FFFD and the document is well-formed', (_label, c) => {
    const graph = all(parseXml(io.exportGraph(graphWith(c), 'graphml')), 'graph')[0];
    const node = all(graph, 'node')[0];
    const data = (key: string) => all(node, 'data').find(d => d.attrs.key === key)?.text;
    expect(node.attrs.id).toBe(`n${FFFD}1`);
    expect(data('d0')).toBe(`t${FFFD}`);
    expect(data('d1')).toBe(`o${FFFD}`);
    expect(data('d4')).toBe(`g${FFFD}`);
    expect(all(all(graph, 'edge')[0], 'data').find(d => d.attrs.key === 'e0')?.text).toBe(`r${FFFD}`);
  });

  it.each(CLASSES)('GEXF: %s becomes U+FFFD and the document is well-formed', (_label, c) => {
    const graph = all(parseXml(io.exportGraph(graphWith(c), 'gexf')), 'graph')[0];
    const node = all(all(graph, 'nodes')[0], 'node')[0];
    expect(node.attrs.label).toBe(`n${FFFD}1`);
    expect(all(all(node, 'attvalues')[0], 'attvalue').map(v => v.attrs.value)).toEqual([`t${FFFD}`, `o${FFFD}`]);
    expect(all(all(graph, 'edges')[0], 'edge')[0].attrs.label).toBe(`r${FFFD}`);
  });

  it.each(CLASSES)('RDF/XML: %s becomes U+FFFD and the document is well-formed', (_label, c) => {
    const description = all(parseXml(io.exportGraph(graphWith(c), 'rdf-xml')), 'rdf:Description')[0];
    expect(all(description, 'rdfs:label')[0].text).toBe(`n${FFFD}1`);
    expect(all(description, 'rdfs:comment')[0].text).toBe(`o${FFFD}`);
    expect(all(description, 'dcterms:subject')[0].text).toBe(`g${FFFD}`);
  });

  it('keeps tab, line feed, carriage return, astral characters and U+FFFD as they are', () => {
    const text = 'a\tb\nc\rd \u{1F600} \uFFFD \u007F \u0085';
    const graph: KnowledgeGraph = { entities: [{ name: 'n', entityType: 't', observations: [text] }], relations: [] };
    const graphml = io.exportGraph(graph, 'graphml');
    // In element text a tab and a line feed stay raw; a carriage return is a character reference, because an XML parser reads a raw one as a line feed.
    expect(graphml).toContain(`<data key="d1">${text.replace('\r', '&#13;')}</data>`);
    expect(io.exportGraph(graph, 'rdf-xml')).toContain(`<rdfs:comment>${text.replace('\r', '&#13;')}</rdfs:comment>`);
    // In an attribute value the GEXF writer puts tab, LF and CR as character references (an XML parser turns them into spaces).
    expect(io.exportGraph(graph, 'gexf')).toContain(`value="${text.replace('\t', '&#9;').replace('\n', '&#10;').replace('\r', '&#13;')}"`);
  });

  it('exports a lone surrogate in a name as Turtle and JSON-LD without a URIError', () => {
    const graph = graphWith('\uD800');
    expect(() => io.exportGraph(graph, 'turtle')).not.toThrow();
    expect(() => io.exportGraph(graph, 'json-ld')).not.toThrow();
  });
});
