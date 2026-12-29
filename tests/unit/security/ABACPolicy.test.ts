/**
 * ABACPolicy Unit Tests
 *
 * Covers Phase 5 step 54: attribute-based policy engine.
 */

import { describe, it, expect } from 'vitest';
import { ABACPolicy, ABACPolicyError } from '../../../src/security/ABACPolicy.js';

describe('ABACPolicy', () => {
  it('returns not-applicable when no rule matches the action', () => {
    const p = new ABACPolicy([
      { id: 'r1', effect: 'permit', action: 'read' },
    ]);
    expect(
      p.evaluate({ subject: {}, resource: {}, action: 'write' }),
    ).toBe('not-applicable');
  });

  it('permit when a matching rule has effect=permit', () => {
    const p = new ABACPolicy([
      {
        id: 'admins',
        effect: 'permit',
        action: 'read',
        conditions: [{ attribute: 'subject.role', op: 'eq', value: 'admin' }],
      },
    ]);
    const d = p.evaluate({
      subject: { role: 'admin' },
      resource: {},
      action: 'read',
    });
    expect(d).toBe('permit');
  });

  it('deny when a matching rule has effect=deny', () => {
    const p = new ABACPolicy([
      {
        id: 'no-guests',
        effect: 'deny',
        action: 'write',
        conditions: [{ attribute: 'subject.role', op: 'eq', value: 'guest' }],
      },
    ]);
    expect(
      p.evaluate({
        subject: { role: 'guest' },
        resource: {},
        action: 'write',
      }),
    ).toBe('deny');
  });

  it('respects priority — higher priority wins', () => {
    const p = new ABACPolicy([
      { id: 'lo', effect: 'deny', action: 'read', priority: 1 },
      {
        id: 'hi',
        effect: 'permit',
        action: 'read',
        priority: 10,
        conditions: [{ attribute: 'subject.role', op: 'eq', value: 'admin' }],
      },
    ]);
    expect(
      p.evaluate({ subject: { role: 'admin' }, resource: {}, action: 'read' }),
    ).toBe('permit');
  });

  it("on equal priority, deny-overrides", () => {
    const p = new ABACPolicy([
      { id: 'p1', effect: 'permit', action: 'read' },
      { id: 'p2', effect: 'deny', action: 'read' },
    ]);
    expect(
      p.evaluate({ subject: {}, resource: {}, action: 'read' }),
    ).toBe('deny');
  });

  it("wildcard action '*' matches everything", () => {
    const p = new ABACPolicy([
      {
        id: 'admin-bypass',
        effect: 'permit',
        action: '*',
        conditions: [{ attribute: 'subject.role', op: 'eq', value: 'admin' }],
        priority: 100,
      },
    ]);
    for (const action of ['read', 'write', 'delete']) {
      expect(
        p.evaluate({ subject: { role: 'admin' }, resource: {}, action }),
      ).toBe('permit');
    }
  });

  it('supports nested attribute paths', () => {
    const p = new ABACPolicy([
      {
        id: 'team-x',
        effect: 'permit',
        action: 'read',
        conditions: [{ attribute: 'subject.team.name', op: 'eq', value: 'x' }],
      },
    ]);
    expect(
      p.evaluate({
        subject: { team: { name: 'x' } },
        resource: {},
        action: 'read',
      }),
    ).toBe('permit');
  });

  it('supports `in` / `not-in` operators', () => {
    const p = new ABACPolicy([
      {
        id: 'allowed-clearance',
        effect: 'permit',
        action: 'read',
        conditions: [
          { attribute: 'subject.clearance', op: 'in', value: ['secret', 'topsecret'] },
        ],
      },
    ]);
    expect(
      p.evaluate({
        subject: { clearance: 'secret' },
        resource: {},
        action: 'read',
      }),
    ).toBe('permit');
    expect(
      p.evaluate({
        subject: { clearance: 'confidential' },
        resource: {},
        action: 'read',
      }),
    ).toBe('not-applicable');
  });

  it('supports `contains` for arrays and strings', () => {
    const p = new ABACPolicy([
      {
        id: 'tagged',
        effect: 'permit',
        action: 'read',
        conditions: [{ attribute: 'resource.tags', op: 'contains', value: 'finance' }],
      },
    ]);
    expect(
      p.evaluate({
        subject: {},
        resource: { tags: ['finance', 'hr'] },
        action: 'read',
      }),
    ).toBe('permit');
    expect(
      p.evaluate({
        subject: {},
        resource: { tags: ['hr'] },
        action: 'read',
      }),
    ).toBe('not-applicable');
  });

  it('supports `present` / `absent`', () => {
    const p = new ABACPolicy([
      {
        id: 'must-have-classification',
        effect: 'deny',
        action: 'read',
        conditions: [{ attribute: 'resource.classification', op: 'absent' }],
      },
    ]);
    expect(
      p.evaluate({
        subject: {},
        resource: {},
        action: 'read',
      }),
    ).toBe('deny');
    expect(
      p.evaluate({
        subject: {},
        resource: { classification: 'public' },
        action: 'read',
      }),
    ).toBe('not-applicable');
  });

  it('numeric comparisons (lt/lte/gt/gte) honor type checks', () => {
    const p = new ABACPolicy([
      {
        id: 'over-18',
        effect: 'permit',
        action: 'read',
        conditions: [{ attribute: 'subject.age', op: 'gte', value: 18 }],
      },
    ]);
    expect(
      p.evaluate({ subject: { age: 21 }, resource: {}, action: 'read' }),
    ).toBe('permit');
    expect(
      p.evaluate({ subject: { age: 16 }, resource: {}, action: 'read' }),
    ).toBe('not-applicable');
    // String "21" doesn't auto-coerce — type-safe by design.
    expect(
      p.evaluate({ subject: { age: '21' }, resource: {}, action: 'read' }),
    ).toBe('not-applicable');
  });

  it('combines subject, resource, and environment conditions (AND)', () => {
    const p = new ABACPolicy([
      {
        id: 'business-hours-classified',
        effect: 'permit',
        action: 'read',
        conditions: [
          { attribute: 'subject.clearance', op: 'eq', value: 'secret' },
          { attribute: 'resource.classification', op: 'eq', value: 'classified' },
          { attribute: 'environment.hour', op: 'gte', value: 9 },
          { attribute: 'environment.hour', op: 'lt', value: 17 },
        ],
      },
    ]);
    expect(
      p.evaluate({
        subject: { clearance: 'secret' },
        resource: { classification: 'classified' },
        action: 'read',
        environment: { hour: 10 },
      }),
    ).toBe('permit');
    expect(
      p.evaluate({
        subject: { clearance: 'secret' },
        resource: { classification: 'classified' },
        action: 'read',
        environment: { hour: 19 },
      }),
    ).toBe('not-applicable');
  });

  it('throws ABACPolicyError when `in` value is not an array', () => {
    const p = new ABACPolicy([
      {
        id: 'bad',
        effect: 'permit',
        action: 'read',
        // @ts-expect-error — testing runtime guard
        conditions: [{ attribute: 'subject.role', op: 'in', value: 'admin' }],
      },
    ]);
    expect(() =>
      p.evaluate({ subject: { role: 'admin' }, resource: {}, action: 'read' }),
    ).toThrow(ABACPolicyError);
  });

  it('throws ABACPolicyError when `not-in` value is not an array', () => {
    const p = new ABACPolicy([
      {
        id: 'bad',
        effect: 'permit',
        action: 'read',
        // @ts-expect-error — testing runtime guard
        conditions: [{ attribute: 'subject.role', op: 'not-in', value: 'admin' }],
      },
    ]);
    expect(() =>
      p.evaluate({ subject: { role: 'admin' }, resource: {}, action: 'read' }),
    ).toThrow(ABACPolicyError);
  });

  it('handles cyclic subject objects without stack overflow', () => {
    const cyclic: Record<string, unknown> = { name: 'root' };
    cyclic.self = cyclic;
    const p = new ABACPolicy([
      { id: 'r1', effect: 'permit', action: 'read' },
    ]);
    expect(() =>
      p.evaluate({ subject: cyclic, resource: {}, action: 'read' }),
    ).not.toThrow();
  });

  it("'*' wildcard rule and specific-action rule with same priority — deny-overrides applies", () => {
    const p = new ABACPolicy([
      { id: 'specific', effect: 'permit', action: 'read', priority: 5 },
      { id: 'wildcard', effect: 'deny', action: '*', priority: 5 },
    ]);
    expect(
      p.evaluate({ subject: {}, resource: {}, action: 'read' }),
    ).toBe('deny');
  });

  it('priority tie-break on equal priority + effect is deterministic on rule id', () => {
    // Two permits at the same priority — the lexicographically-smaller id wins.
    const p1 = new ABACPolicy([
      { id: 'aaa', effect: 'permit', action: 'read', priority: 1 },
      { id: 'zzz', effect: 'permit', action: 'read', priority: 1 },
    ]);
    const p2 = new ABACPolicy([
      { id: 'zzz', effect: 'permit', action: 'read', priority: 1 },
      { id: 'aaa', effect: 'permit', action: 'read', priority: 1 },
    ]);
    expect(
      p1.evaluate({ subject: {}, resource: {}, action: 'read' }),
    ).toBe(p2.evaluate({ subject: {}, resource: {}, action: 'read' }));
  });

  it('addRule extends the policy at runtime', () => {
    const p = new ABACPolicy();
    p.addRule({ id: 'allow-all-reads', effect: 'permit', action: 'read' });
    expect(p.listRules()).toHaveLength(1);
    expect(
      p.evaluate({ subject: {}, resource: {}, action: 'read' }),
    ).toBe('permit');
  });
});


describe('ABAC attribute isolation', () => {
  it('evaluates shared subject/resource objects under both attribute paths', () => {
    const shared = { team: { id: 'engineering' } };
    const policy = new ABACPolicy([{ id: 'match', action: 'read', effect: 'permit', conditions: [
      { attribute: 'subject.team.id', op: 'eq', value: 'engineering' },
      { attribute: 'resource.team.id', op: 'eq', value: 'engineering' },
    ] }]);
    expect(policy.evaluate({ subject: shared, resource: shared, action: 'read' })).toBe('permit');
  });
  it('does not mistake Object.prototype properties for supplied attributes', () => {
    const policy = new ABACPolicy([{ id: 'match', action: 'read', effect: 'permit', conditions: [
      { attribute: 'toString', op: 'present' },
    ] }]);
    expect(policy.evaluate({ subject: {}, resource: {}, action: 'read' })).toBe('not-applicable');
  });

  it('does not traverse Object.prototype inside subject/resource/environment', () => {
    const policy = new ABACPolicy([{ id: 'match', action: 'read', effect: 'permit', conditions: [
      { attribute: 'subject.toString', op: 'present' },
    ] }]);
    expect(policy.evaluate({ subject: {}, resource: {}, action: 'read' })).toBe('not-applicable');
  });

  it('enforces max nesting depth (4 nested hops = 5 keys beneath root)', () => {
    const deep = { a: { b: { c: { d: { e: 'ok', f: { g: 'too-deep' } } } } } };
    const within = new ABACPolicy([{
      id: 'd4',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'subject.a.b.c.d.e', op: 'eq', value: 'ok' }],
    }]);
    const beyond = new ABACPolicy([{
      id: 'd5',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'subject.a.b.c.d.f.g', op: 'eq', value: 'too-deep' }],
    }]);
    expect(within.evaluate({ subject: deep, resource: {}, action: 'read' })).toBe('permit');
    expect(beyond.evaluate({ subject: deep, resource: {}, action: 'read' })).toBe('not-applicable');
  });

  it('stops on ancestor cycles during nested attribute lookup', () => {
    const cyclic: Record<string, unknown> = { role: 'admin' };
    cyclic.self = cyclic;
    const direct = new ABACPolicy([{
      id: 'self-present',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'subject.self', op: 'present' }],
    }]);
    const throughCycle = new ABACPolicy([{
      id: 'through-cycle',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'subject.self.role', op: 'eq', value: 'admin' }],
    }]);
    expect(direct.evaluate({ subject: cyclic, resource: {}, action: 'read' })).toBe('permit');
    expect(throughCycle.evaluate({ subject: cyclic, resource: {}, action: 'read' })).toBe('not-applicable');
  });

  it('does not descend into arrays on nested paths', () => {
    const policy = new ABACPolicy([{
      id: 'arr-index',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'resource.tags.0', op: 'eq', value: 'finance' }],
    }]);
    expect(policy.evaluate({ subject: {}, resource: { tags: ['finance'] }, action: 'read' })).toBe('not-applicable');
  });

  it('supports large `in` / `not-in` sets (> 4 items) and `starts-with` / `neq` / `action` attr', () => {
    const policy = new ABACPolicy([{
      id: 'rich',
      action: '*',
      effect: 'permit',
      conditions: [
        { attribute: 'action', op: 'eq', value: 'read' },
        { attribute: 'subject.role', op: 'in', value: ['r1', 'r2', 'r3', 'r4', 'r5', 'admin'] },
        { attribute: 'subject.role', op: 'not-in', value: ['b1', 'b2', 'b3', 'b4', 'b5', 'banned'] },
        { attribute: 'resource.path', op: 'starts-with', value: '/org/' },
        { attribute: 'resource.owner', op: 'neq', value: 'eve' },
      ],
    }]);
    expect(policy.evaluate({
      subject: { role: 'admin' },
      resource: { path: '/org/docs', owner: 'alice' },
      action: 'read',
    })).toBe('permit');
    expect(policy.evaluate({
      subject: { role: 'banned' },
      resource: { path: '/org/docs', owner: 'alice' },
      action: 'read',
    })).toBe('not-applicable');
  });

  it('still throws ABACPolicyError on malformed lower-priority rule even if higher-priority rule matches', () => {
    const policy = new ABACPolicy([
      { id: 'hi', action: 'read', effect: 'permit', priority: 100 },
      {
        id: 'bad',
        action: 'read',
        effect: 'deny',
        priority: 1,
        // @ts-expect-error — testing runtime guard
        conditions: [{ attribute: 'subject.role', op: 'in', value: 'not-an-array' }],
      },
    ]);
    expect(() =>
      policy.evaluate({ subject: { role: 'admin' }, resource: {}, action: 'read' }),
    ).toThrow(ABACPolicyError);
  });

  it('invalidates cached action plans when addRule adds a higher-priority override', () => {
    const policy = new ABACPolicy([
      { id: 'p1', action: 'read', effect: 'permit', priority: 1 },
    ]);
    expect(policy.evaluate({ subject: {}, resource: {}, action: 'read' })).toBe('permit');
    policy.addRule({ id: 'd1', action: 'read', effect: 'deny', priority: 10 });
    expect(policy.evaluate({ subject: {}, resource: {}, action: 'read' })).toBe('deny');
  });

  it('supports literal dotted keys and null-prototype attribute containers', () => {
    const subject = Object.create(null) as Record<string, unknown>;
    subject['team.name'] = 'core';
    const policy = new ABACPolicy([{
      id: 'dotted',
      action: 'read',
      effect: 'permit',
      conditions: [{ attribute: 'subject.team.name', op: 'eq', value: 'core' }],
    }]);
    expect(policy.evaluate({ subject, resource: {}, action: 'read' })).toBe('permit');
  });
});
