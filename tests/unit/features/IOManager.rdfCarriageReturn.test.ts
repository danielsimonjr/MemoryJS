import { describe, it, expect } from 'vitest';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { parseXml, all } from './helpers/strictXml.js';

// An XML parser reads a raw carriage return (or a CRLF pair) in element text as a line feed. The RDF/XML writer writes
// a carriage return in text as a character reference, as the GraphML writer does, so a strict parser reads the text back.
describe('RDF/XML export: carriage returns in text', () => {
  const ctx = new ManagerContext(path.join(os.tmpdir(), 'mjs-rdf-cr-unused.jsonl'));
  const values: Array<[string, string]> = [
    ['a carriage return', 'a\rb'],
    ['a CRLF pair', 'a\r\nb'],
    ['a line feed and a tab', 'a\n\tb'],
    ['every white space class and markup', 'a\r\n\t<b>&"c\'\r'],
  ];

  it.each(values)('a strict parser reads %s in a label, a comment and a subject back unchanged', (_label, value) => {
    const xml = ctx.ioManager.exportGraph({
      entities: [{ name: value, entityType: 't', observations: [`o${value}`], tags: [`g${value}`] }],
      relations: [],
    }, 'rdf-xml');
    expect(xml).not.toContain('\r');
    const description = all(parseXml(xml), 'rdf:Description')[0];
    expect(all(description, 'rdfs:label')[0].text).toBe(value);
    expect(all(description, 'rdfs:comment')[0].text).toBe(`o${value}`);
    expect(all(description, 'dcterms:subject')[0].text).toBe(`g${value}`);
  });

  it('writes the carriage return as &#13; and keeps a line feed and a tab raw', () => {
    const xml = ctx.ioManager.exportGraph({ entities: [{ name: 'n', entityType: 't', observations: ['a\r\nb\tc'] }], relations: [] }, 'rdf-xml');
    expect(xml).toContain('<rdfs:comment>a&#13;\nb\tc</rdfs:comment>');
  });
});
