/**
 * Feedback scoring: the shared scoring of `Evaluator` and the leaf-learner store.
 *
 * Pins the exact output of `failedFeedback`, `feedbackFromCriteria` and `summarize`, and checks
 * that `Evaluator.evaluate` and the leaf-learner helpers agree on the same inputs.
 */
import { describe, it, expect } from 'vitest';
import { Evaluator, type Solver } from '../../../../src/agent/evaluation/Evaluator.js';
import { DeterministicJudge } from '../../../../src/agent/evaluation/DeterministicJudge.js';
import { firstDuplicateCriterionId } from '../../../../src/agent/evaluation/feedbackScoring.js';
import { failedFeedback, feedbackFromCriteria, summarize } from '../../../../src/agent/learning/LeafLearnerStore.js';
import { passesRubric } from '../../../../src/agent/learning/RevisionValidator.js';
import type { Criterion, Feedback, TaskRecord } from '../../../../src/types/learning.js';

const fact = (id: string, expected: string, extra: Partial<Criterion> = {}): Criterion => ({
  id,
  text: id,
  kind: 'fact',
  expected,
  ...extra,
});

const task = (id: string, rubric: Criterion[], category?: string): TaskRecord => ({
  id,
  input: id,
  ...(category !== undefined ? { category } : {}),
  rubric,
});

const echo: Solver = async (t) => t.input;

describe('failedFeedback', () => {
  it('fails every criterion with the note, in rubric order', () => {
    const t = task('t1', [fact('a', 'x'), fact('b', 'y')]);
    expect(failedFeedback(t, 'solver failed')).toEqual({
      taskId: 't1',
      criteria: [
        { criterionId: 'a', pass: false, note: 'solver failed' },
        { criterionId: 'b', pass: false, note: 'solver failed' },
      ],
      allPass: false,
      source: 'judge',
    });
  });

  it('gives an empty criteria list for an empty rubric', () => {
    expect(failedFeedback(task('t1', []), 'n').criteria).toEqual([]);
  });
});

describe('feedbackFromCriteria', () => {
  const t = task('t1', [fact('a', 'x'), fact('b', 'y')]);

  it('keeps rubric order and notes a missing result', () => {
    const fb = feedbackFromCriteria(t, [{ criterionId: 'b', pass: true }]);
    expect(fb.criteria).toEqual([
      { criterionId: 'a', pass: false, note: 'no judge result' },
      { criterionId: 'b', pass: true },
    ]);
    expect(fb.allPass).toBe(false);
    expect(fb.source).toBe('judge');
  });

  it('fails every criterion with "judge failed" for a null result list', () => {
    const fb = feedbackFromCriteria(t, null);
    expect(fb.criteria).toEqual([
      { criterionId: 'a', pass: false, note: 'judge failed' },
      { criterionId: 'b', pass: false, note: 'judge failed' },
    ]);
    expect(fb.allPass).toBe(false);
  });

  it('passes all only when the rubric is not empty and every criterion passes', () => {
    expect(feedbackFromCriteria(t, [{ criterionId: 'a', pass: true }, { criterionId: 'b', pass: true }]).allPass).toBe(true);
    expect(feedbackFromCriteria(task('t2', []), []).allPass).toBe(false);
  });
});

describe('summarize', () => {
  it('matches hand-computed weighted metrics, with an uncategorized bucket', () => {
    const tasks = [
      task('t1', [fact('a', 'x', { weight: 3 }), fact('b', 'y')], 'math'),
      task('t2', [fact('a', 'x')], 'math'),
      task('t3', [fact('a', 'x', { weight: Number.NaN }), fact('z', 'y', { weight: 0 })]),
      task('t4', [fact('a', 'x')], 'missing-feedback'),
    ];
    const feedback: Record<string, Feedback> = {
      t1: feedbackFromCriteria(tasks[0]!, [{ criterionId: 'a', pass: true }, { criterionId: 'b', pass: false }]),
      t2: feedbackFromCriteria(tasks[1]!, [{ criterionId: 'a', pass: true }]),
      t3: feedbackFromCriteria(tasks[2]!, [{ criterionId: 'a', pass: true }, { criterionId: 'z', pass: false }]),
    };
    expect(summarize(tasks, feedback)).toEqual({
      tasks: 4,
      allPass: 0.25,
      meanCriteria: (3 / 4 + 1 + 1 + 0) / 4,
      byCategory: {
        math: { tasks: 2, allPass: 0.5, meanCriteria: (3 / 4 + 1) / 2 },
        uncategorized: { tasks: 1, allPass: 0, meanCriteria: 1 },
        'missing-feedback': { tasks: 1, allPass: 0, meanCriteria: 0 },
      },
    });
  });

  it('returns zero metrics for no tasks', () => {
    expect(summarize([], {})).toEqual({ tasks: 0, allPass: 0, meanCriteria: 0, byCategory: {} });
  });

  it('scores a task with an empty rubric as failing with fraction 0', () => {
    const t = task('t1', [], 'c');
    const fb = feedbackFromCriteria(t, []);
    expect(summarize([t], { t1: fb })).toEqual({
      tasks: 1,
      allPass: 0,
      meanCriteria: 0,
      byCategory: { c: { tasks: 1, allPass: 0, meanCriteria: 0 } },
    });
  });

  it('keeps prototype-named categories as own entries', () => {
    const t = task('t1', [fact('a', 'x')], '__proto__');
    const metrics = summarize([t], { t1: feedbackFromCriteria(t, [{ criterionId: 'a', pass: true }]) });
    expect(Object.getOwnPropertyDescriptor(metrics.byCategory, '__proto__')?.value).toEqual({
      tasks: 1,
      allPass: 1,
      meanCriteria: 1,
    });
  });
});

describe('Evaluator and the leaf-learner store agree', () => {
  const tasks = [
    task('t1', [fact('a', 'yes', { weight: 3 }), fact('b', 'maybe')], 'math'),
    task('t2', [fact('a', 'yes')], 'math'),
    task('t3', [fact('a', 'yes', { weight: Number.POSITIVE_INFINITY }), fact('z', 'never', { weight: 0 })]),
    task('t4', [], 'empty'),
    task('t5', [fact('a', 'yes', { weight: -2 })], '__proto__'),
  ];

  it('gives the same feedback pass flags and metrics for the same judge output', async () => {
    const judge = new DeterministicJudge();
    const { metrics, feedback } = await new Evaluator().evaluate(tasks, async () => 'yes', judge);
    const byId: Record<string, Feedback> = {};
    for (const [i, t] of tasks.entries()) {
      byId[t.id] = feedbackFromCriteria(t, await judge.judge(t, 'yes'));
      expect(feedback[i]!.criteria.map((c) => [c.criterionId, c.pass])).toEqual(
        byId[t.id]!.criteria.map((c) => [c.criterionId, c.pass]),
      );
      expect(feedback[i]!.allPass).toBe(byId[t.id]!.allPass);
    }
    expect(metrics).toEqual(summarize(tasks, byId));
  });

  it('builds the same failing feedback for a solver failure', async () => {
    const boom: Solver = async () => {
      throw new Error('boom');
    };
    const t = tasks[0]!;
    const { feedback } = await new Evaluator().evaluate([t], boom, new DeterministicJudge());
    expect(feedback[0]).toEqual(failedFeedback(t, 'solver failed: boom'));
  });

  it('builds the same failing feedback for a judge failure, up to the invalid-weight note', async () => {
    const t = task('t1', [fact('a', 'yes')]);
    const badJudge = {
      async judge(): Promise<never> {
        throw new Error('nope');
      },
    };
    const { feedback } = await new Evaluator().evaluate([t], echo, badJudge);
    expect(feedback[0]).toEqual(failedFeedback(t, 'judge failed: nope'));
  });
});

describe('a criterion id that repeats in the judge output', () => {
  const judgeReturning = (results: Array<{ criterionId: string; pass: boolean }>) => ({
    async judge() {
      return results;
    },
  });

  it('uses the first result in Evaluator and in the leaf helpers (pass first)', async () => {
    const t = task('t1', [fact('c', 'x')]);
    const results = [
      { criterionId: 'c', pass: true },
      { criterionId: 'c', pass: false },
    ];
    const { feedback, metrics } = await new Evaluator().evaluate([t], echo, judgeReturning(results));
    const leaf = feedbackFromCriteria(t, results);
    expect(leaf.criteria).toEqual([{ criterionId: 'c', pass: true }]);
    expect(feedback[0]).toEqual(leaf);
    expect(metrics).toEqual(summarize([t], { t1: leaf }));
  });

  it('uses the first result in Evaluator and in the leaf helpers (fail first)', async () => {
    const t = task('t1', [fact('c', 'x')]);
    const results = [
      { criterionId: 'c', pass: false },
      { criterionId: 'c', pass: true },
    ];
    const { feedback } = await new Evaluator().evaluate([t], echo, judgeReturning(results));
    expect(feedback[0]).toEqual(feedbackFromCriteria(t, results));
    expect(feedback[0]!.allPass).toBe(false);
  });

  it.each([
    ['pass first', [true, false]],
    ['fail first', [false, true]],
  ])('passesRubric agrees with the feedback allPass (%s)', (_label, passes) => {
    const t = task('t1', [fact('c', 'x')]);
    const results = passes.map((pass) => ({ criterionId: 'c', pass }));
    expect(passesRubric(t, results)).toBe(feedbackFromCriteria(t, results).allPass);
    expect(passesRubric(t, results)).toBe(passes[0]);
  });

  it('passesRubric agrees with the feedback allPass for a rubric that repeats an id', () => {
    const t = task('t1', [fact('c', 'yes'), fact('c', 'no')]);
    const results = [
      { criterionId: 'c', pass: false },
      { criterionId: 'c', pass: true },
    ];
    expect(passesRubric(t, results)).toBe(feedbackFromCriteria(t, results).allPass);
    expect(passesRubric(t, results)).toBe(false);
  });

  it('gives Evaluator and the leaf helpers the same feedback for a rubric that repeats an id', async () => {
    const t = task('t1', [fact('c', 'yes'), fact('c', 'no')]);
    const judge = new DeterministicJudge();
    const results = await judge.judge(t, 'yes');
    expect(results.map((r) => r.pass)).toEqual([true, false]);
    const { feedback, metrics } = await new Evaluator().evaluate([t], async () => 'yes', judge);
    const leaf = feedbackFromCriteria(t, results);
    expect(feedback[0]).toEqual(leaf);
    expect(metrics).toEqual(summarize([t], { t1: leaf }));
  });
});

describe('firstDuplicateCriterionId', () => {
  it('names the first id that a rubric repeats', () => {
    expect(firstDuplicateCriterionId([{ id: 'a' }, { id: 'b' }, { id: 'b' }, { id: 'a' }])).toBe('b');
  });

  it('returns undefined for a rubric whose ids are distinct, and for an empty one', () => {
    expect(firstDuplicateCriterionId([{ id: 'a' }, { id: 'b' }])).toBeUndefined();
    expect(firstDuplicateCriterionId([])).toBeUndefined();
  });
});
