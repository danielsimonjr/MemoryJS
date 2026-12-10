/**
 * LearningTrace.readState and readTasks: both return the stored chunk text, or `undefined` for
 * an unknown trace, a trace without that record, and an entity that is not a learning trace.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../../src/core/EntityManager.js';
import { RelationManager } from '../../../../src/core/RelationManager.js';
import { LearningTrace } from '../../../../src/agent/learning/LearningTrace.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

async function openTrace(): Promise<{ traces: LearningTrace; id: string; storage: GraphStorage }> {
  const storage = new GraphStorage(makeTempJsonlPath());
  const entityManager = new EntityManager(storage as never);
  const traces = new LearningTrace(storage, { entityManager, relationManager: new RelationManager(storage as never) });
  const id = await traces.create({
    learnerKind: 'leaf',
    round: 0,
    subsetLabel: 'all',
    actions: [],
    revisionIds: [],
    metrics: { tasks: 0, allPass: 0, meanCriteria: 0, byCategory: {} },
  });
  await entityManager.createEntities([{ name: 'plain', entityType: 'note', observations: ['x'] }]);
  return { traces, id, storage };
}

describe('LearningTrace readState / readTasks', () => {
  it('return undefined for a trace that has no state and no tasks', async () => {
    const { traces, id } = await openTrace();
    expect(await traces.readState(id)).toBeUndefined();
    expect(await traces.readTasks(id)).toBeUndefined();
  });

  it('return undefined for an unknown name and for an entity that is not a trace', async () => {
    const { traces } = await openTrace();
    for (const name of ['no-such-trace', 'plain']) {
      expect(await traces.readState(name)).toBeUndefined();
      expect(await traces.readTasks(name)).toBeUndefined();
    }
  });

  it('return each stored text, also when it spans several chunks, and keep the two apart', async () => {
    const { traces, id } = await openTrace();
    const state = JSON.stringify({ schema: 1, pad: 'a'.repeat(12000) });
    const tasks = JSON.stringify([{ id: 't1', pad: 'b'.repeat(9000) }]);
    await traces.writeState(id, state);
    await traces.writeTasks(id, tasks);
    expect(await traces.readState(id)).toBe(state);
    expect(await traces.readTasks(id)).toBe(tasks);
  });

  it('see writes that are queued inside a batch', async () => {
    const { traces, id } = await openTrace();
    await traces.batch(id, async () => {
      await traces.writeState(id, '{"queued":true}');
      await traces.writeTasks(id, '[]');
      expect(await traces.readState(id)).toBe('{"queued":true}');
      expect(await traces.readTasks(id)).toBe('[]');
    });
    expect(await traces.readState(id)).toBe('{"queued":true}');
  });
});
