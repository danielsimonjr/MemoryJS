/**
 * Criterion ids in a rubric and in submitted judge results. A new run refuses a rubric that repeats a criterion
 * id. The leaf learner accepts at most as many results for one id as the task rubric declares for it: a rubric
 * that declares an id once rejects a repeated result; a stored run whose rubric already repeats an id (stored
 * before the rule) keeps loading and accepts one result for each criterion.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { taskRecordsJson } from '../../../../src/agent/learning/LeafLearnerStore.js';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import type { Criterion, TaskRecord } from '../../../../src/types/learning.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';
import { makeRepo, makeTraces, scriptedEditor, stubDiagnoser } from './leafFixtures.js';

afterEach(() => cleanupTempDirs());

const fact = (id: string, expected: string): Criterion => ({ id, text: id, kind: 'fact', expected });

function makeLearner(): { learner: LeafLearner; traces: ReturnType<typeof makeTraces>; storage: GraphStorage } {
  const storage = new GraphStorage(makeTempJsonlPath());
  const traces = makeTraces(storage);
  const learner = new LeafLearner({
    repository: makeRepo(storage),
    traces,
    diagnoser: stubDiagnoser,
    editor: scriptedEditor([]),
  });
  return { learner, traces, storage };
}

const taskWith = (rubric: Criterion[]): TaskRecord => ({ id: 't1', input: 'question', category: 'general', rubric });

/**
 * Start a one-task run and answer its solve step, so the next step is the judge step. `storedRubric` replaces the
 * stored task after the start, which is how a run stored before the rule looks: `start` refuses a repeated id.
 */
async function startAtJudgeStep(
  rubric: Criterion[],
  storedRubric?: Criterion[],
): Promise<{ learner: LeafLearner; traceId: string }> {
  const { learner, traces, storage } = makeLearner();
  const { traceId } = await learner.start({ taskIds: ['t1'], tasks: [taskWith(rubric)], budget: { maxRounds: 2 } });
  if (storedRubric) {
    // `writeTasks` refuses a second write, so drop the stored task chunks first.
    const entity = storage.getEntityByName(traceId)!;
    const kept = entity.observations.filter((o) => !o.startsWith('[leaf-tasks'));
    await storage.updateEntity(traceId, { observations: kept });
    await traces.writeTasks(traceId, taskRecordsJson([taskWith(storedRubric)]));
  }
  await learner.next(traceId);
  await learner.submit(traceId, 'solve', { t1: { answer: 'yes', traceAddrs: [] } });
  const step = await learner.next(traceId);
  expect(step.kind).toBe('judge');
  return { learner, traceId };
}

describe('LeafLearner.start with a rubric that repeats a criterion id', () => {
  it('refuses the rubric and names the id and the task', async () => {
    const { learner } = makeLearner();
    await expect(
      learner.start({ taskIds: ['t1'], tasks: [taskWith([fact('c1', 'a'), fact('c1', 'b')])], budget: { maxRounds: 1 } }),
    ).rejects.toThrow(/duplicate criterion id c1 in the rubric of task t1/);
  });

  it('refuses the rubric in learn() before it solves anything', async () => {
    const { learner } = makeLearner();
    let solves = 0;
    const solver = {
      solve: async () => {
        solves += 1;
        return { answer: 'a', traceAddrs: [] };
      },
    };
    await expect(
      learner.learn(
        { taskIds: ['t1'], tasks: [taskWith([fact('c1', 'a'), fact('c1', 'b')])], budget: { maxRounds: 1 } },
        { solver: solver as never, judge: { judge: async () => [] } },
      ),
    ).rejects.toThrow(/duplicate criterion id c1/);
    expect(solves).toBe(0);
  });
});

describe('LeafLearner judge results with a repeated criterion id', () => {
  it('rejects a second result for an id that the rubric declares once', async () => {
    const { learner, traceId } = await startAtJudgeStep([fact('c', 'yes')]);
    await expect(
      learner.submit(traceId, 'judge', {
        t1: [
          { criterionId: 'c', pass: false },
          { criterionId: 'c', pass: true },
        ],
      }),
    ).rejects.toThrow(/duplicate criterionId c/);
  });

  it('accepts one result for each criterion of a rubric that repeats an id', async () => {
    const { learner, traceId } = await startAtJudgeStep([fact('c', 'yes'), fact('d', 'no')], [fact('c', 'yes'), fact('c', 'no')]);
    await expect(
      learner.submit(traceId, 'judge', {
        t1: [
          { criterionId: 'c', pass: true },
          { criterionId: 'c', pass: false },
        ],
      }),
    ).resolves.toBeDefined();
  });

  it('rejects more results for an id than a repeating rubric declares', async () => {
    const { learner, traceId } = await startAtJudgeStep([fact('c', 'yes'), fact('d', 'no')], [fact('c', 'yes'), fact('c', 'no')]);
    await expect(
      learner.submit(traceId, 'judge', {
        t1: [
          { criterionId: 'c', pass: true },
          { criterionId: 'c', pass: false },
          { criterionId: 'c', pass: true },
        ],
      }),
    ).rejects.toThrow(/duplicate criterionId c/);
  });
});
