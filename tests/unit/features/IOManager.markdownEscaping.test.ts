import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { mdCode, mdText } from '../../../src/features/markdownText.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

// The rendered text of a Markdown line is its text with each backslash escape resolved.
const rendered = (text: string): string => text.replace(/\\([\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E])/g, '$1');
// What is left when each escaped pair is removed: nothing here may start Markdown structure.
const bare = (text: string): string => text.replace(/\\[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]/g, 'x');

const HOSTILE = [
  'a | b', 'use `code` here', '# heading', '## two', '<script>alert(1)</script>', '<img src=x onerror=alert(1)>',
  '[x](javascript:alert(1))', '![i](https://example.test/a.png)', '*bold* and _it_ and __strong__', '~~gone~~',
  '- item', '+ item', '> quote', '1. one', '2) two', '---', 'line1\nline2', 'a\r\nb', 'back\\slash\\*', '&lt;b&gt; &#60;',
  'trail #', 'trail ###', '```fence```', '| a | b |',
];

describe('Markdown export: every field is written as literal text', () => {
  let tmpDir: string;
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-md-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it.each(HOSTILE)('mdText(%j) starts no structure and renders as the same text', value => {
    const out = mdText(value);
    expect(out).not.toMatch(/[\r\n]/);
    const rest = bare(out);
    expect(rest).not.toMatch(/[`*[\]|~]/);
    expect(rest).not.toMatch(/<[A-Za-z/!?]/);
    expect(rest).not.toMatch(/&#?\w+;/);
    expect(rest).not.toMatch(/^[#>+-]/);
    expect(rest).not.toMatch(/^\d+[.)](\s|$)/);
    expect(rest).not.toMatch(/(^|\s)#+$/);
    expect(rendered(out)).toBe(value.replace(/\r\n|[\r\n]/g, ' ').replace(/^\s+/, ''));
  });

  it('keeps the bytes of clean text', () => {
    for (const clean of ['Alice', 'Software engineer', 'snake_case_name', 'a -> b', 'x < y and y > z', 'AT&T', 'C:\\temp\\file', 'issue #42', 'a-b', '3.5 stars']) {
      expect(mdText(clean)).toBe(clean);
    }
  });

  it('mdCode lengthens the fence around a backtick', () => {
    expect(mdCode('backend')).toBe('`backend`');
    expect(mdCode('a`b')).toBe('``a`b``');
    expect(mdCode('`x`')).toBe('`` `x` ``');
    expect(mdCode('a``b')).toBe('```a``b```');
    expect(mdCode('l1\nl2')).toBe('`l1 l2`');
  });

  it('writes a hostile graph without an extra line, heading, list item, or raw tag', () => {
    const hostile = '<script>alert(1)</script>\n# injected\n[x](javascript:alert(1)) `c` | * _';
    const graph: KnowledgeGraph = {
      entities: [
        { name: hostile, entityType: hostile, observations: [hostile, 'plain'], tags: [hostile, 'ok'], importance: 5 },
        { name: 'B', entityType: 't', observations: [] },
      ],
      relations: [{ from: hostile, to: 'B', relationType: hostile }],
    };
    const text = new ManagerContext(path.join(tmpDir, 'm.jsonl')).ioManager.exportGraph(graph, 'markdown');
    const lines = text.split('\n');
    expect(lines.filter(l => /^#{1,6} /.test(l))).toEqual(['# Knowledge Graph Export', '## Entities', expect.stringMatching(/^### /), '### B', '## Relations']);
    expect(lines.filter(l => /^- /.test(l)).length).toBe(5 + 1 + 1); // entity A: type, tags, importance, 2 observations; entity B: type; 1 relation
    const outsideTags = lines.filter(l => !l.startsWith('- **Tags:**')).join('\n');
    expect(bare(outsideTags)).not.toMatch(/<script|<img|\]\(/);
    // A tag is a code span, whose text no renderer reads as Markdown or HTML.
    expect(lines.find(l => l.startsWith('- **Tags:**'))).toBe('- **Tags:** ``' + hostile.replace(/\n/g, ' ') + '``, `ok`');
    expect(lines.some(l => l.startsWith('<'))).toBe(false);
    // The entity heading renders as the original name with each line break read as a space.
    const heading = lines.find(l => l.startsWith('### ') && l !== '### B') as string;
    expect(rendered(heading.slice(4))).toBe(hostile.replace(/\n/g, ' '));
  });

  it('keeps the bytes of a clean graph', () => {
    const graph: KnowledgeGraph = {
      entities: [{ name: 'Alice', entityType: 'person', observations: ['Likes tea'], tags: ['backend', 'senior'], importance: 8 }],
      relations: [{ from: 'Alice', to: 'Alice', relationType: 'knows' }],
    };
    const text = new ManagerContext(path.join(tmpDir, 'c.jsonl')).ioManager.exportGraph(graph, 'markdown');
    expect(text.split('\n').slice(8)).toEqual([
      '### Alice', '', '- **Type:** person', '- **Tags:** `backend`, `senior`', '- **Importance:** 8/10', '',
      '**Observations:**', '- Likes tea', '', '## Relations', '', '- **Alice** → *knows* → **Alice**', '',
    ]);
  });
});
