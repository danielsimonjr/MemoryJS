/**
 * Criterion ids in submitted judge results: the leaf learner accepts at most as many results for one id
 * as the task rubric declares for it. A rubric that declares an id once rejects a repeated result; a rubric
 * that already repeats an id (a run stored before the rule) keeps accepting one result for each criterion.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import type { Criterion, TaskRecord } from '../../../../src/types/learning.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';
import { makeRepo, makeTraces, scriptedEditor, stubDiagnoser } from './leafFixtures.js';

afterEach(() => cleanupTempDirs());

const fact = (id: string, expected: string): Criterion => ({ id, text: id, kind: 'fact', expected });

/** Start a one-task run and answer its solve step, so the next step is the judge step. */
async function startAtJudgeStep(rubric: Criterion[]): Promise<{ learner: LeafLearner; traceId: string }> {
  const storage = new GraphStorage(makeTempJsonlPath());
  const learner = new LeafLearner({
    repository: makeRepo(storage),
    traces: makeTraces(storage),
    diagnoser: stubDiagnoser,
    editor: scriptedEditor([]),
  });
  const task: TaskRecord = { id: 't1', input: 'question', category: 'general', rubric };
  const { traceId } = await learner.start({ taskIds: ['t1'], tasks: [task], budget: { maxRounds: 2 } });
  await learner.next(traceId);
  await learner.submit(traceId, 'solve', { t1: { answer: 'yes', traceAddrs: [] } });
  const step = await learner.next(traceId);
  expect(step.kind).toBe('judge');
  return { learner, traceId };
}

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
    const { learner, traceId } = await startAtJudgeStep([fact('c', 'yes'), fact('c', 'no')]);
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
    const { learner, traceId } = await startAtJudgeStep([fact('c', 'yes'), fact('c', 'no')]);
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
