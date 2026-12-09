/**
 * filterByCreatedDate and filterByModifiedDate: each reads its own timestamp field.
 */

import { describe, it, expect } from 'vitest';
import { filterByCreatedDate, filterByModifiedDate } from '../../../src/utils/entityUtils.js';
import type { Entity } from '../../../src/types/index.js';

const entities: Entity[] = [
  { name: 'old-created', entityType: 't', observations: [], createdAt: '2024-01-01T00:00:00.000Z', lastModified: '2024-09-01T00:00:00.000Z' },
  { name: 'new-created', entityType: 't', observations: [], createdAt: '2024-09-01T00:00:00.000Z', lastModified: '2024-01-01T00:00:00.000Z' },
  { name: 'no-dates', entityType: 't', observations: [] },
];

describe('entity date filters', () => {
  it('return the input array itself when no range is given', () => {
    expect(filterByCreatedDate(entities)).toBe(entities);
    expect(filterByModifiedDate(entities)).toBe(entities);
    expect(filterByCreatedDate(entities, undefined, undefined)).toBe(entities);
    expect(filterByModifiedDate(entities, '', '')).toBe(entities);
  });

  it('filterByCreatedDate reads createdAt, not lastModified', () => {
    const names = filterByCreatedDate(entities, '2024-06-01T00:00:00.000Z').map((e) => e.name);
    expect(names).toEqual(['new-created']);
  });

  it('filterByModifiedDate reads lastModified, not createdAt', () => {
    const names = filterByModifiedDate(entities, '2024-06-01T00:00:00.000Z').map((e) => e.name);
    expect(names).toEqual(['old-created']);
  });

  it('use an inclusive end bound and an inclusive start bound', () => {
    const exact = '2024-01-01T00:00:00.000Z';
    expect(filterByCreatedDate(entities, exact, exact).map((e) => e.name)).toEqual(['old-created']);
    expect(filterByModifiedDate(entities, exact, exact).map((e) => e.name)).toEqual(['new-created']);
  });

  it('drop an entity without the timestamp in both filters', () => {
    expect(filterByCreatedDate(entities, '2000-01-01T00:00:00.000Z').map((e) => e.name)).not.toContain('no-dates');
    expect(filterByModifiedDate(entities, '2000-01-01T00:00:00.000Z').map((e) => e.name)).not.toContain('no-dates');
  });
});
