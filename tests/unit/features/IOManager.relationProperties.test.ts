import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity, Relation } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
// Parsed from text, so the two `__proto__` keys are own data. Both storage backends keep the whole object, so the
// typed keys of `RelationProperties` that the schema does not list (`source`, `method`, the counters, `custom`)
// and any other key must come back from an import.
const PROPERTIES_JSON =
  '{"bidirectional":true,"validFrom":"2024-01-01","provenance":"p","source":"s","method":"observed",' +
  '"confirmationCount":3,"contradictionCount":1,"custom":{"a":1,"nested":{"b":[1,2]},"__proto__":{"polluted":true}},' +
  '"extra":null,"__proto__":{"polluted":true}}';

describe.each(['jsonl', 'sqlite'] as const)('IOManager JSON import of relation properties on the %s backend', backend => {
  let tmpDir: string;
  const contexts: ManagerContext[] = [];
  let counter = 0;
  const fresh = (): ManagerContext => {
    const file = path.join(tmpDir, `memory-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`);
    const ctx = new ManagerContext({ storagePath: file, storageType: backend });
    contexts.push(ctx);
    return ctx;
  };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `mjs-relprops-${backend}-`));
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const entities = (): Entity[] => ['A', 'B'].map(name => ({ name, entityType: 't', observations: [], createdAt: ISO, lastModified: ISO }));

  it('keeps every key of relation properties, nested keys and an own __proto__ key included', async () => {
    const properties = JSON.parse(PROPERTIES_JSON) as Record<string, unknown>;
    const relation: Relation = { from: 'A', to: 'B', relationType: 'r', createdAt: ISO, lastModified: ISO, properties };

    const source = fresh();
    await source.storage.saveGraph({ entities: entities(), relations: [relation] });
    const saved = await source.storage.loadGraph();
    // The storage layer keeps the whole object.
    expect(JSON.stringify(saved.relations[0].properties)).toBe(PROPERTIES_JSON);

    const target = fresh();
    const result = await target.ioManager.importGraph('json', source.ioManager.exportGraph(saved, 'json'));
    expect(result.errors).toEqual([]);
    const loaded = (await target.storage.loadGraph()).relations[0].properties as Record<string, unknown>;
    expect(JSON.stringify(loaded)).toBe(PROPERTIES_JSON);
    expect(Object.getPrototypeOf(loaded)).toBe(Object.prototype);
    expect(Object.hasOwn(loaded, '__proto__')).toBe(true);
    expect((loaded as { polluted?: unknown }).polluted).toBeUndefined();
    expect(({} as { polluted?: unknown }).polluted).toBeUndefined();
  });

  it('names a relation whose typed property has the wrong type, with its endpoints', async () => {
    const text = JSON.stringify({
      entities: entities(),
      relations: [{ from: 'A', to: 'B', relationType: 'r', properties: { bidirectional: 'yes', custom: { k: 1 } } }],
    });
    const target = fresh();
    const result = await target.ioManager.importGraph('json', text);
    expect(result.errors.join('\n')).toMatch(/Relation "A" -> "B": .*bidirectional/);
    expect((await target.storage.loadGraph()).relations).toEqual([]);
  });
});
