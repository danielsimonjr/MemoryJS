import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

// The flowchart grammar reads these words as a keyword where a node id stands. The same graph, written before the
// fix, was refused by the Mermaid parser at the first `end`.
const KEYWORDS = ['end', 'End', 'END', 'graph', 'subgraph', 'flowchart', 'class', 'classDef', 'click', 'style', 'linkStyle', 'default', 'direction'];
const NASTY = 'say "hi"\nline two # hash; semi `tick` [sq] (rd) {cb} <b>x</b> & amp';

describe('Mermaid export: node ids and labels that the grammar can misread', () => {
  let tmpDir: string;
  let counter = 0;
  const mermaid = (graph: KnowledgeGraph): string =>
    new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`)).ioManager.exportGraph(graph, 'mermaid');

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-mermaid-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const nodeLines = (text: string): string[] => text.split('\n').filter(l => /^ {2}\S+\["/.test(l));
  const edgeLines = (text: string): string[] => text.split('\n').filter(l => / -->/.test(l));
  const idOf = (line: string): string => /^ {2}(\S+)\[/.exec(line)?.[1] ?? '';

  it.each(KEYWORDS)('gives the entity "%s" an id that is not a keyword', name => {
    const text = mermaid({ entities: [{ name, entityType: 't', observations: [] }, { name: 'B', entityType: 't', observations: [] }], relations: [{ from: name, to: 'B', relationType: 'r' }] });
    const [first] = nodeLines(text);
    expect(idOf(first)).toBe(`n_${name}`);
    expect(edgeLines(text)).toEqual([`  n_${name} -->|"r"| B`]);
  });

  it('gives an entity whose name starts with a digit an id that does not', () => {
    const text = mermaid({ entities: [{ name: '1abc', entityType: 't', observations: [] }], relations: [] });
    expect(idOf(nodeLines(text)[0])).toBe('n_1abc');
  });

  it('keeps the ids of names that are not fragile, among them "o" and "x" words and a keyword prefix', () => {
    const names = ['Alice', 'oval', 'xray', 'endpoint', 'classic', 'a-b'];
    const text = mermaid({ entities: names.map(name => ({ name, entityType: 't', observations: [] })), relations: [] });
    expect(nodeLines(text).map(idOf)).toEqual(['Alice', 'oval', 'xray', 'endpoint', 'classic', 'a_b']);
  });

  it('keeps every id unique when a prefixed id is also a name', () => {
    const names = ['end', 'n_end', 'End', 'n_end_2'];
    const text = mermaid({ entities: names.map(name => ({ name, entityType: 't', observations: [] })), relations: [] });
    const ids = nodeLines(text).map(idOf);
    expect(new Set(ids).size).toBe(names.length);
    expect(ids.slice(0, 2)).not.toContain('end');
    expect(ids[1]).toBe('n_end');
  });

  it('writes a label with no character that the grammar can misread, and each line break as <br/>', () => {
    const text = mermaid({
      entities: [{ name: 'A', entityType: NASTY, observations: [] }, { name: 'B', entityType: 't', observations: [] }],
      relations: [{ from: 'A', to: 'B', relationType: NASTY }],
    });
    const labels = [/\["(.*)"\]$/.exec(nodeLines(text)[0])?.[1], /-->\|"(.*)"\|/.exec(edgeLines(text)[0])?.[1]] as string[];
    for (const label of labels) {
      expect(label).toBeDefined();
      const bare = label.replace(/<br\/>/g, '').replace(/#(?:[a-z]+|\d+);/g, '');
      expect(bare).not.toMatch(/["#&;`[\](){}<>\r\n]/);
    }
    expect(labels[1]).toBe('say #quot;hi#quot;<br/>line two #35; hash#59; semi #96;tick#96; #91;sq#93; #40;rd#41; #123;cb#125; #lt;b#gt;x#lt;/b#gt; #amp; amp');
    expect(text).not.toMatch(/\n[^\n]*"[^\n]*\n[^ \n]/); // no label breaks a line
  });

  it('writes an edge without a label for an empty relation type', () => {
    const text = mermaid({
      entities: [{ name: 'A', entityType: 't', observations: [] }, { name: 'oval', entityType: 't', observations: [] }],
      relations: [{ from: 'A', to: 'oval', relationType: '' }],
    });
    expect(edgeLines(text)).toEqual(['  A --> oval']);
  });

  it('keeps the bytes of a clean graph', () => {
    const text = mermaid({
      entities: [{ name: 'Alice', entityType: 'person', observations: [], tags: ['a'], importance: 5 }, { name: 'Bob', entityType: 'person', observations: [] }],
      relations: [{ from: 'Alice', to: 'Bob', relationType: 'knows' }],
    });
    expect(text).toContain('  Alice["Alice<br/>Type: person');
    expect(edgeLines(text)).toEqual(['  Alice -->|"knows"| Bob']);
  });
});
