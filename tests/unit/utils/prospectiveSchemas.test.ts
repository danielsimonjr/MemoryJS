import { describe, it, expect } from 'vitest';
import { CreateEntitySchema } from '../../../src/utils/schemas.js';

// The create schema accepts each lifecycle that ProspectiveMemoryManager writes, and refuses a fired state without a fire.
describe('prospective lifecycle schema', () => {
  const at = new Date().toISOString();
  const entity = (lifecycle: unknown) => ({ name: 'p', entityType: 'prospective', observations: [], lifecycle });

  it('accepts the states that the manager writes', () => {
    for (const lifecycle of [
      { status: 'pending', fireCount: 0 },
      { status: 'pending', fireCount: 2, firedAt: at },
      { status: 'pending', fireCount: 0, lastCheckedAt: at },
      { status: 'fired', firedAt: at, fireCount: 1 },
      { status: 'expired', fireCount: 0, expiredAt: at },
      { status: 'expired', firedAt: at, fireCount: 3, expiredAt: at },
      { status: 'cancelled', cancelledAt: at, fireCount: 0 },
    ]) expect(CreateEntitySchema.safeParse(entity(lifecycle)).success, JSON.stringify(lifecycle)).toBe(true);
  });

  it('refuses a fired state with a fire count of 0', () => {
    expect(CreateEntitySchema.safeParse(entity({ status: 'fired', firedAt: at, fireCount: 0 })).success).toBe(false);
  });
});

// ProspectiveMemoryManager moves an intention to `expired` when its fire count reaches `maxFireCount`, so a pending
// or fired intention stays below the cap and an expired or cancelled one never goes above it. The create schema
// refuses the states that the manager can never write; each field alone was valid before.
describe('prospective lifecycle schema: fireCount against maxFireCount', () => {
  const at = new Date().toISOString();
  const withCap = (lifecycle: unknown, maxFireCount?: number) =>
    ({ name: 'p', entityType: 'prospective', observations: [], lifecycle, ...(maxFireCount === undefined ? {} : { maxFireCount }) });
  const pending = (fireCount: number) => ({ status: 'pending', fireCount, firedAt: at });
  const fired = (fireCount: number) => ({ status: 'fired', firedAt: at, fireCount });
  const expired = (fireCount: number) => ({ status: 'expired', firedAt: at, fireCount, expiredAt: at });
  const cancelled = (fireCount: number) => ({ status: 'cancelled', cancelledAt: at, fireCount });

  it.each([
    ['pending at the cap', pending(3), 3],
    ['pending above the cap', pending(4), 3],
    ['fired at the cap', fired(3), 3],
    ['fired above the cap', fired(7), 3],
    ['expired above the cap', expired(4), 3],
    ['cancelled above the cap', cancelled(4), 3],
  ])('refuses %s', (_label, lifecycle, cap) => {
    const result = CreateEntitySchema.safeParse(withCap(lifecycle, cap));
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.error.issues).toHaveLength(1);
    expect(result.error.issues[0].path).toEqual(['lifecycle', 'fireCount']);
    expect(result.error.issues[0].message).toMatch(/^fireCount contradicts maxFireCount/);
  });

  it.each([
    ['pending below the cap', pending(2), 3],
    ['pending with a count of 0', { status: 'pending', fireCount: 0 }, 1],
    ['fired below the cap', fired(1), 2],
    ['expired at the cap (the cap was reached)', expired(3), 3],
    ['expired below the cap (it ran out of time)', { status: 'expired', fireCount: 1, expiredAt: at }, 3],
    ['cancelled with a count of 0', cancelled(0), 3],
    ['any count without a cap', pending(40), undefined],
    ['an expired count without a cap', expired(40), undefined],
  ])('accepts %s', (_label, lifecycle, cap) => {
    expect(CreateEntitySchema.safeParse(withCap(lifecycle, cap)).success).toBe(true);
  });

  it('accepts a cap without a lifecycle', () => {
    expect(CreateEntitySchema.safeParse({ name: 'p', entityType: 'prospective', observations: [], maxFireCount: 2 }).success).toBe(true);
  });

  it('keeps the field schemas, because the JSON import reads them by name', () => {
    expect(Object.keys(CreateEntitySchema.shape)).toEqual(expect.arrayContaining(['lifecycle', 'maxFireCount', 'name']));
  });
});
