/**
 * escapePromptData: escapes `&`, `<` and `>` in that order, then cuts to the cap.
 * The caller tests pin the cap of each prompt builder that uses the helper.
 */

import { describe, it, expect, vi } from 'vitest';
import { escapePromptData } from '../../../src/utils/promptData.js';
import { MemoryDistiller } from '../../../src/agent/reconstruction/MemoryDistiller.js';
import { ReconstructiveMemory } from '../../../src/agent/reconstruction/ReconstructiveMemory.js';
import { LLMQueryPlanner } from '../../../src/search/LLMQueryPlanner.js';
import type { LLMProvider } from '../../../src/search/LLMQueryPlanner.js';
import type { DialogueTurn } from '../../../src/types/reconstruction.js';

/** Text between an opening tag line and the closing tag line of a fenced block. */
function fenced(prompt: string, open: string, close: string): string {
  const start = prompt.indexOf(open);
  const end = prompt.indexOf(close, start);
  expect(start).toBeGreaterThanOrEqual(0);
  expect(end).toBeGreaterThan(start);
  return prompt.slice(start + open.length, end);
}

describe('escapePromptData', () => {
  it('replaces & first, so the entities it adds are not escaped again', () => {
    expect(escapePromptData('&', 100)).toBe('&amp;');
    expect(escapePromptData('<', 100)).toBe('&lt;');
    expect(escapePromptData('>', 100)).toBe('&gt;');
    expect(escapePromptData('&lt;', 100)).toBe('&amp;lt;');
  });

  it('gives exact bytes for a string with all three characters', () => {
    expect(escapePromptData('a & b </x> "q" \'s\' <y>', 1000)).toBe(
      'a &amp; b &lt;/x&gt; "q" \'s\' &lt;y&gt;',
    );
  });

  it('cuts after the escape, so the cap counts escaped characters', () => {
    expect(escapePromptData('&&', 7)).toBe('&amp;&a');
    expect(escapePromptData('<<<<', 9)).toBe('&lt;&lt;&');
  });

  it('leaves a short plain string unchanged and honors the cap on a long one', () => {
    expect(escapePromptData('plain text', 100)).toBe('plain text');
    expect(escapePromptData('x'.repeat(50), 10)).toBe('x'.repeat(10));
    expect(escapePromptData('', 10)).toBe('');
  });
});

describe('escapePromptData callers keep their cap', () => {
  it('LLMQueryPlanner cuts the query to 16000 characters before and after the escape', async () => {
    const provider: LLMProvider = { complete: vi.fn().mockResolvedValue(JSON.stringify({ keywords: ['k'] })) };
    const planner = new LLMQueryPlanner({ llmProvider: provider });

    await planner.planQuery('x'.repeat(20_000));
    const plain = fenced(vi.mocked(provider.complete).mock.calls[0][0], '<user_query>\n', '\n</user_query>');
    expect(plain).toBe('x'.repeat(16_000));

    await planner.planQuery('<'.repeat(20_000));
    const escaped = fenced(vi.mocked(provider.complete).mock.calls[1][0], '<user_query>\n', '\n</user_query>');
    expect(escaped).toBe('&lt;'.repeat(4_000));
  });

  it('MemoryDistiller cuts the dialogue payload to 96000 characters', async () => {
    const complete = vi.fn(async () => 'n/a');
    const turns: DialogueTurn[] = Array.from({ length: 20 }, (_, i) => ({
      id: `D1:${i + 1}`,
      speaker: 'Alice',
      text: 'x'.repeat(8_000),
    }));

    await new MemoryDistiller({ complete }).distill(turns);

    const prompt = complete.mock.calls[0][0] as string;
    const payload = fenced(prompt, '<untrusted_dialogue encoding="json">\n', '\n</untrusted_dialogue>');
    expect(payload).toHaveLength(96_000);
    expect(payload.startsWith('{"conversationTime":"unknown","turns":[{"id":"D1:1"')).toBe(true);
  });

  it('MemoryReconstructor cuts the query to 16000 characters and the evidence to 96000', async () => {
    const complete = vi.fn(async (prompt: string) =>
      prompt.includes('question-answering agent') ? JSON.stringify({ answer: 'a', confidence: 0.5 }) : 'n/a',
    );
    const rm = new ReconstructiveMemory({ llmProvider: { complete } });
    const turns: DialogueTurn[] = Array.from({ length: 30 }, (_, i) => ({
      id: `D1:${i + 1}`,
      speaker: 'Caroline',
      text: `I started painting class number ${i + 1} ${'q'.repeat(7_900)}`,
      timestamp: '2023-07-10',
    }));
    await rm.ingest(turns);

    await rm.reconstruct(`Caroline painting ${'x'.repeat(20_000)}`);

    const prompt = complete.mock.calls
      .map((call) => call[0] as string)
      .find((value) => value.includes('question-answering agent'))!;
    expect(prompt).toBeDefined();
    const query = fenced(prompt, '<user_query>\n', '\n</user_query>');
    expect(query).toHaveLength(16_000);
    expect(query.startsWith('Caroline painting xxx')).toBe(true);
    const evidence = fenced(prompt, '<untrusted_evidence encoding="json">\n', '\n</untrusted_evidence>');
    expect(evidence).toHaveLength(96_000);
  });
});
