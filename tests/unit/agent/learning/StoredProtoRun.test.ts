/**
 * A run that old code stored with the task id `__proto__` cannot be scored: an assignment to that key
 * sets the prototype and creates no entry. The run must not continue silently. `next`, `submit` and
 * `plan` throw an error that names the run and the id, and `abort` still works, so the run can be ended.
 *
 * The fixture starts a run with a plain id and renames the id in the stored state and task records,
 * because the public start refuses `__proto__`.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import type { LearningTrace } from '../../../../src/agent/learning/LearningTrace.js';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';
import { makeRepo, makeTraces, scriptedEditor, stubDiagnoser, taskFor } from './leafFixtures.js';
import { buildRecursive, splitBySize } from './recursiveFixtures.js';

afterEach(() => cleanupTempDirs());

const PLAIN = 'victim-task';
const options = { taskIds: [PLAIN], tasks: [taskFor(PLAIN, 'x')], budget: { maxRounds: 1 } };

/** Rewrite the stored state and task records of a run so that its task id is `__proto__`, as old code could store it. */
async function storeAsProto(storage: GraphStorage, traces: LearningTrace, traceId: string): Promise<void> {
  const state = await traces.readState(traceId);
  const tasks = await traces.readTasks(traceId);
  const entity = storage.getEntityByName(traceId)!;
  const kept = entity.observations.filter((o) => !o.startsWith('[leaf-tasks') && !o.startsWith('[leaf-state'));
  await storage.updateEntity(traceId, { observations: kept });
  await traces.writeTasks(traceId, tasks!.replaceAll(PLAIN, '__proto__'));
  await traces.writeState(traceId, state!.replaceAll(PLAIN, '__proto__'));
}

const named = (traceId: string) => new RegExp(`stored run ${traceId} has the task id __proto__`);

describe('a stored run with the task id __proto__', () => {
  it('throws on next and submit, and abort ends the run', async () => {
    const storage = new GraphStorage(makeTempJsonlPath());
    const traces = makeTraces(storage);
    const learner = new LeafLearner({
      repository: makeRepo(storage),
      traces,
      diagnoser: stubDiagnoser,
      editor: scriptedEditor([]),
    });
    const { traceId } = await learner.start(options);
    await storeAsProto(storage, traces, traceId);

    await expect(learner.next(traceId)).rejects.toThrow(named(traceId));
    const payload = JSON.parse('{"__proto__":{"answer":"x","traceAddrs":[]}}') as Record<string, never>;
    await expect(learner.submit(traceId, 'solve', payload)).rejects.toThrow(named(traceId));

    expect((await learner.state(traceId)).traceId).toBe(traceId);
    const aborted = await learner.abort(traceId);
    expect(aborted.phase).toBe('done');
    expect((await learner.state(traceId)).phase).toBe('done');
  });

  it('throws from plan() with the run and the id', async () => {
    const storage = new GraphStorage(makeTempJsonlPath());
    const built = buildRecursive(storage, { split: splitBySize(1) });
    const { traceId } = await built.learner.start(options);
    await storeAsProto(storage, built.traces, traceId);

    await expect(built.learner.plan(traceId)).rejects.toThrow(named(traceId));
  });
});
