import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { governStorage } from '../../../src/core/governedStorage.js';
import type { GovernanceHooks } from '../../../src/core/EntityManager.js';
import type { Entity, IGraphStorage } from '../../../src/types/index.js';

// No object that the governed view hands out is a live object of the storage cache: a change to it throws, so the
// cache and the file change only through a write that the policy decides.
describe.each(['jsonl', 'sqlite'] as const)('governed read guard on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const savedEnv = process.env.NODE_ENV;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-read-guard-${backend}-`));
  });
  afterEach(() => {
    process.env.NODE_ENV = savedEnv;
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  const entity = (name: string, extra: Partial<Entity> = {}): Entity =>
    ({ name, entityType: 'note', observations: [`about ${name}`], ...extra }) as Entity;

  async function setup(hooks: GovernanceHooks = { canUpdate: e => e.name !== 'theirs' }) {
    const file = path.join(tmpDir, `m-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`);
    const ctx = new ManagerContext({ storagePath: file, storageType: backend });
    contexts.push(ctx);
    const raw = ctx.storage;
    await raw.saveGraph({
      entities: [entity('mine'), entity('theirs', { visibility: 'private', agentId: 'owner', allowedRoles: ['a'] } as Partial<Entity>)],
      relations: [{ from: 'mine', to: 'theirs', relationType: 'knows' }],
    });
    return { raw, view: governStorage(raw, () => hooks) };
  }

  const theirs = (raw: IGraphStorage) => raw.getEntityByName('theirs') as Entity & { visibility?: string };

  for (const mode of ['test', 'production']) {
    it(`[${mode}] the entities that updateEntities and renameEntity return are frozen copies`, async () => {
      process.env.NODE_ENV = mode;
      const { raw, view } = await setup({});
      const updated = (await view.updateEntities!([{ name: 'mine', updates: { importance: 3 } }])) as unknown as Entity[] | undefined;
      if (Array.isArray(updated) && updated[0]) {
        expect(() => { (updated[0] as { importance?: number }).importance = 9; }).toThrow(TypeError);
        expect(raw.getEntityByName('mine')!.importance).toBe(3);
      }
      const renamed = await view.renameEntity!('mine', 'renamed');
      expect(() => { renamed.observations.push('changed in place'); }).toThrow(TypeError);
      expect(raw.getEntityByName('renamed')!.observations).toEqual(['about mine']);
    });

    it(`[${mode}] an event that a listener of the view receives carries a frozen copy`, async () => {
      process.env.NODE_ENV = mode;
      const { raw, view } = await setup({});
      const seen: Entity[] = [];
      const offAny = view.events!.onAny(event => {
        const e = (event as { entity?: Entity }).entity;
        if (e) seen.push(e);
      });
      const offOne = view.events!.on('entity:created', event => { seen.push(event.entity); });
      await view.appendEntity(entity('fresh'));
      offAny();
      offOne();
      expect(seen).toHaveLength(2);
      for (const e of seen) expect(() => { e.observations.push('changed in place'); }).toThrow(TypeError);
      expect(raw.getEntityByName('fresh')!.observations).toEqual(['about fresh']);
      await view.appendEntity(entity('after-off'));
      expect(seen).toHaveLength(2);
    });

    it(`[${mode}] a policy hook gets frozen copies, so it cannot change the cache`, async () => {
      process.env.NODE_ENV = mode;
      const frozenArguments: boolean[] = [];
      const tamper = (e: Entity): boolean => {
        frozenArguments.push(Object.isFrozen(e) && Object.isFrozen(e.observations));
        try { (e as { visibility?: string }).visibility = 'public'; } catch { /* frozen */ }
        try { e.observations.push('hook'); } catch { /* frozen */ }
        return true;
      };
      const { raw, view } = await setup({ canUpdate: tamper, canDelete: tamper });
      await view.updateEntity('theirs', { importance: 1 });
      await view.appendRelation({ from: 'theirs', to: 'mine', relationType: 'sees' });
      await view.deleteEntities!(['mine']);
      expect(frozenArguments.length).toBeGreaterThanOrEqual(4);
      expect(frozenArguments.every(Boolean)).toBe(true);
      expect(theirs(raw).visibility).toBe('private');
      expect(theirs(raw).observations).toEqual(['about theirs']);
    });

    it(`[${mode}] a list that a caller writes stays the caller's: a later change of it does not reach the cache`, async () => {
      process.env.NODE_ENV = mode;
      const { raw, view } = await setup({});
      const observations = ['written'];
      await view.updateEntity('mine', { observations });
      const tags = ['t'];
      await view.updateEntities!([{ name: 'mine', updates: { tags } }]);
      observations.push('changed later');
      tags.push('changed later');
      expect(raw.getEntityByName('mine')!.observations).toEqual(['written']);
      expect(raw.getEntityByName('mine')!.tags).toEqual(['t']);
    });

    it(`[${mode}] a read after a write through any door shows the stored state`, async () => {
      process.env.NODE_ENV = mode;
      const { raw, view } = await setup({});
      const names = async () => (await view.loadGraph()).entities.map(e => `${e.name}:${e.importance ?? '-'}`);
      const relationCount = async () => (await view.loadGraph()).relations.length;
      await view.loadGraph();
      await raw.updateEntity('theirs', { importance: 4 });
      expect(await names()).toEqual(['mine:-', 'theirs:4']);
      expect(view.getEntityByName('theirs')!.importance).toBe(4);
      expect(view.getEntitiesByType('note').map(e => e.name)).toEqual(['mine', 'theirs']);
      await raw.appendEntity(entity('added'));
      expect(view.getEntitiesByType('note').map(e => e.name)).toEqual(['mine', 'theirs', 'added']);
      await raw.updateEntity('added', { entityType: 'other' });
      expect(view.getEntitiesByType('note').map(e => e.name)).toEqual(['mine', 'theirs']);
      await raw.updateEntity('added', { entityType: 'note' });
      const listed = view.getEntitiesByType('note');
      listed.pop();
      expect(view.getEntitiesByType('note')).toHaveLength(3);
      await view.updateEntity('mine', { importance: 2 });
      expect(await names()).toEqual(['mine:2', 'theirs:4', 'added:-']);
      await raw.appendRelation({ from: 'added', to: 'mine', relationType: 'r' });
      expect(await relationCount()).toBe(2);
      await raw.deleteRelations!([{ from: 'mine', to: 'theirs', relationType: 'knows' }]);
      expect((await view.loadGraph()).relations.map(r => r.from)).toEqual(['added']);
      await raw.deleteEntities!(['added']);
      expect(await names()).toEqual(['mine:2', 'theirs:4']);
      // A failed write leaves the read state as it was.
      await expect(raw.renameEntity!('mine', 'theirs')).rejects.toThrow();
      expect(await names()).toEqual(['mine:2', 'theirs:4']);
      for (let i = 0; i < 100; i++) await raw.updateEntity('mine', { importance: i % 10 });
      for (let i = 0; i < 70; i++) await raw.appendEntity(entity(`bulk${i}`));
      for (let i = 0; i < 70; i++) await raw.updateEntity(`bulk${i}`, { importance: 1 });
      const graph = await view.loadGraph();
      expect(graph.entities).toHaveLength(72);
      expect(graph.entities.every(e => e.name === 'mine' || e.name === 'theirs' || e.importance === 1)).toBe(true);
      expect(graph.entities[0].importance).toBe(9);
    });

    it(`[${mode}] readers and a saved graph never carry an unasked change of a protected entity`, async () => {
      process.env.NODE_ENV = mode;
      const { raw, view } = await setup();
      const readers: Array<() => unknown> = [
        () => view.getEntityByName('theirs'),
        () => view.getEntitiesByType('note').find(e => e.name === 'theirs'),
        () => view.cachedGraph?.entities.find(e => e.name === 'theirs'),
      ];
      for (const read of readers) {
        const e = read() as Entity & { allowedRoles?: string[] };
        if (!e) continue;
        expect(() => { e.allowedRoles!.push('intruder'); }).toThrow(TypeError);
        expect(() => { (e as { visibility?: string }).visibility = 'public'; }).toThrow(TypeError);
        expect(() => { Object.setPrototypeOf(e, {}); }).toThrow(TypeError);
      }
      const relation = view.getRelationsFor('theirs')[0];
      expect(() => { (relation as { relationType: string }).relationType = 'x'; }).toThrow(TypeError);
      const graph = await view.loadGraph();
      expect(() => { (graph.entities[1] as Entity).observations.length = 0; }).toThrow(TypeError);
      await view.saveGraph(await view.getGraphForMutation());
      expect(theirs(raw).visibility).toBe('private');
      expect(theirs(raw).allowedRoles).toEqual(['a']);
    });
  }
});
