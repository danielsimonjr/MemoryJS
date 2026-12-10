/**
 * Sync index reads on a fresh storage.
 *
 * A first storage writes the records and closes. A second storage opens the same file, and each sync
 * index read must return the stored records before any await.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';
import type { IGraphStorage } from '../../../src/types/types.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const opened: IGraphStorage[] = [];
afterEach(() => {
  for (const s of opened.splice(0)) (s as { close?: () => void }).close?.();
  cleanupTempDirs();
});

const CASES = [
  { name: 'jsonl', path: makeTempJsonlPath, make: (p: string) => new GraphStorage(p) as unknown as IGraphStorage },
  { name: 'sqlite', path: makeTempSqlitePath, make: (p: string) => new SQLiteStorage(p) as unknown as IGraphStorage },
] as const;

for (const c of CASES) {
  describe(`sync index reads on a fresh storage [${c.name}]`, () => {
    async function seeded(): Promise<IGraphStorage> {
      const path = c.path();
      const first = c.make(path);
      await new EntityManager(first).createEntities([
        { name: 'alpha', entityType: 'person', observations: ['likes tea'] },
        { name: 'beta', entityType: 'person', observations: ['likes coffee'] },
      ]);
      await new RelationManager(first).createRelations([{ from: 'alpha', to: 'beta', relationType: 'knows' }]);
      (first as { close?: () => void }).close?.();
      const second = c.make(path);
      opened.push(second);
      return second;
    }

    it('every entity and relation accessor sees the stored records', async () => {
      const s = await seeded();
      expect(s.getEntityByName('alpha')?.name).toBe('alpha');
      expect(s.hasEntity('beta')).toBe(true);
      expect(s.getEntitiesByType('person').map((e) => e.name).sort()).toEqual(['alpha', 'beta']);
      expect(s.getEntityTypes()).toContain('person');
      expect(s.getLowercased('alpha')).toBeDefined();
      expect(s.getRelationsFrom('alpha')).toHaveLength(1);
      expect(s.getRelationsTo('beta')).toHaveLength(1);
      expect(s.getRelationsFor('alpha')).toHaveLength(1);
      expect(s.hasRelations('beta')).toBe(true);
    });

    it('a sync read on a missing file returns not-found', () => {
      const s = c.make(c.path());
      opened.push(s);
      expect(s.getEntityByName('alpha')).toBeUndefined();
      expect(s.hasRelations('alpha')).toBe(false);
    });

    it('a write after a sync read survives the async load that started before it', async () => {
      const s = await seeded();
      const load = s.ensureLoaded();
      const loadedBySyncRead = s.getEntityByName('alpha');
      await new EntityManager(s).createEntities([{ name: 'gamma', entityType: 'person', observations: [] }]);
      await load;
      // The async load must not replace the cache that the sync read built.
      expect(s.getEntityByName('alpha')).toBe(loadedBySyncRead);
      expect(s.getEntityByName('gamma')?.name).toBe('gamma');
      expect((await s.loadGraph()).entities.map((e) => e.name)).toContain('gamma');
    });
  });
}

describe('sync index reads in segment mode', () => {
  it('throw StorageNotLoadedError when segment files exist and nothing has loaded', async () => {
    const prev = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
    process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2';
    try {
      const path = makeTempJsonlPath();
      const empty = new GraphStorage(path);
      expect(empty.getEntityByName('alpha')).toBeUndefined();
      await new EntityManager(empty).createEntities([{ name: 'alpha', entityType: 'person', observations: [] }]);
      const fresh = new GraphStorage(path);
      expect(() => fresh.getEntityByName('alpha')).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
      await fresh.ensureLoaded();
      expect(fresh.getEntityByName('alpha')?.name).toBe('alpha');
    } finally {
      if (prev === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
      else process.env.MEMORY_STORAGE_SEGMENT_COUNT = prev;
    }
  });
});
