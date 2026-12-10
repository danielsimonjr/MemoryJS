import { describe, it, expect } from 'vitest';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { parseXml, all } from './helpers/strictXml.js';

// An XML parser replaces a raw tab, line feed or carriage return in an attribute value with a space, so the GEXF
// writer puts each of them in an attribute as a character reference.
describe('GEXF attribute values keep tabs and line breaks', () => {
  it('writes a character reference for each tab, LF and CR in an attribute value', () => {
    const ctx = new ManagerContext(path.join(os.tmpdir(), 'mjs-gexf-unused.jsonl'));
    const gexf = ctx.ioManager.exportGraph({
      entities: [{ name: 'A', entityType: 'a\tb', observations: ['line1\nline2\r\nline3'] }, { name: 'B\tC\nD', entityType: 't', observations: [] }],
      relations: [{ from: 'A', to: 'B\tC\nD', relationType: 'r\n1' }],
    }, 'gexf');
    expect(gexf).not.toMatch(/="[^"]*[\t\n\r][^"]*"/);
    expect(gexf).toContain('value="a&#9;b"');
    expect(gexf).toContain('value="line1&#10;line2&#13;&#10;line3"');
    expect(gexf).toContain('label="r&#10;1"');
    expect(gexf).toContain('<node id="B&#9;C&#10;D" label="B&#9;C&#10;D">');
    expect(gexf).toContain('target="B&#9;C&#10;D"');
    const graph = all(parseXml(gexf), 'graph')[0];
    expect(all(graph, 'nodes')).toHaveLength(1);
  });
});
