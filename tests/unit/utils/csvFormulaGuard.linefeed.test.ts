import { describe, it, expect } from 'vitest';
import { escapeCsvCell, escapeCsvFormula, unescapeCsvFormula } from '../../../src/utils/entityUtils.js';

// OWASP "CSV Injection" lists the leading characters = + - @ tab, carriage return and line feed.
describe('CSV formula guard: a leading line feed', () => {
  it('guards a value that starts with a line feed', () => {
    expect(escapeCsvFormula('\n=1+1')).toBe("'\n=1+1");
    expect(escapeCsvFormula('\nplain')).toBe("'\nplain");
  });

  it('quotes the guarded cell, because it holds a line feed', () => {
    expect(escapeCsvCell('\n=1+1')).toBe('"\'\n=1+1"');
  });

  it('does not guard a line feed inside a value', () => {
    expect(escapeCsvFormula('a\n=1')).toBe('a\n=1');
  });

  it('stays lossless: the strip undoes the guard for every leading run of apostrophes and guarded characters', () => {
    const lead = ['=', '+', '-', '@', '\t', '\r', '\n'];
    const values: string[] = [];
    for (const c of lead) for (const prefix of ['', "'", "''"]) values.push(`${prefix}${c}x`, `${prefix}${c}`);
    const guarded = new Set<string>();
    for (const v of values) {
      const g = escapeCsvFormula(v);
      expect(unescapeCsvFormula(g), JSON.stringify(v)).toBe(v);
      guarded.add(g);
    }
    expect(guarded.size).toBe(new Set(values).size);
  });
});
