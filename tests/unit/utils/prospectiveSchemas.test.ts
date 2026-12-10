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
