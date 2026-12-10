/**
 * Task ids that name an inherited object member (`constructor`, `__proto__`, `toString`).
 *
 * The learning code keeps per-task data in plain objects keyed by task id. A lookup for a task
 * without an entry must read as "absent" and must not return `Object.prototype` members.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { KnowledgeEditor } from '../../../../src/agent/learning/KnowledgeEditor.js';
import { createLeafLearnerDeps } from '../../../../src/agent/learning/LeafLearnerDeps.js';
import { decideValidation, type ValidationPlan } from '../../../../src/agent/learning/RevisionValidator.js';
import { summarize } from '../../../../src/agent/learning/LeafLearnerStore.js';
import { split } from '../../../../src/agent/learning/SplitStrategies.js';
import {
  absorbChildCriteria,
  feedbackOf,
  pick,
  type ChildSummary,
  type RecursiveState,
} from '../../../../src/agent/learning/RecursiveLearnerState.js';
import { summarizeChild } from '../../../../src/agent/learning/RecursiveDrive.js';
import { LeafLearner } from '../../../../src/agent/learning/LeafLearner.js';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import type { Diagnosis, Feedback, TaskRecord } from '../../../../src/types/learning.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';
import { makeRepo, makeTraces, scriptedEditor, stubDiagnoser, taskFor } from './leafFixtures.js';

afterEach(() => cleanupTempDirs());

const IDS = ['constructor', '__proto__', 'toString', 'hasOwnProperty'];

const task = (id: string): TaskRecord => ({
  id,
  input: id,
  rubric: [{ id: 'c1', text: 'one', kind: 'fact', expected: '1' }],
});

const TASKS = IDS.map(task);

describe('task ids that name an inherited object member', () => {
  it('summarize scores a task without feedback as failed', () => {
    const metrics = summarize(TASKS, {});
    expect(metrics.tasks).toBe(IDS.length);
    expect(metrics.allPass).toBe(0);
    expect(metrics.meanCriteria).toBe(0);
  });

  it('summarize reads the feedback stored under the id itself', () => {
    const own: Feedback = { taskId: 'constructor', criteria: [{ criterionId: 'c1', pass: true }], allPass: true, source: 'judge' };
    const feedback: Record<string, Feedback> = Object.fromEntries([['constructor', own]]);
    const metrics = summarize([task('constructor'), task('toString')], feedback);
    expect(metrics.allPass).toBe(0.5);
    expect(metrics.meanCriteria).toBe(0.5);
  });

  it('byFailureMode labels a task without feedback or diagnosis as undiagnosed', async () => {
    const subsets = await split('byFailureMode', TASKS, { feedback: {}, diagnoses: {} });
    expect(subsets.map((s) => s.label)).toEqual(['undiagnosed']);
    expect(subsets[0]!.taskIds.sort()).toEqual([...IDS].sort());
  });

  it('feedbackOf gives a failing task without recorded criteria an empty criteria list', () => {
    const feedback = feedbackOf(TASKS, {}, {});
    for (const id of IDS) {
      expect(Object.getOwnPropertyDescriptor(feedback, id)?.value).toMatchObject({ taskId: id, criteria: [], allPass: false });
    }
  });

  it('absorbChildCriteria records the first baseline of a task with such an id', () => {
    // An assignment to `__proto__` sets a prototype instead of an own entry, so it is not a keyed write here.
    const writable = IDS.filter((id) => id !== '__proto__');
    const state = { taskIds: writable, current: {}, baseline: {} } as unknown as RecursiveState;
    const fail = [{ criterionId: 'c1', pass: false }];
    const entries = (value: unknown) => Object.fromEntries(writable.map((id) => [id, value]));
    const child = { beforeCriteria: entries(fail), afterCriteria: entries(fail) } as unknown as ChildSummary;
    absorbChildCriteria(state, writable, child);
    for (const id of writable) {
      expect(Object.hasOwn(state.criteria!.baseline, id)).toBe(true);
      expect(Object.hasOwn(state.criteria!.current, id)).toBe(true);
    }
  });

  it('pick and summarizeChild leave out an id that has no own entry', () => {
    expect(Object.keys(pick({}, IDS))).toEqual([]);
    const result = { learnerKind: 'leaf', beforePass: {}, afterPass: {}, beforeCriteria: {}, afterCriteria: {}, tokens: {} };
    const summary = summarizeChild('child-1', { label: 's', taskIds: IDS, rationale: 'r' }, result as never);
    expect(Object.keys(summary.beforePass)).toEqual([]);
    expect(Object.keys(summary.beforeCriteria ?? {})).toEqual([]);
    expect(Object.keys(summary.afterCriteria ?? {})).toEqual([]);
  });

  it('a failed solve of a task named toString is a failed task, not an answered one', async () => {
    const storage = new GraphStorage(makeTempJsonlPath());
    const learner = new LeafLearner({
      repository: makeRepo(storage),
      traces: makeTraces(storage),
      diagnoser: stubDiagnoser,
      editor: scriptedEditor([]),
    });
    const { traceId } = await learner.start({ taskIds: ['toString'], tasks: [taskFor('toString', 'x')], budget: { maxRounds: 1 } });
    await learner.next(traceId);
    await learner.submit(traceId, 'solve', { toString: null });
    const step = await learner.next(traceId);
    expect(step.kind).not.toBe('judge');
  });
});

describe('inherited task ids in the editor, the leaf adapters and the validator', () => {
  const knowledge = { markdown: '', skillIds: [], instructionSetIds: [], failureIds: [], tokens: 0 };
  const diagnosisFor = (taskId: string): Diagnosis => ({
    taskId,
    kind: 'missing-knowledge',
    summary: 's',
    evidenceAddrs: [],
    relatedSkillIds: [],
    confidence: 0.5,
  });

  it('KnowledgeEditor reports a diagnosis whose id is only inherited as task not found', async () => {
    const rev = await new KnowledgeEditor({}).edit([diagnosisFor('constructor')], {
      tasks: {},
      results: {},
      knowledge,
      round: 0,
      baseSnapshotId: 'K-0',
    });
    expect(rev.ops).toEqual([]);
    expect(rev.rationale).toContain('constructor: task not found, no op');
  });

  it('KnowledgeEditor drafts from "no solver answer" when only the inherited member exists for the result', async () => {
    const rev = await new KnowledgeEditor({}).edit([diagnosisFor('toString')], {
      tasks: Object.fromEntries([['toString', task('toString')]]),
      results: {},
      knowledge,
      round: 0,
      baseSnapshotId: 'K-0',
    });
    const op = rev.ops[0];
    if (op?.op !== 'skill.add') throw new Error('expected skill.add');
    expect(op.skill.body).toContain('(none)');
  });

  it('the leaf diagnoser adapter gives a failed task without an answer the empty answer', async () => {
    const diagnose = vi.fn(async () => []);
    const deps = createLeafLearnerDeps({
      diagnoser: { diagnose } as never,
      editor: {} as never,
      round: () => 0,
      tasks: () => ({}),
      results: () => ({}),
      feedback: () => ({}),
      baseSnapshotId: () => 'K-0',
    });
    const feedback: Feedback = { taskId: 'constructor', criteria: [], allPass: false, source: 'judge' };
    await deps.diagnoser.diagnose([{ task: task('constructor'), feedback }], knowledge);
    const items = diagnose.mock.calls[0]![1] as Array<{ result: unknown }>;
    expect(items[0]!.result).toEqual({ answer: '', traceAddrs: [] });
  });

  it('decideValidation treats a task id that only inherits a member name as failing when passes has no entry', () => {
    const plan = { affected: ['toString'], sample: ['constructor'] } as unknown as ValidationPlan;
    const verdict = decideValidation(plan, {});
    expect(verdict.verdict).toBe('reject');
    expect(verdict.fixed).toEqual([]);
    expect(verdict.regressed).toEqual(['constructor']);
  });
});
