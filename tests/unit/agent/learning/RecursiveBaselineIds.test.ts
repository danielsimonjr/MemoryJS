/**
 * The recursive run keeps the baseline and current pass of each task in plain objects keyed by task id.
 * A task id that only inherits an object member name (`toString`, `hasOwnProperty`) must get its own
 * entry: `baseline[id] ??= value` never assigns when the inherited member is not nullish.
 */
import { it, expect } from 'vitest';
import type { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { withBothBackends } from '../../../helpers/tempStorage.js';
import { scriptedSolver, taskFor } from './leafFixtures.js';
import { buildRecursive, splitBySize, stepLeafChild } from './recursiveFixtures.js';

withBothBackends('recursive baseline for ids that name an inherited member', (backend) => {
  it.each(['toString', 'hasOwnProperty'])('records the baseline and current pass of a task named %s', async (id) => {
    const built = buildRecursive(backend.create(), { split: splitBySize(1) });
    const solver = scriptedSolver({ passWithoutKnowledge: [id] });
    const { traceId } = await built.learner.start({ taskIds: [id], tasks: [taskFor(id, 'x-value')], budget: { maxRounds: 2 } });
    const planned = await built.learner.plan(traceId);
    const childId = planned.childTraceIds[0]!;
    await stepLeafChild((await built.learner.childDriver(childId)) as LeafLearner, childId, solver);
    await built.learner.submitChild(traceId, childId);

    const after = await built.learner.state(traceId);
    expect(Object.hasOwn(after.baseline, id)).toBe(true);
    expect(after.baseline[id]).toBe(true);
    expect(after.current[id]).toBe(true);
  });
});
