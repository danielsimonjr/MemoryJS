/**
 * Task ids `__proto__`, `constructor` and `prototype` are refused when a learning run starts.
 *
 * The run keeps per-task data in plain objects keyed by task id. An assignment to `results['__proto__']`
 * sets the prototype and creates no entry, so a run over that id would score a solved task as failed.
 * The start of a leaf run, of a recursive run and of `learn()` refuses the ids with one error.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { checkStartOptions } from '../../../../src/agent/learning/RecursiveDrive.js';
import { UNSAFE_RECORD_KEYS } from '../../../../src/utils/ownValue.js';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import type { LearningDeps } from '../../../../src/agent/learning/types.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';
import { judge, makeRepo, makeTraces, scriptedEditor, scriptedSolver, stubDiagnoser, taskFor } from './leafFixtures.js';

afterEach(() => cleanupTempDirs());

const RESERVED = ['__proto__', 'constructor', 'prototype'];

function makeLearner(): LeafLearner {
  const storage = new GraphStorage(makeTempJsonlPath());
  return new LeafLearner({
    repository: makeRepo(storage),
    traces: makeTraces(storage),
    diagnoser: stubDiagnoser,
    editor: scriptedEditor([]),
  });
}

const startOptions = (id: string) => ({ taskIds: [id], tasks: [taskFor(id, 'x')], budget: { maxRounds: 1 } });

describe('reserved task ids', () => {
  it('the reserved set is the one the tool adapter refuses', () => {
    expect([...UNSAFE_RECORD_KEYS].sort()).toEqual([...RESERVED].sort());
  });

  for (const id of RESERVED) {
    it(`LeafLearner.start refuses ${id}`, async () => {
      await expect(makeLearner().start(startOptions(id))).rejects.toThrow(/task id .* is reserved/);
    });

    it(`LeafLearner.learn refuses ${id} before it solves anything`, async () => {
      const solver = scriptedSolver();
      const deps: LearningDeps = { solver, judge };
      await expect(makeLearner().learn(startOptions(id), deps)).rejects.toThrow(/task id .* is reserved/);
      expect(solver.calls).toBe(0);
    });

    it(`the recursive start refuses ${id}`, () => {
      expect(() => checkStartOptions({ ...startOptions(id), leafThreshold: 0 })).toThrow(/task id .* is reserved/);
    });
  }

  it('accepts ids that only inherit a member name, such as toString', async () => {
    const learner = makeLearner();
    const { traceId } = await learner.start(startOptions('toString'));
    expect(traceId).toBeTruthy();
  });
});
