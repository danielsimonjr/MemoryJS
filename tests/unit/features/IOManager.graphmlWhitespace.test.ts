import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity, KnowledgeGraph } from '../../../src/types/index.js';
import { parseXml, all, type El } from './helpers/strictXml.js';

// An XML parser turns a raw tab, line feed or carriage return in an attribute value into a space, and a raw carriage
// return in element text into a line feed. The GraphML writer writes each of them as a character reference, and the
// reader decodes numeric character references in one pass, so a name or a value comes back as it went out.
const VALUES: Array<[string, string]> = [
  ['a tab', 'a\tb'],
  ['a line feed', 'a\nb'],
  ['a carriage return', 'a\rb'],
  ['a CRLF pair', 'a\r\nb'],
  ['every white space class', 'a\t\n\r b'],
  ['two spaces', 'a  b'],
  ['an ampersand', 'a&b'],
  ['a less-than sign', 'a<b'],
  ['a double quote', 'a"b'],
  ['an apostrophe', "a'b"],
  ['a literal &#10;', 'a&#10;b'],
  ['a literal &amp;#10;', 'a&amp;#10;b'],
  ['a literal &#x41;', 'a&#x41;b'],
  ['markup, quotes and white space', 'a\t<b c="d">&e\n&#9;\rf'],
];

describe('IOManager GraphML: white space and character references', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-graphml-ws-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // The timestamp fields hold the value too, for the strict parser; an import needs real timestamps, so it leaves them out.
  const graphWith = (name: string, stamps = true): KnowledgeGraph => ({
    entities: [
      { name, entityType: `t${name}`, observations: [`o${name}`], ...(stamps ? { createdAt: `c${name}` } : {}) },
      { name: 'other', entityType: 't', observations: [] },
    ],
    relations: [
      { from: name, to: 'other', relationType: `r${name}`, ...(stamps ? { createdAt: `rc${name}` } : {}) },
      { from: 'other', to: name, relationType: 'back' },
    ],
  });

  it.each(VALUES)('a strict XML parser reads %s in a name and in the text values back unchanged', (_label, value) => {
    const xml = fresh().ioManager.exportGraph(graphWith(value), 'graphml');
    const graph = all(parseXml(xml), 'graph')[0];
    const node = all(graph, 'node')[0];
    expect(node.attrs.id).toBe(value);
    const text = (el: El, key: string) => all(el, 'data').find(d => d.attrs.key === key)?.text;
    expect(text(node, 'd0')).toBe(`t${value}`);
    expect(text(node, 'd2')).toBe(`c${value}`);
    const [out, back] = all(graph, 'edge');
    expect([out.attrs.source, out.attrs.target]).toEqual([value, 'other']);
    expect([back.attrs.source, back.attrs.target]).toEqual(['other', value]);
    expect(text(out, 'e0')).toBe(`r${value}`);
    expect(text(out, 'e1')).toBe(`rc${value}`);
  });

  it('a strict XML parser keeps the observation text with a carriage return', () => {
    const observation = 'line1\r\nline2\rline3\nline4\ttab';
    const xml = fresh().ioManager.exportGraph({ entities: [{ name: 'n', entityType: 't', observations: [observation] }], relations: [] }, 'graphml');
    expect(xml).not.toContain('\r');
    const node = all(all(parseXml(xml), 'graph')[0], 'node')[0];
    expect(all(node, 'data').find(d => d.attrs.key === 'd1')?.text).toBe(observation);
  });

  it('writes no raw tab, line feed or carriage return inside an attribute value', () => {
    const xml = fresh().ioManager.exportGraph(graphWith('a\tb\nc\rd'), 'graphml');
    expect(xml).not.toMatch(/="[^"]*[\t\n\r][^"]*"/);
    expect(xml).toContain('<node id="a&#9;b&#10;c&#13;d">');
    expect(xml).toContain('source="a&#9;b&#10;c&#13;d" target="other"');
    expect(xml).toContain('source="other" target="a&#9;b&#10;c&#13;d"');
  });

  it('keeps leading and trailing white space of an id for a strict XML parser', () => {
    const name = ' \ta b\n ';
    const xml = fresh().ioManager.exportGraph({ entities: [{ name, entityType: 't', observations: [] }], relations: [] }, 'graphml');
    expect(all(all(parseXml(xml), 'graph')[0], 'node')[0].attrs.id).toBe(name);
  });

  it.each(VALUES)('importGraph reads %s back from the export of the same file', async (_label, value) => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('graphml', ctx.ioManager.exportGraph(graphWith(value, false), 'graphml'));
    expect(result.errors).toEqual([]);
    const stored = await ctx.storage.loadGraph();
    const byName = new Map<string, Entity>(stored.entities.map(e => [e.name, e]));
    // The create schema trims a name, so a value with white space at its edges is compared trimmed.
    const name = value.trim();
    expect([...byName.keys()].sort()).toEqual([name, 'other'].sort());
    expect(byName.get(name)!.entityType).toBe(`t${value}`.trim());
    expect(byName.get(name)!.observations).toEqual([`o${value}`]);
    expect(stored.relations.map(r => [r.from, r.to, r.relationType]).sort()).toEqual([
      ['other', name, 'back'], [name, 'other', `r${value}`.trim()],
    ].sort());
  });

  it('importGraph trims white space at the edges of a name, as every import format does', async () => {
    const ctx = fresh();
    const xml = ctx.ioManager.exportGraph({
      entities: [{ name: ' \ta\tb\n ', entityType: 't', observations: [] }, { name: 'x', entityType: 't', observations: [] }],
      relations: [{ from: ' \ta\tb\n ', to: 'x', relationType: 'r' }],
    }, 'graphml');
    const result = await ctx.ioManager.importGraph('graphml', xml);
    expect(result.errors).toEqual([]);
    const stored = await ctx.storage.loadGraph();
    expect(stored.entities.map(e => e.name).sort()).toEqual(['a\tb', 'x']);
    expect(stored.relations).toHaveLength(1);
    expect(stored.relations[0].from).toBe('a\tb');
  });

  describe('reading character references', () => {
    const doc = (body: string, marked = false): string => [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<graphml xmlns="http://graphml.graphdrawing.org/xmlns">',
      '  <key id="d0" for="node" attr.name="entityType" attr.type="string"/>',
      '  <key id="d1" for="node" attr.name="observations" attr.type="string"/>',
      '  <key id="e0" for="edge" attr.name="relationType" attr.type="string"/>',
      ...(marked ? ['  <key id="g0" for="graph" attr.name="memoryjs_format" attr.type="int"/>'] : []),
      '  <graph id="G" edgedefault="directed">',
      ...(marked ? ['    <data key="g0">2</data>'] : []),
      body,
      '  </graph>',
      '</graphml>',
    ].join('\n');

    const read = async (xml: string): Promise<{ entities: Entity[]; relations: KnowledgeGraph['relations']; errors: string[] }> => {
      const ctx = fresh();
      const result = await ctx.ioManager.importGraph('graphml', xml);
      const stored = await ctx.storage.loadGraph();
      return { entities: stored.entities, relations: stored.relations, errors: result.errors };
    };

    it.each([false, true])('decodes decimal and hexadecimal references in ids, endpoints and text (marker: %s)', async (marked) => {
      const { entities, relations, errors } = await read(doc([
        '    <node id="a&#9;b&#x0A;c&#13;d&#x1F600;"><data key="d0">t&#65;&#x42;</data><data key="d1">o&#10;1</data></node>',
        '    <node id="z"><data key="d0">t</data></node>',
        '    <edge id="e0" source="a&#9;b&#x0A;c&#13;d&#x1F600;" target="z"><data key="e0">r&#x9;1</data></edge>',
      ].join('\n'), marked));
      expect(errors).toEqual([]);
      expect(entities.map(e => e.name).sort()).toEqual(['a\tb\nc\rd\u{1F600}', 'z']);
      const first = entities.find(e => e.name !== 'z')!;
      expect(first.entityType).toBe('tAB');
      expect(first.observations).toEqual(['o\n1']);
      expect(relations.map(r => [r.from, r.to, r.relationType])).toEqual([['a\tb\nc\rd\u{1F600}', 'z', 'r\t1']]);
    });

    it('decodes in one pass: an escaped ampersand in front of a reference stays text', async () => {
      const { entities, errors } = await read(doc(
        '    <node id="a&amp;#10;b&amp;amp;c&amp;#x41;&#38;#10;"><data key="d0">t&amp;#9;</data></node>',
      ));
      expect(errors).toEqual([]);
      expect(entities[0].name).toBe('a&#10;b&amp;c&#x41;&#10;');
      expect(entities[0].entityType).toBe('t&#9;');
    });

    it('reads a reference to a character that XML 1.0 forbids, or to a value outside Unicode, as the text of the reference', async () => {
      const refs = ['&#0;', '&#1;', '&#xB;', '&#xD800;', '&#xDFFF;', '&#xFFFE;', '&#xFFFF;', '&#x110000;', '&#99999999999999999999;'];
      const { entities, errors } = await read(doc(
        refs.map((ref, i) => `    <node id="n${i}${ref}"><data key="d0">t${ref}</data></node>`).join('\n'),
      ));
      expect(errors).toEqual([]);
      expect(entities.map(e => e.name)).toEqual(refs.map((ref, i) => `n${i}${ref}`));
      expect(entities.map(e => e.entityType)).toEqual(refs.map(ref => `t${ref}`));
    });

    it('reads a file that holds only named entities as before', async () => {
      const { entities, relations, errors } = await read(doc([
        '    <node id="A&amp;B &lt;x&gt; &quot;q&quot; &apos;s&apos; &amp;lt;"><data key="d0">t&amp;amp;</data></node>',
        '    <node id="z"><data key="d0">t</data></node>',
        '    <edge id="e0" source="A&amp;B &lt;x&gt; &quot;q&quot; &apos;s&apos; &amp;lt;" target="z"><data key="e0">r</data></edge>',
      ].join('\n')));
      expect(errors).toEqual([]);
      expect(entities[0].name).toBe('A&B <x> "q" \'s\' &lt;');
      expect(entities[0].entityType).toBe('t&amp;');
      expect(relations[0].from).toBe(entities[0].name);
    });
  });
});
