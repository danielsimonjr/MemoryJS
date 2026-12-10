/**
 * A plain object with an own `__proto__` key keeps that key through the copy and the digest helpers.
 *
 * `JSON.parse` creates `__proto__` as an own data property. An assignment `out['__proto__'] = v`
 * sets the prototype instead, so the key vanishes from the copy and from the digest input.
 */
import { describe, it, expect } from 'vitest';
import { deepCopyPlain } from '../../../src/utils/graphCopy.js';
import { canonicalKnowledgeJson } from '../../../src/agent/knowledge/knowledgeDigest.js';

const withProtoKey = (): Record<string, unknown> => JSON.parse('{"__proto__":{"polluted":true},"a":1}');

describe('own __proto__ keys', () => {
  it('deepCopyPlain keeps an own __proto__ key as data and leaves the prototype alone', () => {
    const copy = deepCopyPlain(withProtoKey());
    expect(Object.getPrototypeOf(copy)).toBe(Object.prototype);
    expect(Object.hasOwn(copy, '__proto__')).toBe(true);
    expect((copy as { polluted?: unknown }).polluted).toBeUndefined();
    expect(JSON.stringify(copy)).toBe('{"__proto__":{"polluted":true},"a":1}');
  });

  it('canonicalKnowledgeJson gives a different digest input when an own __proto__ key differs', () => {
    expect(canonicalKnowledgeJson(withProtoKey())).not.toBe(canonicalKnowledgeJson({ a: 1 }));
    expect(canonicalKnowledgeJson(withProtoKey())).toContain('"__proto__"');
  });
});
