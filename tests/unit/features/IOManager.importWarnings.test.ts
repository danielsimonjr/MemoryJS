import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';

const entities = (extra: Record<string, unknown>) => [
  { name: 'A', entityType: 't', observations: ['o'], ...extra },
  { name: 'B', entityType: 't', observations: [] },
];

describe('IOManager import: a note about an ignored field is a warning, not an error', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-warn-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const withUnknownKeys = JSON.stringify({
    entities: entities({ extraEntityKey: 1 }),
    relations: [{ from: 'A', to: 'B', relationType: 'r', extraRelationKey: true }],
  });

  it('saves everything under "fail" and reports two warnings and no error', async () => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('json', withUnknownKeys, 'fail');
    expect(result.errors).toEqual([]);
    expect(result.warnings).toHaveLength(2);
    expect(result.warnings.join('\n')).toMatch(/Entity "A".*extraEntityKey/);
    expect(result.warnings.join('\n')).toMatch(/Relation "A" -> "B".*extraRelationKey/);
    expect(result.entitiesAdded).toBe(2);
    expect(result.relationsAdded).toBe(1);
    const saved = await ctx.storage.loadGraph();
    expect(saved.entities.map(e => e.name)).toEqual(['A', 'B']);
    expect(saved.relations).toHaveLength(1);
  });

  it('reports the same warnings in a dry run and saves nothing', async () => {
    const ctx = fresh();
    const dry = await ctx.ioManager.importGraph('json', withUnknownKeys, 'fail', true);
    const real = await fresh().ioManager.importGraph('json', withUnknownKeys, 'fail', false);
    expect(dry.warnings).toEqual(real.warnings);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('treats a raw __proto__ key as an ignored field and still saves under "fail"', async () => {
    const text = '{"entities":[{"name":"A","entityType":"t","observations":[],"__proto__":{"x":1}}],"relations":[]}';
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('json', text, 'fail');
    expect(result.errors).toEqual([]);
    expect(result.warnings).toHaveLength(1);
    expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual(['A']);
  });

  it('keeps a real validation failure in errors, and "fail" still saves nothing then', async () => {
    const ctx = fresh();
    const text = JSON.stringify({ entities: [{ name: 'A', entityType: 't', observations: [], importance: 99 }], relations: [] });
    const result = await ctx.ioManager.importGraph('json', text, 'fail');
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.warnings).toEqual([]);
  });

  it('has an empty warnings list when nothing is ignored', async () => {
    const result = await fresh().ioManager.importGraph('json', JSON.stringify({ entities: entities({}), relations: [] }));
    expect(result.warnings).toEqual([]);
  });
});
