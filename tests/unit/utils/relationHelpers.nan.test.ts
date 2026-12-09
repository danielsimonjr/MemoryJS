/**
 * RelationBuilder: a NaN weight or confidence is out of range and throws.
 */

import { describe, it, expect } from 'vitest';
import { RelationBuilder } from '../../../src/utils/relationHelpers.js';

describe('RelationBuilder NaN input', () => {
  it('throws for a NaN weight', () => {
    expect(() => new RelationBuilder('A', 'B', 'type').withWeight(Number.NaN)).toThrow(
      'Weight must be between 0 and 1',
    );
  });

  it('throws for a NaN confidence', () => {
    expect(() => new RelationBuilder('A', 'B', 'type').withConfidence(Number.NaN)).toThrow(
      'Confidence must be between 0 and 1',
    );
  });

  it('leaves the relation without a weight after a refused NaN', () => {
    const builder = new RelationBuilder('A', 'B', 'type');
    expect(() => builder.withWeight(Number.NaN)).toThrow();
    expect(builder.build().weight).toBeUndefined();
  });

  it('keeps throwing for both infinities and accepts the bounds', () => {
    expect(() => new RelationBuilder('A', 'B', 't').withWeight(Number.POSITIVE_INFINITY)).toThrow();
    expect(() => new RelationBuilder('A', 'B', 't').withWeight(Number.NEGATIVE_INFINITY)).toThrow();
    expect(() => new RelationBuilder('A', 'B', 't').withConfidence(Number.POSITIVE_INFINITY)).toThrow();
    expect(new RelationBuilder('A', 'B', 't').withWeight(0).withConfidence(1).build()).toMatchObject({
      weight: 0,
      confidence: 1,
    });
  });
});
