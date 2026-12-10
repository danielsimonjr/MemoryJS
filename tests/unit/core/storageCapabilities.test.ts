/**
 * DES-1: storage capability guards. Real GraphStorage and SQLiteStorage
 * instances must satisfy the delta/lock guards; a minimal fake must not.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import {
  appendEntitiesWithFallback,
  appendRelationsWithFallback,
  hasDeltaPrimitives,
  hasWriteLock,
  withStorageWriteLock,
} from '../../../src/core/storageCapabilities.js';
import type { Entity, IGraphStorage, Relation } from '../../../src/types/index.js';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

describe('storageCapabilities (DES-1)', () => {
  let dir: string;

  beforeEach(async () => {
    dir = join(tmpdir(), `des1-caps-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    await fs.mkdir(dir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(dir, { recursive: true, force: true });
  });

  describe('hasDeltaPrimitives', () => {
    it('is true for a real GraphStorage', () => {
      const storage = new GraphStorage(join(dir, 'graph.jsonl'));
      expect(hasDeltaPrimitives(storage)).toBe(true);
    });

    it('is true for a real SQLiteStorage', () => {
      const storage = new SQLiteStorage(join(dir, 'graph.db'));
      try {
        expect(hasDeltaPrimitives(storage)).toBe(true);
      } finally {
        storage.close();
      }
    });

    it('is false for a minimal fake that lacks the batch primitives', () => {
      const fake = {
        loadGraph: async () => ({ entities: [], relations: [] }),
        getFilePath: () => join(dir, 'fake.jsonl'),
      } as unknown as IGraphStorage;
      expect(hasDeltaPrimitives(fake)).toBe(false);
    });

    it('is false when only some of the five primitives are present', () => {
      const partial = {
        appendEntities: async () => undefined,
        appendRelations: async () => undefined,
        updateEntities: async () => [],
        deleteEntities: async () => ({ deletedEntities: [], deletedRelations: [] }),
      } as unknown as IGraphStorage;
      expect(hasDeltaPrimitives(partial)).toBe(false);
    });
  });

  describe('hasWriteLock', () => {
    it('is true for real GraphStorage and SQLiteStorage', () => {
      const graph = new GraphStorage(join(dir, 'graph.jsonl'));
      const sqlite = new SQLiteStorage(join(dir, 'graph.db'));
      try {
        expect(hasWriteLock(graph)).toBe(true);
        expect(hasWriteLock(sqlite)).toBe(true);
      } finally {
        sqlite.close();
      }
    });

    it('is false for a fake without graphMutex', () => {
      const fake = { loadGraph: async () => ({ entities: [], relations: [] }) } as unknown as IGraphStorage;
      expect(hasWriteLock(fake)).toBe(false);
    });
  });

  describe('withStorageWriteLock', () => {
    it('serialises two concurrent callers on a real storage', async () => {
      const storage = new GraphStorage(join(dir, 'graph.jsonl'));
      const events: string[] = [];

      const run = (label: string, ms: number) =>
        withStorageWriteLock(storage, async () => {
          events.push(`${label}:start`);
          await sleep(ms);
          events.push(`${label}:end`);
          return label;
        });

      const results = await Promise.all([run('a', 30), run('b', 5)]);

      expect(results).toEqual(['a', 'b']);
      expect(events).toEqual(['a:start', 'a:end', 'b:start', 'b:end']);
    });

    it('releases the lock when the callback throws', async () => {
      const storage = new GraphStorage(join(dir, 'graph.jsonl'));
      await expect(
        withStorageWriteLock(storage, async () => {
          throw new Error('boom');
        }),
      ).rejects.toThrow('boom');

      const after = await withStorageWriteLock(storage, async () => 'free');
      expect(after).toBe('free');
    });

    it('runs immediately on a fake without graphMutex', async () => {
      const fake = {} as IGraphStorage;
      const value = await withStorageWriteLock(fake, async () => 42);
      expect(value).toBe(42);
    });
  });

  describe('appendEntitiesWithFallback', () => {
    const entities: Entity[] = [
      { name: 'A', entityType: 't', observations: [] },
      { name: 'B', entityType: 't', observations: [] },
    ];

    it('calls the batch primitive once and skips the single-item method', async () => {
      const appendEntities = vi.fn(async (_batch: Entity[]) => undefined);
      const appendEntity = vi.fn(async (_entity: Entity) => undefined);
      const storage = { appendEntities, appendEntity } as unknown as IGraphStorage;

      await appendEntitiesWithFallback(storage, entities);

      expect(appendEntities).toHaveBeenCalledTimes(1);
      expect(appendEntities).toHaveBeenCalledWith(entities);
      expect(appendEntity).not.toHaveBeenCalled();
    });

    it('appends one entity at a time, in order, when the batch primitive is absent', async () => {
      const order: string[] = [];
      const appendEntity = vi.fn(async (entity: Entity) => {
        order.push(`start:${entity.name}`);
        await sleep(entity.name === 'A' ? 10 : 0);
        order.push(`end:${entity.name}`);
      });
      const storage = { appendEntity } as unknown as IGraphStorage;

      await appendEntitiesWithFallback(storage, entities);

      expect(order).toEqual(['start:A', 'end:A', 'start:B', 'end:B']);
    });

    it('stops at the first single-item failure and rejects with that error', async () => {
      const appendEntity = vi.fn(async (entity: Entity) => {
        if (entity.name === 'A') throw new Error('append failed');
      });
      const storage = { appendEntity } as unknown as IGraphStorage;

      await expect(appendEntitiesWithFallback(storage, entities)).rejects.toThrow('append failed');
      expect(appendEntity).toHaveBeenCalledTimes(1);
    });

    it('propagates a batch rejection without calling the single-item method', async () => {
      const appendEntities = vi.fn(async () => {
        throw new Error('batch failed');
      });
      const appendEntity = vi.fn(async () => undefined);
      const storage = { appendEntities, appendEntity } as unknown as IGraphStorage;

      await expect(appendEntitiesWithFallback(storage, entities)).rejects.toThrow('batch failed');
      expect(appendEntity).not.toHaveBeenCalled();
    });

    it('is a no-op for an empty list on a storage without the batch primitive', async () => {
      const appendEntity = vi.fn(async () => undefined);
      const storage = { appendEntity } as unknown as IGraphStorage;

      await appendEntitiesWithFallback(storage, []);

      expect(appendEntity).not.toHaveBeenCalled();
    });
  });

  describe('appendRelationsWithFallback', () => {
    const relations: Relation[] = [
      { from: 'A', to: 'B', relationType: 'r' },
      { from: 'B', to: 'C', relationType: 'r' },
    ];

    it('calls the batch primitive once and skips the single-item method', async () => {
      const appendRelations = vi.fn(async (_batch: Relation[]) => undefined);
      const appendRelation = vi.fn(async (_relation: Relation) => undefined);
      const storage = { appendRelations, appendRelation } as unknown as IGraphStorage;

      await appendRelationsWithFallback(storage, relations);

      expect(appendRelations).toHaveBeenCalledTimes(1);
      expect(appendRelations).toHaveBeenCalledWith(relations);
      expect(appendRelation).not.toHaveBeenCalled();
    });

    it('appends one relation at a time, in order, when the batch primitive is absent', async () => {
      const order: string[] = [];
      const appendRelation = vi.fn(async (relation: Relation) => {
        order.push(`start:${relation.from}`);
        await sleep(relation.from === 'A' ? 10 : 0);
        order.push(`end:${relation.from}`);
      });
      const storage = { appendRelation } as unknown as IGraphStorage;

      await appendRelationsWithFallback(storage, relations);

      expect(order).toEqual(['start:A', 'end:A', 'start:B', 'end:B']);
    });

    it('stops at the first single-item failure and rejects with that error', async () => {
      const appendRelation = vi.fn(async (relation: Relation) => {
        if (relation.from === 'A') throw new Error('append failed');
      });
      const storage = { appendRelation } as unknown as IGraphStorage;

      await expect(appendRelationsWithFallback(storage, relations)).rejects.toThrow('append failed');
      expect(appendRelation).toHaveBeenCalledTimes(1);
    });

    it('propagates a batch rejection without calling the single-item method', async () => {
      const appendRelations = vi.fn(async () => {
        throw new Error('batch failed');
      });
      const appendRelation = vi.fn(async () => undefined);
      const storage = { appendRelations, appendRelation } as unknown as IGraphStorage;

      await expect(appendRelationsWithFallback(storage, relations)).rejects.toThrow('batch failed');
      expect(appendRelation).not.toHaveBeenCalled();
    });
  });
});
