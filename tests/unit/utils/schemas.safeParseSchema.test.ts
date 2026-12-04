/**
 * The three validators accept any schema with a Zod-style `safeParse` method.
 *
 * `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` read only `safeParse` and
 * the `issues` of a failed result. A schema that a consumer writes, or a schema of the `zod`
 * package, therefore works. The package root exports no schema builder. A consumer validates
 * against a schema of its own with this type.
 *
 * The runtime checks run in the normal suite. The type checks run in `bun run typecheck`
 * (this file is listed in `tsconfig.probes.json`). The built package is checked by
 * `scripts/consumer-smoke.mjs`.
 */

import { describe, it, expect } from 'vitest';
import {
  EntitySchema,
  ValidationError,
  formatZodErrors,
  validateArrayWithSchema,
  validateSafe,
  validateWithSchema,
  type SafeParseFailure,
  type SafeParseSchema,
} from '../../../src/index.js';
import { z } from '../../../src/utils/schema.js';

/** A schema that a consumer owns: it accepts a positive whole number. */
const positiveInteger: SafeParseSchema<number> = {
  safeParse(data) {
    if (typeof data === 'number' && Number.isInteger(data) && data > 0) {
      return { success: true, data };
    }
    return {
      success: false,
      error: { issues: [{ path: ['count', 0], message: 'Must be a positive integer' }] },
    };
  },
};

/** Return type of a Zod 4 `safeParse`: both branches carry the other branch's key as `never`. */
type ZodShapedResult =
  | { success: true; data: number; error?: never }
  | { success: false; data?: never; error: { issues: { code: string; path: PropertyKey[]; message: string }[] } };

describe('validators with a schema that is not a MemoryJS schema', () => {
  describe('validateWithSchema', () => {
    it('returns the parsed value when the schema accepts', () => {
      expect(validateWithSchema(5, positiveInteger)).toBe(5);
    });

    it('throws a ValidationError that lists the formatted issues when the schema rejects', () => {
      let caught: unknown;
      try {
        validateWithSchema(-1, positiveInteger);
      } catch (error) {
        caught = error;
      }
      expect(caught).toBeInstanceOf(ValidationError);
      expect((caught as ValidationError).message).toBe('Validation failed');
      expect((caught as ValidationError).errors).toEqual(['count.0: Must be a positive integer']);
    });

    it('uses the custom error message', () => {
      expect(() => validateWithSchema('x', positiveInteger, 'Bad count')).toThrow('Bad count');
    });

    it('passes the raw value to safeParse unchanged', () => {
      const seen: unknown[] = [];
      const spy: SafeParseSchema<unknown> = {
        safeParse(data) {
          seen.push(data);
          return { success: true, data };
        },
      };
      const value = { nested: [1, 2] };
      expect(validateWithSchema(value, spy)).toBe(value);
      expect(seen).toEqual([value]);
      expect(seen[0]).toBe(value);
    });
  });

  describe('validateSafe', () => {
    it('returns the data when the schema accepts', () => {
      expect(validateSafe(5, positiveInteger)).toEqual({ success: true, data: 5 });
    });

    it('returns the formatted issues and does not throw when the schema rejects', () => {
      expect(validateSafe(0, positiveInteger)).toEqual({
        success: false,
        errors: ['count.0: Must be a positive integer'],
      });
    });

    it('does not throw when an issue path holds a symbol', () => {
      const key = Symbol('key');
      const symbolPath: SafeParseSchema<never> = {
        safeParse: () => ({
          success: false,
          error: { issues: [{ path: ['a', 0, key], message: 'Bad key' }] },
        }),
      };
      expect(validateSafe(1, symbolPath)).toEqual({
        success: false,
        errors: ['a.0.Symbol(key): Bad key'],
      });
    });
  });

  describe('validateArrayWithSchema', () => {
    it('returns the parsed items when the schema accepts every item', () => {
      expect(validateArrayWithSchema([1, 2, 3], positiveInteger)).toEqual([1, 2, 3]);
      expect(validateArrayWithSchema([], positiveInteger)).toEqual([]);
    });

    it('names the index of every rejected item', () => {
      let caught: unknown;
      try {
        validateArrayWithSchema([1, -2, 'x', 4], positiveInteger);
      } catch (error) {
        caught = error;
      }
      expect(caught).toBeInstanceOf(ValidationError);
      expect((caught as ValidationError).message).toBe('Array validation failed');
      expect((caught as ValidationError).errors).toEqual([
        '[1] count.0: Must be a positive integer',
        '[2] count.0: Must be a positive integer',
      ]);
    });
  });

  describe('formatZodErrors', () => {
    it('formats any object with an issues array', () => {
      const failure: SafeParseFailure = {
        issues: [
          { path: [], message: 'Top level' },
          { path: ['a', 1], message: 'Nested' },
        ],
      };
      expect(formatZodErrors(failure)).toEqual(['Top level', 'a.1: Nested']);
    });
  });

  describe('schemas that MemoryJS exports', () => {
    it('keep working through the same functions', () => {
      const entity = { name: 'alpha', entityType: 'note', observations: ['one'] };
      expect(validateSafe(entity, EntitySchema)).toEqual({ success: true, data: entity });
      expect(validateSafe({ name: '', entityType: 'note', observations: 5 }, EntitySchema).success).toBe(false);
      expect(validateWithSchema('text', z.string())).toBe('text');
    });
  });
});

describe('types of the validator schema parameter (checked by `bun run typecheck`)', () => {
  it('fit a MemoryJS schema, a hand-written parser and the result shape of a Zod schema', () => {
    const fromBuilder: SafeParseSchema<string> = z.string();
    const fromExport: SafeParseSchema<unknown> = EntitySchema;
    const zodShaped: SafeParseSchema<number> = {
      safeParse: (data: unknown): ZodShapedResult =>
        typeof data === 'number'
          ? { success: true, data }
          : { success: false, error: { issues: [{ code: 'invalid_type', path: [], message: 'Not a number' }] } },
    };

    // The output type of the schema reaches the caller.
    const text: string = validateWithSchema('a', fromBuilder);
    const num: number = validateWithSchema(1, zodShaped);
    const many: number[] = validateArrayWithSchema([1, 2], zodShaped);
    const safe = validateSafe(1, zodShaped);
    const narrowed: number | undefined = safe.success ? safe.data : undefined;

    expect([text, num, many, narrowed, fromExport]).toBeDefined();
  });

  it('reject a value that is not a schema', () => {
    // @ts-expect-error A string has no `safeParse` method.
    expect(() => validateWithSchema(1, 'not a schema')).toThrow();
    // @ts-expect-error A `safeParse` that does not return a parse result is not a schema.
    expect(() => validateSafe(1, { safeParse: (): number => 5 })).toThrow();
  });
});
