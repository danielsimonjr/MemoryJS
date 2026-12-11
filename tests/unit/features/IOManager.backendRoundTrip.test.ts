import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { OPTIONAL_PERSISTED_ENTITY_FIELDS } from '../../../src/core/persistedEntityFields.js';
import type { Entity, Relation } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
const TYPED: Record<string, unknown> = {
  id: 'id-1', tags: ['t1'], importance: 4, parentId: 'P', projectId: 'proj', version: 2, parentEntityName: 'PE',
  rootEntityName: 'RE', isLatest: true, supersededBy: 'S', causedByFailureId: 'F', contentHash: 'a'.repeat(64),
  ttl: 60000, confidence: 0.5, validFrom: ISO, validUntil: ISO,
  observationMeta: [{ content: 'o', recordedAt: ISO, sourceRef: 'c-1', meta: { k: ['v'] } }],
  lifecycleStatus: 'published', memoryType: 'episodic', agentId: 'ag', visibility: 'shared', confirmationCount: 3,
  accessCount: 2, source: { agent: 'x' }, allowedRoles: ['admin'], visibleFrom: ISO, visibleUntil: ISO,
  trigger: { kind: 'time', at: ISO }, action: { kind: 'inject-context' }, lifecycle: { status: 'pending', fireCount: 0 },
  maxFireCount: 2, cancelOnEvent: { text: 'cancel' }, isWorkingMemory: true, markedForPromotion: false,
  relatedSessionIds: ['s1'], failureCauses: ['c1'], memoryCount: 5, consolidatedCount: 1, decayRate: 0.1,
};
const valueFor = (key: string): unknown => TYPED[key] ?? (key.endsWith('Record') || key === 'exclusionRule' ? { key, n: 1 } : `v-${key}`);

describe.each(['jsonl', 'sqlite'] as const)('IOManager JSON export and import on the %s backend', backend => {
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
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `mjs-backend-${backend}-`));
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('brings back every stored entity field and every relation field', async () => {
    const entity: Record<string, unknown> = {
      name: 'All', entityType: 't', observations: ['o'], createdAt: ISO, lastModified: ISO,
    };
    for (const key of OPTIONAL_PERSISTED_ENTITY_FIELDS) entity[key] = valueFor(key);
    const relation: Relation = {
      from: 'All', to: 'Other', relationType: 'r', createdAt: ISO, lastModified: ISO, weight: 0.4, confidence: 0.6,
      properties: { bidirectional: true, validFrom: ISO, validUntil: ISO, provenance: 'src' }, metadata: { n: 1, s: 'x' },
    };
    const other: Entity = { name: 'Other', entityType: 't', observations: [], createdAt: ISO, lastModified: ISO };

    const source = fresh();
    expect(source.storage.constructor.name).toBe(backend === 'jsonl' ? 'GraphStorage' : 'SQLiteStorage');
    await source.storage.saveGraph({ entities: [entity as unknown as Entity, other], relations: [relation] });
    const saved = await source.storage.loadGraph();
    const json = source.ioManager.exportGraph(saved, 'json');

    const target = fresh();
    const result = await target.ioManager.importGraph('json', json);
    expect(result.errors).toEqual([]);
    expect(result.entitiesAdded).toBe(2);
    expect(result.relationsAdded).toBe(1);
    const loaded = await target.storage.loadGraph();
    const out = loaded.entities.find(e => e.name === 'All') as unknown as Record<string, unknown>;
    const missing: string[] = [];
    for (const key of OPTIONAL_PERSISTED_ENTITY_FIELDS) {
      if (JSON.stringify(out[key]) !== JSON.stringify(entity[key])) missing.push(`${key}: ${JSON.stringify(out[key])}`);
    }
    expect(missing).toEqual([]);
    expect(loaded.relations[0]).toMatchObject(relation);
  });
});
