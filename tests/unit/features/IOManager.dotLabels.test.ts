import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { IOManager } from '../../../src/features/IOManager.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

/**
 * Decode a DOT quoted string the way Graphviz reads an escString label:
 * `\\` is a backslash, `\"` is a quote, and `\n` is a centred line break.
 */
function dotLabelLines(quoted: string): string[] {
  const inner = quoted.slice(1, -1);
  const lines: string[] = [''];
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch !== '\\') {
      lines[lines.length - 1] += ch;
      continue;
    }
    const next = inner[++i];
    if (next === 'n') lines.push('');
    else lines[lines.length - 1] += next;
  }
  return lines;
}

/** The quoted label text of the first node statement. */
function nodeLabel(dot: string): string {
  const match = /\[label=("(?:[^"\\]|\\.)*")\];/.exec(dot.split('\n').find(l => l.includes('[label=') && !l.includes('->')) ?? '');
  if (!match) throw new Error('no node label in: ' + dot);
  return match[1];
}

describe('IOManager DOT export: label line breaks', () => {
  let tmpDir: string;
  let io: IOManager;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-dot-'));
    io = new ManagerContext(path.join(tmpDir, 'memory.jsonl')).ioManager;
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const graphOf = (...entities: KnowledgeGraph['entities']): KnowledgeGraph => ({ entities, relations: [] });

  it('separates the label parts with a DOT line break, not a literal backslash and n', () => {
    const dot = io.exportGraph(graphOf({ name: 'a', entityType: 't', observations: [], tags: ['x'] }), 'dot');
    // One backslash before the "n": Graphviz reads it as a line break.
    expect(dot).toContain('[label="a\\nType: t\\nTags: x"];');
    expect(dot).not.toContain('a\\\\nType');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['a', 'Type: t', 'Tags: x']);
  });

  it('omits the tag line when the entity has no tags', () => {
    const dot = io.exportGraph(graphOf({ name: 'a', entityType: 't', observations: [] }), 'dot');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['a', 'Type: t']);
  });

  it('still escapes a backslash inside a name, so it shows as one backslash', () => {
    const dot = io.exportGraph(graphOf({ name: 'a\\b', entityType: 't', observations: [] }), 'dot');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['a\\b', 'Type: t']);
    expect(nodeLabel(dot)).toContain('a\\\\b');
  });

  it('keeps a literal backslash-n in a name as text and does not turn it into a line break', () => {
    const dot = io.exportGraph(graphOf({ name: 'a\\nb', entityType: 't', observations: [] }), 'dot');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['a\\nb', 'Type: t']);
  });

  it('escapes a quote in a name, a type and a tag', () => {
    const dot = io.exportGraph(graphOf({ name: 'q"1', entityType: 't"2', observations: [], tags: ['g"3'] }), 'dot');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['q"1', 'Type: t"2', 'Tags: g"3']);
  });

  it('turns a newline inside a name into a line break', () => {
    const dot = io.exportGraph(graphOf({ name: 'a\nb', entityType: 't', observations: [] }), 'dot');
    expect(dotLabelLines(nodeLabel(dot))).toEqual(['a', 'b', 'Type: t']);
  });

  it('keeps the node id and the edge label bytes', () => {
    const dot = io.exportGraph({
      entities: [{ name: 'A\\B', entityType: 't', observations: [] }, { name: 'C', entityType: 't', observations: [] }],
      relations: [{ from: 'A\\B', to: 'C', relationType: 'r"x' }],
    }, 'dot');
    expect(dot).toContain('"A\\\\B" [label=');
    expect(dot).toContain('"A\\\\B" -> "C" [label="r\\"x"];');
  });
});
