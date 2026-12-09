/**
 * definedOnly: drops keys whose value is `undefined`.
 */

import { describe, it, expect } from 'vitest';
import { definedOnly } from '../../../src/utils/definedOnly.js';
import { definedOnly as reExported } from '../../../src/adapters/recursaToolSupport.js';

describe('definedOnly', () => {
  it('drops keys whose value is undefined', () => {
    expect(definedOnly({ a: 1, b: undefined, c: 'x' })).toEqual({ a: 1, c: 'x' });
    expect(Object.keys(definedOnly({ a: 1, b: undefined }))).toEqual(['a']);
  });

  it('keeps null, 0, false and the empty string', () => {
    const input = { n: null, z: 0, f: false, s: '' };
    expect(definedOnly(input)).toEqual(input);
  });

  it('keeps the key order of the input', () => {
    const out = definedOnly({ z: 1, a: undefined, m: 2, b: 3 });
    expect(Object.keys(out)).toEqual(['z', 'm', 'b']);
  });

  it('returns a copy and leaves the input unchanged', () => {
    const input = { a: 1, b: undefined };
    const out = definedOnly(input);
    expect(out).not.toBe(input);
    expect('b' in input).toBe(true);
  });

  it('returns an empty object for an empty input', () => {
    expect(definedOnly({})).toEqual({});
  });

  it('accepts an interface-typed value', () => {
    interface Opts {
      a?: number;
      b?: string;
    }
    const opts: Opts = { a: 1, b: undefined };
    expect(definedOnly(opts)).toEqual({ a: 1 });
  });

  it('defines an own __proto__ key and leaves the prototype alone', () => {
    const input = JSON.parse('{"__proto__":{"polluted":true},"a":1,"gone":null}') as Record<string, unknown>;
    input.undef = undefined;
    const out = definedOnly(input) as Record<string, unknown>;
    expect(Object.hasOwn(out, '__proto__')).toBe(true);
    expect(Object.getPrototypeOf(out)).toBe(Object.prototype);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(out.polluted).toBeUndefined();
    expect(Object.keys(out)).toEqual(['__proto__', 'a', 'gone']);
    expect('undef' in out).toBe(false);
  });

  it('is the same function that recursaToolSupport re-exports', () => {
    expect(reExported).toBe(definedOnly);
  });
});
