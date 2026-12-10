/**
 * A recursive run that was stored before the start rules (no reserved task id, no repeated criterion id)
 * keeps loading and continuing. The rules apply to a start that the caller supplies; a child start that the
 * learner derives from the stored run does not repeat them.
 *
 * The fixture run is written with the internal `DERIVED_START` mark, which skips the rules, because the
 * public `start` now refuses these inputs.
 */
import { describe, it, expect } from 'vitest';
import type { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { DERIVED_START, resolveOptions } from '../../../../src/agent/learning/LeafLearnerOptions.js';
import type { Criterion, TaskRecord } from '../../../../src/types/learning.js';
import { withBothBackends } from '../../../helpers/tempStorage.js';
import { scriptedSolver, taskFor } from './leafFixtures.js';
import { buildRecursive, splitBySize, stepLeafChild } from './recursiveFixtures.js';

const fact = (id: string, expected: string): Criterion => ({ id, text: id, kind: 'fact', expected });

/** A task whose rubric repeats a criterion id, as the old code accepted it. */
const repeating: TaskRecord = { id: 'task-dup', input: 'question about widget', category: 'general', rubric: [fact('c1', 'a'), fact('c1', 'b')] };

/** Start options as a caller of the old code could pass them, marked so the start rules are skipped. */
function storedOptions(tasks: TaskRecord[]) {
  return { taskIds: tasks.map((t) => t.id), tasks, budget: { maxRounds: 2 }, [DERIVED_START]: true } as never;
}

withBothBackends('stored recursive runs from before the start rules', (backend) => {
  it('plans the children of a stored run whose rubric repeats a criterion id', async () => {
    const built = buildRecursive(backend.create(), { split: splitBySize(1) });
    const { traceId } = await built.learner.start(storedOptions([repeating, taskFor('task-b', 'b-value')]));
    const planned = await built.learner.plan(traceId);
    expect(planned.childTraceIds).toHaveLength(2);
  });

  it('plans and continues a stored run whose task ids are constructor and prototype', async () => {
    const built = buildRecursive(backend.create(), { split: splitBySize(1) });
    const tasks = [taskFor('constructor', 'x-value'), taskFor('prototype', 'y-value')];
    const solver = scriptedSolver({ passWithoutKnowledge: ['constructor', 'prototype'] });
    const { traceId } = await built.learner.start(storedOptions(tasks));
    const planned = await built.learner.plan(traceId);
    expect(planned.childTraceIds).toHaveLength(2);
    const childId = planned.childTraceIds[0]!;
    await stepLeafChild((await built.learner.childDriver(childId)) as LeafLearner, childId, solver);
    await built.learner.submitChild(traceId, childId);
    const after = await built.learner.state(traceId);
    expect(after.completedChildIds).toEqual([childId]);
  });

  it('a start that the caller supplies still refuses these inputs', async () => {
    const built = buildRecursive(backend.create(), { split: splitBySize(1) });
    const options = (tasks: TaskRecord[]) => ({ taskIds: tasks.map((t) => t.id), tasks, budget: { maxRounds: 2 } });
    await expect(built.learner.start(options([repeating]))).rejects.toThrow(/duplicate criterion id c1/);
    await expect(built.learner.start(options([taskFor('constructor', 'x')]))).rejects.toThrow(/is reserved/);
  });
});

describe('a derived start with the task id __proto__', () => {
  it('names the run and the id, because a run cannot score that id', () => {
    const derived = { taskIds: ['__proto__'], tasks: [taskFor('__proto__', 'x')], budget: { maxRounds: 1 }, parentTraceId: 'trace-parent', [DERIVED_START]: true } as never;
    expect(() => resolveOptions(derived)).toThrow(/trace-parent.*__proto__|__proto__.*trace-parent/);
  });
});
