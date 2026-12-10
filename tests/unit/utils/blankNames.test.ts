import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { CreateEntitySchema, CreateRelationSchema, EntitySchema, RelationSchema } from '../../../src/utils/schemas.js';

// A name, a type, a relation endpoint or a tag that is empty after the trim is refused, as an empty one is.
describe('blank names are refused', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-blank-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('the entity and relation schemas refuse white space only', () => {
    expect(CreateEntitySchema.safeParse({ name: '  \t', entityType: 't', observations: [] }).success).toBe(false);
    expect(CreateEntitySchema.safeParse({ name: 'a', entityType: ' ', observations: [] }).success).toBe(false);
    expect(CreateEntitySchema.safeParse({ name: 'a', entityType: 't', observations: [], tags: [' '] }).success).toBe(false);
    expect(EntitySchema.safeParse({ name: ' ', entityType: 't', observations: [] }).success).toBe(false);
    expect(CreateRelationSchema.safeParse({ from: ' ', to: 'b', relationType: 'r' }).success).toBe(false);
    expect(RelationSchema.safeParse({ from: 'a', to: 'b', relationType: '  ' }).success).toBe(false);
    expect(CreateEntitySchema.safeParse({ name: ' a ', entityType: 't', observations: [] })).toMatchObject({ success: true, data: { name: 'a' } });
  });

  it('createEntities throws on a blank name and stores nothing', async () => {
    const ctx = fresh();
    await expect(ctx.entityManager.createEntities([{ name: '   ', entityType: 't', observations: [] }])).rejects.toThrow();
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('an entity that an earlier release stored under a blank name can still be read, changed, linked and deleted', async () => {
    const file = path.join(tmpDir, `stored-${counter++}.jsonl`);
    fs.writeFileSync(file, [
      JSON.stringify({ type: 'entity', name: '   ', entityType: 't', observations: ['o'] }),
      JSON.stringify({ type: 'entity', name: 'b', entityType: 't', observations: [] }),
      JSON.stringify({ type: 'relation', from: '   ', to: 'b', relationType: 'r' }),
    ].join('\n') + '\n');
    const ctx = new ManagerContext(file);
    expect(await ctx.entityManager.getEntity('   ')).not.toBeNull();
    await ctx.observationManager.deleteObservations([{ entityName: '   ', observations: ['o'] }]);
    await ctx.relationManager.deleteRelations([{ from: '   ', to: 'b', relationType: 'r' }]);
    await ctx.entityManager.deleteEntities(['   ']);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name)).toEqual(['b']);
    expect(graph.relations).toEqual([]);
  });

  it('each import format refuses a blank name', async () => {
    const json = JSON.stringify({ entities: [{ name: '  ', entityType: 't', observations: [] }], relations: [] });
    const csv = '# ENTITIES\nname,entityType,observations,createdAt,lastModified,tags,importance\n"  ",t,,,,,\n';
    const graphml = '<graphml><graph><node id="  "><data key="d0">t</data></node></graph></graphml>';
    for (const [format, data] of [['json', json], ['csv', csv], ['graphml', graphml]] as const) {
      const ctx = fresh();
      const result = await ctx.ioManager.importGraph(format, data);
      expect(result.errors.length, format).toBeGreaterThan(0);
      expect(result.errors.join('\n'), format).toMatch(/name cannot be empty/i);
      expect((await ctx.storage.loadGraph()).entities, format).toEqual([]);
    }
  });
});
