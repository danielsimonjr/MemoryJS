import { describe, it, expect } from 'vitest';
import { z } from '../../../src/utils/schema.js';
import { EntitySchema, CreateEntitySchema, RelationSchema } from '../../../src/utils/schemas.js';

describe('ObjectSchema.shape', () => {
  it('returns the field schemas by name', () => {
    const name = z.string();
    const count = z.number().optional();
    const schema = z.object({ name, count });
    expect(Object.keys(schema.shape)).toEqual(['name', 'count']);
    expect(schema.shape.name).toBe(name);
    expect(schema.shape.count).toBe(count);
  });

  it('is kept by strict, strip and passthrough', () => {
    const base = z.object({ a: z.string() });
    for (const schema of [base.strict(), base.strip(), base.passthrough()]) {
      expect(Object.keys(schema.shape)).toEqual(['a']);
    }
  });

  it('gives a schema that parses the field value', () => {
    const schema = z.object({ n: z.number() });
    expect(schema.shape.n.safeParse(1).success).toBe(true);
    expect(schema.shape.n.safeParse('x').success).toBe(false);
  });

  it('lists the fields of the entity and relation schemas', () => {
    expect(Object.keys(EntitySchema.shape)).toEqual([
      'id', 'name', 'entityType', 'observations', 'createdAt', 'lastModified', 'tags', 'importance', 'parentId', 'contentHash',
    ]);
    expect(Object.keys(RelationSchema.shape)).toEqual([
      'from', 'to', 'relationType', 'createdAt', 'lastModified', 'weight', 'confidence', 'properties', 'metadata',
    ]);
    expect(Object.keys(CreateEntitySchema.shape)).toContain('observationMeta');
  });
});
