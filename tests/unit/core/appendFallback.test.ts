/**
 * Characterization tests for the append fallback in EntityManager and
 * RelationManager. A storage without the batch primitive must receive one
 * single-item append per new item, in input order. A storage with it must
 * receive one batch call.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';

/** Hide the batch primitives of a real storage, as an older third-party backend would. */
function withoutBatchPrimitives(storage: GraphStorage): GraphStorage {
  const mutable = storage as unknown as Record<string, unknown>;
  mutable.appendEntities = undefined;
  mutable.appendRelations = undefined;
  return storage;
}

describe('append fallback at the manager call sites', () => {
  let dir: string;
  let storage: GraphStorage;

  beforeEach(async () => {
    dir = join(tmpdir(), `append-fallback-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    await fs.mkdir(dir, { recursive: true });
    storage = new GraphStorage(join(dir, 'graph.jsonl'));
  });

  afterEach(async () => {
    await fs.rm(dir, { recursive: true, force: true });
  });

  describe('EntityManager.createEntities', () => {
    it('appends each new entity through appendEntity, in order, without the batch primitive', async () => {
      withoutBatchPrimitives(storage);
      const single = vi.spyOn(storage, 'appendEntity');
      const manager = new EntityManager(storage);

      const created = await manager.createEntities([
        { name: 'A', entityType: 't', observations: ['one'] },
        { name: 'B', entityType: 't', observations: ['two'] },
        { name: 'C', entityType: 't', observations: ['three'] },
      ]);

      expect(created.map(e => e.name)).toEqual(['A', 'B', 'C']);
      expect(single.mock.calls.map(call => call[0].name)).toEqual(['A', 'B', 'C']);
      const loaded = await storage.loadGraph();
      expect(loaded.entities.map(e => e.name).sort()).toEqual(['A', 'B', 'C']);
    });

    it('makes one batch call and no single-item call when the batch primitive exists', async () => {
      const batch = vi.spyOn(storage, 'appendEntities');
      const single = vi.spyOn(storage, 'appendEntity');
      const manager = new EntityManager(storage);

      await manager.createEntities([
        { name: 'A', entityType: 't', observations: [] },
        { name: 'B', entityType: 't', observations: [] },
      ]);

      expect(batch).toHaveBeenCalledTimes(1);
      expect(batch.mock.calls[0]![0].map(e => e.name)).toEqual(['A', 'B']);
      expect(single).not.toHaveBeenCalled();
    });
  });

  describe('RelationManager.createRelations', () => {
    async function seedEntities(): Promise<void> {
      await new EntityManager(storage).createEntities([
        { name: 'A', entityType: 't', observations: [] },
        { name: 'B', entityType: 't', observations: [] },
        { name: 'C', entityType: 't', observations: [] },
      ]);
    }

    it('appends each new relation through appendRelation, in order, without the batch primitive', async () => {
      await seedEntities();
      withoutBatchPrimitives(storage);
      const single = vi.spyOn(storage, 'appendRelation');
      const manager = new RelationManager(storage);

      const created = await manager.createRelations([
        { from: 'A', to: 'B', relationType: 'r' },
        { from: 'B', to: 'C', relationType: 'r' },
      ]);

      expect(created.map(r => `${r.from}>${r.to}`)).toEqual(['A>B', 'B>C']);
      expect(single.mock.calls.map(call => `${call[0].from}>${call[0].to}`)).toEqual(['A>B', 'B>C']);
      const loaded = await storage.loadGraph();
      expect(loaded.relations.map(r => `${r.from}>${r.to}`).sort()).toEqual(['A>B', 'B>C']);
    });

    it('makes one batch call and no single-item call when the batch primitive exists', async () => {
      await seedEntities();
      const batch = vi.spyOn(storage, 'appendRelations');
      const single = vi.spyOn(storage, 'appendRelation');
      const manager = new RelationManager(storage);

      await manager.createRelations([
        { from: 'A', to: 'B', relationType: 'r' },
        { from: 'B', to: 'C', relationType: 'r' },
      ]);

      expect(batch).toHaveBeenCalledTimes(1);
      expect(batch.mock.calls[0]![0].map(r => `${r.from}>${r.to}`)).toEqual(['A>B', 'B>C']);
      expect(single).not.toHaveBeenCalled();
    });
  });
});
