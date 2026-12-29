/**
 * ObservationManager Group Commit Tests
 *
 * Verifies correctness, durability, error isolation, governance enforcement,
 * event ordering, and FIFO linearizability of coalesced concurrent
 * `addObservations` calls across both JSONL and SQLite backends.
 */

import { describe, it, expect, vi } from 'vitest';
import { ObservationManager } from '../../../src/core/ObservationManager.js';
import { EntityManager, type GovernanceAuditEvent } from '../../../src/core/EntityManager.js';
import type { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityNotFoundError } from '../../../src/utils/errors.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import type { GraphEvent, IGraphStorage } from '../../../src/types/types.js';
import { withBothBackends } from '../../helpers/tempStorage.js';

async function seed(storage: IGraphStorage): Promise<void> {
  await storage.saveGraph({
    entities: [
      { name: 'Alice', entityType: 'person', observations: ['Initial'] },
      { name: 'Bob', entityType: 'person', observations: ['Designer'] },
    ],
    relations: [],
  });
}

async function reloadFromDisk(storage: IGraphStorage) {
  storage.clearCache();
  return storage.loadGraph();
}

describe('ObservationManager group commit', () => {
  withBothBackends('coalesced concurrent addObservations', (backend) => {
    it('coalesces 100 concurrent addObservations into a single durable storage write', async () => {
      const storage = backend.create();
      await seed(storage);
      const om = new ObservationManager(storage as unknown as GraphStorage);

      const updateSpy = vi.spyOn(storage, 'updateEntities');
      const events: GraphEvent[] = [];
      storage.events!.onAny((e) => events.push(e));

      const results = await Promise.all(
        Array.from({ length: 100 }, (_, i) =>
          om.addObservations([{ entityName: 'Alice', contents: [`obs-${i}`] }]),
        ),
      );

      // Coalesced into a single atomic storage write.
      expect(updateSpy).toHaveBeenCalledTimes(1);
      expect(storage.graphMutex!.isLocked).toBe(false);

      // Every caller got its own exact return payload.
      for (let i = 0; i < 100; i++) {
        expect(results[i]).toEqual([{ entityName: 'Alice', addedObservations: [`obs-${i}`] }]);
      }

      // Events: entity:updated precedes all 100 observation:added events.
      const updatedIdx = events.findIndex((e) => e.type === 'entity:updated');
      const addedEvents = events.filter((e) => e.type === 'observation:added');
      expect(updatedIdx).toBeGreaterThanOrEqual(0);
      expect(addedEvents).toHaveLength(100);
      expect(events.findIndex((e) => e.type === 'observation:added')).toBeGreaterThan(updatedIdx);

      // Reload from disk to verify full durability.
      const loaded = await reloadFromDisk(storage);
      const alice = loaded.entities.find((e) => e.name === 'Alice')!;
      expect(alice.observations).toHaveLength(101);
      for (let i = 0; i < 100; i++) {
        expect(alice.observations).toContain(`obs-${i}`);
      }
    });

    it('deduplicates overlapping observations across concurrent calls in FIFO order', async () => {
      const storage = backend.create();
      await seed(storage);
      const om = new ObservationManager(storage as unknown as GraphStorage);

      const [r1, r2, r3] = await Promise.all([
        om.addObservations([{ entityName: 'Alice', contents: ['shared', 'first'] }]),
        om.addObservations([{ entityName: 'Alice', contents: ['shared', 'second'] }]),
        om.addObservations([{ entityName: 'Alice', contents: ['Initial', 'shared'] }]),
      ]);

      expect(r1[0].addedObservations).toEqual(['shared', 'first']);
      expect(r2[0].addedObservations).toEqual(['second']);
      expect(r3[0].addedObservations).toEqual([]);

      const alice = (await reloadFromDisk(storage)).entities.find((e) => e.name === 'Alice')!;
      expect(alice.observations).toEqual(['Initial', 'shared', 'first', 'second']);
    });

    it('isolates EntityNotFoundError and rolls back partial multi-entity batches without affecting siblings', async () => {
      const storage = backend.create();
      await seed(storage);
      const om = new ObservationManager(storage as unknown as GraphStorage);

      const settled = await Promise.allSettled([
        om.addObservations([{ entityName: 'Alice', contents: ['good-1'] }]),
        om.addObservations([{ entityName: 'Missing', contents: ['bad-1'] }]),
        om.addObservations([
          { entityName: 'Alice', contents: ['should-rollback'] },
          { entityName: 'Missing2', contents: ['bad-2'] },
        ]),
        om.addObservations([{ entityName: 'Bob', contents: ['good-2'] }]),
      ]);

      expect(settled[0].status).toBe('fulfilled');
      expect(settled[1].status).toBe('rejected');
      expect((settled[1] as PromiseRejectedResult).reason).toBeInstanceOf(EntityNotFoundError);
      expect(settled[2].status).toBe('rejected');
      expect((settled[2] as PromiseRejectedResult).reason).toBeInstanceOf(EntityNotFoundError);
      expect(settled[3].status).toBe('fulfilled');

      const graph = await reloadFromDisk(storage);
      expect(graph.entities.find((e) => e.name === 'Alice')!.observations).toEqual([
        'Initial',
        'good-1',
      ]);
      expect(graph.entities.find((e) => e.name === 'Bob')!.observations).toEqual([
        'Designer',
        'good-2',
      ]);
    });

    it('isolates GovernanceError denials and audits only accepted writes', async () => {
      const storage = backend.create();
      await seed(storage);
      const audits: GovernanceAuditEvent[] = [];
      const om = new ObservationManager(storage as unknown as GraphStorage, {
        canUpdate: (entity) => entity.name !== 'Bob',
        audit: (event) => {
          audits.push(event);
        },
      });

      const settled = await Promise.allSettled([
        om.addObservations([{ entityName: 'Alice', contents: ['allowed-1'] }]),
        om.addObservations([{ entityName: 'Bob', contents: ['denied-1'] }]),
        om.addObservations([{ entityName: 'Alice', contents: ['allowed-2'] }]),
      ]);

      expect(settled[0].status).toBe('fulfilled');
      expect(settled[1].status).toBe('rejected');
      expect((settled[1] as PromiseRejectedResult).reason).toBeInstanceOf(GovernanceError);
      expect(settled[2].status).toBe('fulfilled');

      expect(audits.map((a) => a.entityName)).toEqual(['Alice', 'Alice']);

      const graph = await reloadFromDisk(storage);
      expect(graph.entities.find((e) => e.name === 'Alice')!.observations).toEqual([
        'Initial',
        'allowed-1',
        'allowed-2',
      ]);
      expect(graph.entities.find((e) => e.name === 'Bob')!.observations).toEqual(['Designer']);
    });

    it('preserves strict FIFO linearizability when deleteEntities interleaves on graphMutex', async () => {
      const storage = backend.create();
      await seed(storage);
      const em = new EntityManager(storage as unknown as GraphStorage);
      const om = new ObservationManager(storage as unknown as GraphStorage);

      // Enqueue in the same tick: add (before) -> delete Alice -> add (after-1) -> add (after-2).
      // after-1 and after-2 MUST NOT coalesce ahead of deleteEntities.
      const pBefore = om.addObservations([{ entityName: 'Alice', contents: ['before-delete'] }]);
      const pDelete = em.deleteEntities(['Alice']);
      const pAfter1 = om.addObservations([{ entityName: 'Alice', contents: ['after-delete-1'] }]);
      const pAfter2 = om.addObservations([{ entityName: 'Alice', contents: ['after-delete-2'] }]);

      const [rBefore, rDelete, rAfter1, rAfter2] = await Promise.allSettled([
        pBefore,
        pDelete,
        pAfter1,
        pAfter2,
      ]);

      expect(rBefore.status).toBe('fulfilled');
      expect(rDelete.status).toBe('fulfilled');
      expect(rAfter1.status).toBe('rejected');
      expect((rAfter1 as PromiseRejectedResult).reason).toBeInstanceOf(EntityNotFoundError);
      expect(rAfter2.status).toBe('rejected');
      expect((rAfter2 as PromiseRejectedResult).reason).toBeInstanceOf(EntityNotFoundError);

      const graph = await reloadFromDisk(storage);
      expect(graph.entities.find((e) => e.name === 'Alice')).toBeUndefined();
    });

    it('propagates storage write failures to accepted callers while keeping validation errors intact', async () => {
      const storage = backend.create();
      await seed(storage);
      const om = new ObservationManager(storage as unknown as GraphStorage);

      const ioError = new Error('simulated disk full');
      vi.spyOn(storage, 'updateEntities').mockRejectedValueOnce(ioError);

      const settled = await Promise.allSettled([
        om.addObservations([{ entityName: 'Alice', contents: ['will-fail-io'] }]),
        om.addObservations([{ entityName: 'Missing', contents: ['not-found'] }]),
        om.addObservations([{ entityName: 'Bob', contents: ['also-fails-io'] }]),
      ]);

      expect(settled[0].status).toBe('rejected');
      expect((settled[0] as PromiseRejectedResult).reason).toBe(ioError);
      expect(settled[1].status).toBe('rejected');
      expect((settled[1] as PromiseRejectedResult).reason).toBeInstanceOf(EntityNotFoundError);
      expect(settled[2].status).toBe('rejected');
      expect((settled[2] as PromiseRejectedResult).reason).toBe(ioError);
      expect(storage.graphMutex!.isLocked).toBe(false);
    });

    it('supports fuzzy deduplication across coalesced concurrent calls', async () => {
      const storage = backend.create();
      await seed(storage);
      const om = new ObservationManager(storage as unknown as GraphStorage);
      const dedup = { enabled: true, similarityThreshold: 0.85, mergeStrategy: 'keep_longest' as const };

      const [r1, r2] = await Promise.all([
        om.addObservations([{ entityName: 'Alice', contents: ['Completed project Alpha'] }], dedup),
        om.addObservations(
          [{ entityName: 'Alice', contents: ['Completed project Alpha successfully'] }],
          dedup,
        ),
      ]);

      expect(r1[0].addedObservations).toEqual(['Completed project Alpha']);
      expect(r2[0].addedObservations).toEqual(['Completed project Alpha successfully']);

      const alice = (await reloadFromDisk(storage)).entities.find((e) => e.name === 'Alice')!;
      expect(alice.observations).toEqual(['Initial', 'Completed project Alpha successfully']);
    });
  });
});
