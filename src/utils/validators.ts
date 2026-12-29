/**
 * Built-in Validators
 *
 * Factory functions for common validation rules.
 * Phase 1 Sprint 9: Entity Validation Helpers.
 *
 * @module utils/validators
 */

import type { Entity } from '../types/types.js';
import type { EntityValidationRule, EntityRuleResult } from './EntityValidator.js';
import { getFieldByDotPath } from './fieldPath.js';

const DIGIT_SEGMENT_RE = /^\d+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ACCESSOR_CACHE = new Map<string, (entity: Entity) => unknown>();
const MAX_ACCESSOR_CACHE = 512;

/**
 * Compile a dot-delimited field path once into a fast reader matching
 * `getFieldByDotPath(entity, field)` semantics without per-call `split('.')`
 * or regex matching. Non-string inputs fall back to `getFieldByDotPath` at
 * validation time so invalid-field `TypeError` timing and message stay identical.
 */
function compileFieldAccessor(field: string): (entity: Entity) => unknown {
  if (typeof field !== 'string') {
    return (entity: Entity): unknown => getFieldByDotPath(entity, field);
  }
  const cached = ACCESSOR_CACHE.get(field);
  if (cached) return cached;

  let fn: (entity: Entity) => unknown;
  if (!field.includes('.')) {
    if (DIGIT_SEGMENT_RE.test(field)) {
      const idx = parseInt(field, 10);
      fn = (entity: Entity): unknown =>
        entity && typeof entity === 'object' ? (entity as unknown as unknown[])[idx] : undefined;
    } else {
      fn = (entity: Entity): unknown =>
        entity && typeof entity === 'object' ? (entity as unknown as Record<string, unknown>)[field] : undefined;
    }
  } else {
    const rawParts = field.split('.');
    const len = rawParts.length;
    const segments: Array<string | number> = new Array(len);
    for (let i = 0; i < len; i++) {
      const part = rawParts[i]!;
      segments[i] = DIGIT_SEGMENT_RE.test(part) ? parseInt(part, 10) : part;
    }

    if (len === 2) {
      const s0 = segments[0]!;
      const s1 = segments[1]!;
      fn = (entity: Entity): unknown => {
        if (!entity || typeof entity !== 'object') return undefined;
        const v0 = (entity as unknown as Record<string | number, unknown>)[s0];
        if (!v0 || typeof v0 !== 'object') return undefined;
        return (v0 as Record<string | number, unknown>)[s1];
      };
    } else if (len === 3) {
      const s0 = segments[0]!;
      const s1 = segments[1]!;
      const s2 = segments[2]!;
      fn = (entity: Entity): unknown => {
        if (!entity || typeof entity !== 'object') return undefined;
        const v0 = (entity as unknown as Record<string | number, unknown>)[s0];
        if (!v0 || typeof v0 !== 'object') return undefined;
        const v1 = (v0 as Record<string | number, unknown>)[s1];
        if (!v1 || typeof v1 !== 'object') return undefined;
        return (v1 as Record<string | number, unknown>)[s2];
      };
    } else {
      fn = (entity: Entity): unknown => {
        let value: unknown = entity;
        for (let i = 0; i < len; i++) {
          if (value && typeof value === 'object') {
            value = (value as Record<string | number, unknown>)[segments[i]!];
          } else {
            return undefined;
          }
        }
        return value;
      };
    }
  }

  if (ACCESSOR_CACHE.size < MAX_ACCESSOR_CACHE) {
    ACCESSOR_CACHE.set(field, fn);
  }
  return fn;
}

const isString = (value: unknown): value is string => typeof value === 'string';
const isNumber = (value: unknown): value is number => typeof value === 'number';

/**
 * Builds a rule for one field and one value type.
 * A value of another type passes. A value of the type runs `test`.
 */
function typedRule<V>(
  name: string,
  field: string,
  message: string,
  isType: (value: unknown) => value is V,
  test: (value: V) => boolean
): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name,
    field,
    message,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      if (!isType(value)) return { valid: true };
      return { valid: test(value) };
    },
  };
}

/**
 * Require a field to have a value.
 */
export function required(field: string, message?: string): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'required',
    field,
    message: message ?? `${field} is required`,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      const valid = value !== undefined && value !== null && value !== '';
      return { valid };
    },
  };
}

/**
 * Require a string field to have minimum length.
 */
export function minLength(field: string, min: number, message?: string): EntityValidationRule {
  return typedRule(
    'minLength',
    field,
    message ?? `${field} must be at least ${min} characters`,
    isString,
    (value) => value.length >= min
  );
}

/**
 * Require a string field to have maximum length.
 */
export function maxLength(field: string, max: number, message?: string): EntityValidationRule {
  return typedRule(
    'maxLength',
    field,
    message ?? `${field} must be at most ${max} characters`,
    isString,
    (value) => value.length <= max
  );
}

/**
 * Require a string field to match a pattern.
 */
export function pattern(
  field: string,
  regex: RegExp,
  description?: string,
  message?: string
): EntityValidationRule {
  return typedRule(
    'pattern',
    field,
    message ?? `${field} must match ${description || regex.toString()}`,
    isString,
    (value) => regex.test(value)
  );
}

/**
 * Require a numeric field to be within range.
 */
export function range(field: string, min: number, max: number, message?: string): EntityValidationRule {
  return typedRule(
    'range',
    field,
    message ?? `${field} must be between ${min} and ${max}`,
    isNumber,
    (value) => value >= min && value <= max
  );
}

/**
 * Builds a rule that applies a numeric bound to a field. A non-number value passes.
 * A number runs `passes`. The message is `message` when given, else `defaultMessage`.
 *
 * @param name - Rule name recorded on the result (e.g. `min`)
 * @param field - Field path to read
 * @param passes - Predicate applied to numeric values
 * @param defaultMessage - Message used when no custom message is supplied
 * @param message - Optional custom message
 */
function numericBoundRule(
  name: string,
  field: string,
  passes: (value: number) => boolean,
  defaultMessage: string,
  message?: string
): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name,
    field,
    message: message ?? defaultMessage,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      if (typeof value !== 'number') return { valid: true };
      return { valid: passes(value) };
    },
  };
}

/**
 * Require a numeric field to be at least a minimum value.
 */
export function min(field: string, minValue: number, message?: string): EntityValidationRule {
  return numericBoundRule(
    'min',
    field,
    (value) => value >= minValue,
    `${field} must be at least ${minValue}`,
    message
  );
}

/**
 * Require a numeric field to be at most a maximum value.
 */
export function max(field: string, maxValue: number, message?: string): EntityValidationRule {
  return numericBoundRule(
    'max',
    field,
    (value) => value <= maxValue,
    `${field} must be at most ${maxValue}`,
    message
  );
}

/**
 * Require a field to be one of specified values.
 */
export function oneOf<T>(field: string, values: T[], message?: string): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  const valueSet = values.length > 4 ? new Set<unknown>(values) : undefined;
  return {
    name: 'oneOf',
    field,
    message: message ?? `${field} must be one of: ${values.join(', ')}`,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      return { valid: valueSet ? valueSet.has(value) : values.includes(value as T) };
    },
  };
}

/**
 * Require array field to have minimum items.
 */
export function minItems(field: string, minCount: number, message?: string): EntityValidationRule {
  return typedRule(
    'minItems',
    field,
    message ?? `${field} must have at least ${minCount} items`,
    Array.isArray,
    (value) => value.length >= minCount
  );
}

/**
 * Require array field to have maximum items.
 */
export function maxItems(field: string, maxCount: number, message?: string): EntityValidationRule {
  return typedRule(
    'maxItems',
    field,
    message ?? `${field} must have at most ${maxCount} items`,
    Array.isArray,
    (value) => value.length <= maxCount
  );
}

/**
 * Require a field to be a valid email address.
 */
export function email(field: string, message?: string): EntityValidationRule {
  return typedRule(
    'email',
    field,
    message ?? `${field} must be a valid email address`,
    isString,
    (value) => EMAIL_REGEX.test(value)
  );
}

/**
 * Require a field to be a valid URL.
 */
export function url(field: string, message?: string): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'url',
    field,
    message: message ?? `${field} must be a valid URL`,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      if (typeof value !== 'string') return { valid: true };
      try {
        new URL(value);
        return { valid: true };
      } catch {
        return { valid: false };
      }
    },
  };
}

/**
 * Require a field to be a valid ISO 8601 date string.
 */
export function isoDate(field: string, message?: string): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'isoDate',
    field,
    message: message ?? `${field} must be a valid ISO 8601 date`,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      if (typeof value !== 'string') return { valid: true };
      return { valid: !Number.isNaN(Date.parse(value)) };
    },
  };
}

/**
 * Require a field to be of a specific type.
 */
export function typeOf(
  field: string,
  expectedType: 'string' | 'number' | 'boolean' | 'object' | 'array',
  message?: string
): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'typeOf',
    field,
    message: message ?? `${field} must be of type ${expectedType}`,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      if (value === undefined || value === null) return { valid: true };

      if (expectedType === 'array') {
        return { valid: Array.isArray(value) };
      }

      return { valid: typeof value === expectedType };
    },
  };
}

/**
 * Custom validator with user-provided function.
 */
export function custom(
  field: string,
  validator: (value: unknown, entity: Entity) => boolean | Promise<boolean>,
  message: string
): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'custom',
    field,
    message,
    validate: async (entity: Entity): Promise<EntityRuleResult> => {
      const value = getValue(entity);
      const valid = await validator(value, entity);
      return { valid };
    },
  };
}

/**
 * Synchronous custom validator.
 */
export function customSync(
  field: string,
  validator: (value: unknown, entity: Entity) => boolean,
  message: string
): EntityValidationRule {
  const getValue = compileFieldAccessor(field);
  return {
    name: 'customSync',
    field,
    message,
    validate: (entity: Entity): EntityRuleResult => {
      const value = getValue(entity);
      const valid = validator(value, entity);
      return { valid };
    },
  };
}

/**
 * Create a warning (non-blocking) version of a rule.
 */
export function asWarning(rule: EntityValidationRule): EntityValidationRule {
  return { ...rule, severity: 'warning' };
}

/**
 * Combine multiple rules for the same field.
 */
export function all(...rules: EntityValidationRule[]): EntityValidationRule[] {
  return rules;
}

/**
 * Conditionally apply a rule based on a predicate.
 */
export function when(
  predicate: (entity: Entity) => boolean,
  rule: EntityValidationRule
): EntityValidationRule {
  return {
    ...rule,
    name: `conditional:${rule.name}`,
    validate: (entity: Entity): EntityRuleResult | Promise<EntityRuleResult> => {
      if (!predicate(entity)) {
        return { valid: true }; // Skip validation if predicate is false
      }
      return rule.validate(entity);
    },
  };
}
