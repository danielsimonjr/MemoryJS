/**
 * clamp01: clamps to [0, 1] and maps every non-finite input to 0.
 */

import { describe, it, expect } from 'vitest';
import { clamp01 } from '../../../src/utils/clamp.js';

describe('clamp01', () => {
  it('returns an in-range value unchanged', () => {
    expect(clamp01(0)).toBe(0);
    expect(clamp01(0.25)).toBe(0.25);
    expect(clamp01(1)).toBe(1);
  });

  it('clamps a finite out-of-range value to the nearest bound', () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(1.5)).toBe(1);
    expect(clamp01(-1e300)).toBe(0);
    expect(clamp01(1e300)).toBe(1);
  });

  it('maps NaN to 0', () => {
    expect(clamp01(Number.NaN)).toBe(0);
  });

  it('maps both infinities to 0', () => {
    expect(clamp01(Number.POSITIVE_INFINITY)).toBe(0);
    expect(clamp01(Number.NEGATIVE_INFINITY)).toBe(0);
  });
});
