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

  it.each([65, 127, 128, 129, 256, 320])('matches reference for multi-word Myers at length %i', length => {
    const base = 'abcde\u00e9\u4e2dfghij'.repeat(Math.ceil(length / 12)).slice(0, length);
    const mutated = 'z' + base.slice(1, Math.floor(length / 2)) + 'XY' + base.slice(Math.floor(length / 2) + 1, -1) + 'q';
    checkPair(base, mutated);
    checkPair(base, base.slice(5) + '123456789');
  });

  it('matches reference across tight bandedFrom handoff and scattered edits (128..512 chars)', () => {
    for (const len of [128, 256, 512]) {
      const alphabet = 'abcdefghijklmnop';
      const aArr = Array.from({ length: len }, (_, i) => alphabet[(i * 7 + 3) % alphabet.length]);
      const bArr = [...aArr];
      // 4 scattered edits including endpoints (0 common prefix/suffix)
      bArr[0] = 'z';
      bArr[Math.floor(len / 3)] = 'z';
      bArr[Math.floor((2 * len) / 3)] = 'z';
      bArr[len - 1] = 'z';
      const a = aArr.join('');
      const b = bArr.join('');
      const ins = b.slice(0, 100) + 'XY' + b.slice(100); // unequal lengths (diff = 2)
      for (const lim of [0, 1, 2, 3, 4, 5, 6, 8, 16, 64, Infinity]) {
        expect(levenshteinDistance(a, b, lim)).toBe(Math.min(4, lim + 1));
        expect(levenshteinDistance(b, a, lim)).toBe(Math.min(4, lim + 1));
        expect(levenshteinDistance(a, ins, lim)).toBe(Math.min(6, lim + 1));
      }
      // Non-match with tight cutoff exercises JS probe early exit
      const far = 'qrst'.repeat(Math.ceil(len / 4)).slice(0, len);
      expect(levenshteinDistance(a, far, 5)).toBe(6);
      expect(levenshteinDistance(a, far, 16)).toBe(17);
    }
  });

  it('matches between WASM and JS-fallback paths across multi-word Myers and bandedFrom', async () => {
    const cases: Array<[string, string, number]> = [
      ['a'.repeat(5) + 'x' + 'b'.repeat(120) + 'y', 'a'.repeat(5) + 'z' + 'b'.repeat(120) + 'w', 5],
      ['abcdefgh'.repeat(32), 'zbcdefgh'.repeat(32).slice(0, 255) + 'q', Infinity],
      ['abcdefgh'.repeat(40), '1234' + 'abcdefgh'.repeat(40).slice(4, -3) + '789', 16],
      ['xy'.repeat(256), 'xz' + 'xy'.repeat(255), 1],
      ['xy'.repeat(256), 'xz' + 'xy'.repeat(254) + 'ab', 1],
      ['ab'.repeat(256), 'cd'.repeat(256), 5],
    ];
    const wasmResults = cases.map(([a, b, lim]) => levenshteinDistance(a, b, lim));

    vi.resetModules();
    const compile = vi.spyOn(WebAssembly, 'Module').mockImplementation(function () {
      throw new Error('disabled');
    });
    try {
      const { levenshteinDistance: jsDistance } = await import('../../../src/utils/searchAlgorithms.js');
      const jsResults = cases.map(([a, b, lim]) => jsDistance(a, b, lim));
      expect(wasmResults).toEqual(jsResults);
      // Confirm expected distances directly
      expect(wasmResults).toEqual([2, 33, 7, 1, 2, 6]);
    } finally {
      compile.mockRestore();
    }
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
