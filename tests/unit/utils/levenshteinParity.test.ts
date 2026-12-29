import { describe, expect, it, vi } from 'vitest';
import { levenshteinDistance } from '../../../src/utils/searchAlgorithms.js';

// Unbounded Wagner–Fischer over UTF-16 code units, independent of dispatch and cutoffs.
function reference(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(above + 1, row[j - 1] + 1, diagonal + Number(a[i - 1] !== b[j - 1]));
      diagonal = above;
    }
  }
  return row[b.length];
}

function checkPair(a: string, b: string): void {
  const distance = reference(a, b);
  for (const limit of [7, 8, 8.5, Math.max(0, distance - 2), distance, Infinity]) {
    const expected = Math.min(distance, Math.floor(limit) + 1);
    expect(levenshteinDistance(a, b, limit)).toBe(expected);
    expect(levenshteinDistance(b, a, limit)).toBe(expected);
  }
}

describe('Levenshtein fast path parity', () => {
  it.each([15, 16, 17, 31, 32, 33, 63, 64, 65])('handles patterns of %i code units', length => {
    const pattern = 'a\u0000\uffff😃\ud800x\udc00'.repeat(9).slice(0, length);
    checkPair(pattern, 'z' + pattern.slice(1, -1) + 'y');
    checkPair(pattern, pattern.slice(3) + 'abcde');
    checkPair(pattern, 'q'.repeat(8) + pattern.slice(8));
  });

  it.each([255, 256, 257])('handles texts of %i code units', length => {
    checkPair('ab'.repeat(32), 'bca'.repeat(86).slice(0, length));
  });

  it('clears repeated character masks between calls, including after exceeding a cutoff', () => {
    const a = 'a'.repeat(64);
    const b = 'b'.repeat(64);
    expect(levenshteinDistance(a, b, 8)).toBe(9);
    expect(levenshteinDistance(b, a)).toBe(64);
    checkPair('ab'.repeat(32), 'ba'.repeat(32));
    checkPair('a'.repeat(16), 'b'.repeat(16));
  });
});

it('initializes WASM lazily and reuses the module', async () => {
  vi.resetModules();
  const instance = vi.spyOn(WebAssembly, 'Instance');
  try {
    const { levenshteinDistance: distance } = await import('../../../src/utils/searchAlgorithms.js');
    expect(distance('abc', 'abd')).toBe(1);
    expect(instance).not.toHaveBeenCalled();
    expect(distance('a'.repeat(32), 'b'.repeat(32))).toBe(32);
    expect(distance('a'.repeat(32), 'b'.repeat(32), 8)).toBe(9);
    expect(instance).toHaveBeenCalledTimes(1);
  } finally {
    instance.mockRestore();
  }
});

it('falls back when the host blocks compilation', async () => {
  vi.resetModules();
  const compile = vi.spyOn(WebAssembly, 'Module').mockImplementation(function () {
    throw new Error('disabled');
  });
  try {
    const { levenshteinDistance: distance } = await import('../../../src/utils/searchAlgorithms.js');
    expect(distance('a'.repeat(32), 'b'.repeat(32))).toBe(32);
    expect(distance('a'.repeat(32), 'b'.repeat(32), 8)).toBe(9);
    expect(compile).toHaveBeenCalledTimes(1);
  } finally {
    compile.mockRestore();
  }
});
