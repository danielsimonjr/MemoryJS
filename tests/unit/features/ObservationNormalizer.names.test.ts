/**
 * ObservationNormalizer.resolveCoreferences: the gender hint comes from a whole name token,
 * not from a substring of the entity name.
 */

import { describe, it, expect } from 'vitest';
import { ObservationNormalizer } from '../../../src/features/ObservationNormalizer.js';
import type { Entity } from '../../../src/types/index.js';

const normalizer = new ObservationNormalizer();

function entity(name: string, entityType = 'person'): Entity {
  return { name, entityType, observations: [] };
}

describe('ObservationNormalizer name matching', () => {
  describe('a name that contains a masculine name as a substring', () => {
    it('resolves a feminine pronoun for Alice Alexander', () => {
      const result = normalizer.resolveCoreferences('She likes tea.', entity('Alice Alexander'));
      expect(result).toEqual({ text: 'Alice Alexander likes tea.', changed: true });
    });

    it('leaves a masculine pronoun alone for Alexandra', () => {
      const result = normalizer.resolveCoreferences('He likes tea.', entity('Alexandra'));
      expect(result).toEqual({ text: 'He likes tea.', changed: false });
    });
  });

  describe('a non-person entity whose name contains a listed name', () => {
    it('does not resolve a masculine pronoun for a place named Alexandria', () => {
      const result = normalizer.resolveCoreferences('He visited the old harbor.', entity('Alexandria', 'place'));
      expect(result.text).toBe('He visited the old harbor.');
      expect(result.changed).toBe(false);
    });

    it('does not resolve a masculine pronoun for a product named Bobcat', () => {
      const result = normalizer.resolveCoreferences('He is fast.', entity('Bobcat', 'product'));
      expect(result.changed).toBe(false);
    });

    it('does not resolve a feminine pronoun for a city named Lisabon', () => {
      const result = normalizer.resolveCoreferences('She is old.', entity('Lisabon', 'city'));
      expect(result.text).toBe('She is old.');
    });

    it('still resolves a neutral pronoun for the non-person entity', () => {
      const result = normalizer.resolveCoreferences('They sell boats.', entity('Alexandria', 'place'));
      expect(result).toEqual({ text: 'Alexandria sell boats.', changed: true });
    });
  });

  describe('exact first names keep their behaviour', () => {
    it.each(['John', 'james', 'BOB', 'Mike', 'David', 'Alex'])('treats %s as masculine', (name) => {
      const result = normalizer.resolveCoreferences('He and his dog.', entity(name));
      expect(result.text).toBe(`${name} and ${name} dog.`);
    });

    it.each(['Alice', 'jane', 'SARAH', 'Mary', 'Emma', 'Lisa'])('treats %s as feminine', (name) => {
      const result = normalizer.resolveCoreferences('She and her dog.', entity(name));
      expect(result.text).toBe(`${name} and ${name} dog.`);
    });

    it('matches a name token inside a longer name', () => {
      expect(normalizer.resolveCoreferences('He left.', entity('Bob Smith')).changed).toBe(true);
      expect(normalizer.resolveCoreferences('He left.', entity('Dr. John Smith')).changed).toBe(true);
      expect(normalizer.resolveCoreferences('She left.', entity('Smith, Alice')).changed).toBe(true);
      expect(normalizer.resolveCoreferences('He left.', entity('bob_smith')).changed).toBe(true);
      expect(normalizer.resolveCoreferences('He left.', entity('JohnSmith')).changed).toBe(true);
    });

    it('does not match a name that only starts with a listed name', () => {
      expect(normalizer.resolveCoreferences('He left.', entity('Johnson')).changed).toBe(false);
      expect(normalizer.resolveCoreferences('He left.', entity('Jamestown')).changed).toBe(false);
      expect(normalizer.resolveCoreferences('She left.', entity('Maryland')).changed).toBe(false);
    });
  });
});
