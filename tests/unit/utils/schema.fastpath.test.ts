/**
 * Edge-case tests for the fast-path validator in `src/utils/schema.ts`
 * and hoisted validators in `src/utils/schemas.ts`.
 */

import { describe, expect, it } from 'vitest';
import { z } from '../../../src/utils/schema.js';
import {
  CreateEntitySchema,
  EntitySchema,
  UpdateEntitySchema,
  validateTags,
} from '../../../src/utils/schemas.js';
import { email, isoDate, oneOf, required } from '../../../src/utils/validators.js';
import type { Entity } from '../../../src/types/types.js';

describe('schema fast-path edge cases', () => {
  it('preserves exact shape key order for large sparse schemas regardless of input key order', () => {
    const input = {
      importance: 7,
      tags: ['Backend', 'Core'],
      observations: ['obs-1'],
      entityType: 'service',
      name: 'AuthService',
      id: 'svc-1',
    };
    const parsed = CreateEntitySchema.safeParse(input);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(Object.keys(parsed.data)).toEqual([
      'id',
      'name',
      'entityType',
      'observations',
      'tags',
      'importance',
    ]);
    expect(parsed.data.tags).toEqual(['backend', 'core']);
  });

  it('handles null-prototype objects on large sparse schemas', () => {
    const input = Object.assign(Object.create(null), {
      name: 'NullProto',
      entityType: 'concept',
      observations: ['fact'],
      tags: ['Alpha'],
    });
    const parsed = CreateEntitySchema.safeParse(input);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(parsed.data).toEqual({
      name: 'NullProto',
      entityType: 'concept',
      observations: ['fact'],
      tags: ['alpha'],
    });
  });

  it('distinguishes explicit undefined from omitted optional fields on both sparse and dense schemas', () => {
    const sparse = UpdateEntitySchema.safeParse({ tags: undefined, importance: 5 });
    expect(sparse.success).toBe(true);
    if (sparse.success) {
      expect('tags' in sparse.data).toBe(true);
      expect(sparse.data.tags).toBeUndefined();
      expect('entityType' in sparse.data).toBe(false);
    }

    const dense = EntitySchema.safeParse({
      name: 'A',
      entityType: 'note',
      observations: [],
      tags: undefined,
    });
    expect(dense.success).toBe(true);
    if (dense.success) {
      expect('tags' in dense.data).toBe(true);
      expect(dense.data.tags).toBeUndefined();
      expect('importance' in dense.data).toBe(false);
    }
  });

  it('counts Unicode code points accurately for surrogate pairs and lone surrogates', () => {
    // '😀' has UTF-16 length 2, code-point length 1.
    const twoEmoji = '😀😀';
    expect(twoEmoji.length).toBe(4);

    expect(z.string().min(2).safeParse(twoEmoji).success).toBe(true);
    expect(z.string().min(3).safeParse(twoEmoji).success).toBe(false);
    expect(z.string().max(2).safeParse(twoEmoji).success).toBe(true);
    expect(z.string().max(1).safeParse(twoEmoji).success).toBe(false);
    expect(z.string().length(2).safeParse(twoEmoji).success).toBe(true);
    expect(z.string().length(4).safeParse(twoEmoji).success).toBe(false);

    // Lone surrogates count as 1 code point each.
    const lonePairReversed = '\uDC00\uD800';
    expect(z.string().length(2).safeParse(lonePairReversed).success).toBe(true);
    expect(z.string().length(1).safeParse(lonePairReversed).success).toBe(false);
  });

  it('rejects own __proto__ keys in strict mode and strips them in strip mode', () => {
    const strictInput = JSON.parse(
      '{"__proto__":{"admin":true},"name":"A","entityType":"note","observations":[]}',
    ) as Record<string, unknown>;
    const strictResult = CreateEntitySchema.safeParse(strictInput);
    expect(strictResult.success).toBe(false);
    if (!strictResult.success) {
      expect(strictResult.error.issues.some((i) => i.code === 'unrecognized_keys')).toBe(true);
    }

    const stripInput = JSON.parse(
      '{"__proto__":{"admin":true},"importance":3}',
    ) as Record<string, unknown>;
    const stripResult = UpdateEntitySchema.safeParse(stripInput);
    expect(stripResult.success).toBe(true);
    if (stripResult.success) {
      expect(Object.hasOwn(stripResult.data, '__proto__')).toBe(false);
      expect(stripResult.data).toEqual({ importance: 3 });
    }
  });

  it('does not invoke default factories twice when a sibling field fails validation', () => {
    let calls = 0;
    const schema = z.object({
      tag: z.string().default(() => {
        calls++;
        return 'auto';
      }),
      count: z.number().int(),
    });
    const failed = schema.safeParse({ count: 'not-a-number' });
    expect(failed.success).toBe(false);
    expect(calls).toBe(1);
  });

  it('reuses validateTags schema cleanly across valid and invalid calls', () => {
    expect(validateTags(['alpha', 'beta'])).toEqual({ valid: true, errors: [] });
    const bad = validateTags(['alpha', '   ']);
    expect(bad.valid).toBe(false);
    expect(bad.errors).toEqual(['1: Tag must be a non-empty string']);
    expect(validateTags(['gamma'])).toEqual({ valid: true, errors: [] });
  });

  it('preserves sparse invalid-path issue order and lazy ZodError.message parity', () => {
    const reversedInvalid = {
      unknownExtra: 1,
      importance: 99,
      observations: ['ok', ''],
      entityType: 'note',
      name: '',
    };
    const res = CreateEntitySchema.safeParse(reversedInvalid);
    expect(res.success).toBe(false);
    if (res.success) return;
    expect(res.error.issues.map((i) => i.path)).toEqual([
      ['name'],
      ['observations', 1],
      ['importance'],
      [],
    ]);
    expect(res.error.issues[3]!.code).toBe('unrecognized_keys');
    expect(res.error.message).toBe(JSON.stringify(res.error.issues, null, 2));
    expect(res.error.toString()).toBe(`ZodError: ${JSON.stringify(res.error.issues, null, 2)}`);
  });

  it('precompiled validator accessors handle 1..4 segment paths, array indices, and missing intermediates', () => {
    const entity = {
      name: 'Alice',
      entityType: 'person',
      observations: ['first', 'second'],
      createdAt: '2026-01-15T10:30:00.000Z',
      nested: { a: { b: { c: 'deep' } }, email: ['a', 'b.test'].join('@') },
    } as unknown as Entity;

    expect(required('name').validate(entity)).toEqual({ valid: true });
    expect(required('observations.1').validate(entity)).toEqual({ valid: true });
    expect(required('observations.5').validate(entity)).toEqual({ valid: false });
    expect(email('nested.email').validate(entity)).toEqual({ valid: true });
    expect(required('nested.a.b.c').validate(entity)).toEqual({ valid: true });
    expect(required('nested.missing.b.c').validate(entity)).toEqual({ valid: false });
    expect(isoDate('createdAt').validate(entity)).toEqual({ valid: true });
    expect(oneOf('entityType', ['a', 'b', 'c', 'd', 'person', 'f']).validate(entity)).toEqual({ valid: true });
    expect(oneOf('entityType', ['a', 'b', 'c', 'd', 'e', 'f']).validate(entity)).toEqual({ valid: false });
  });
});
