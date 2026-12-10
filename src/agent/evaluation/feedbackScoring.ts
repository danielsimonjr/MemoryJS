/**
 * Shared scoring of judged feedback for `Evaluator` and the leaf-learner store.
 *
 * Both callers fail a task, weight its criteria, score it and aggregate the scores into
 * {@link EvalMetrics}. This module holds that logic once, so the two cannot drift apart.
 *
 * @module agent/evaluation/feedbackScoring
 * @internal Not re-exported from the evaluation barrel.
 */

import type { CriterionResult, EvalMetrics, Feedback, TaskRecord } from '../../types/learning.js';

/** Category key used when a task has none. */
export const UNCATEGORIZED = 'uncategorized';

/** Per-task aggregate of judged criteria. */
export interface TaskScore {
  /** True when the feedback passes every criterion. */
  allPass: boolean;
  /** Weighted fraction of criteria that pass, in [0, 1]. */
  fraction: number;
}

/**
 * Feedback in which every criterion of a task fails with the same note.
 *
 * @param task - Task that failed
 * @param note - Explanation recorded on each criterion
 * @returns Feedback in which every criterion fails
 */
export function failedFeedback(task: TaskRecord, note: string): Feedback {
  return {
    taskId: task.id,
    criteria: task.rubric.map((c) => ({ criterionId: c.id, pass: false, note })),
    allPass: false,
    source: 'judge',
  };
}

/**
 * The result for one criterion id. When the results repeat the id, the first result wins. Every
 * pass decision reads results through this lookup, so they all give the same answer.
 *
 * @param criteria - Judge results
 * @param criterionId - Criterion id to look up
 * @returns The first result for the id, or `undefined` when there is none
 */
export function firstResultFor<T extends { criterionId: string }>(
  criteria: readonly T[],
  criterionId: string,
): T | undefined {
  return criteria.find((r) => r.criterionId === criterionId);
}

/**
 * The first criterion id that a rubric declares more than once. A repeated id has one result
 * (the first, see {@link firstResultFor}), so a rubric must not repeat one. The adapter schema,
 * `LeafLearner.start` and `PracticeTaskGenerator` all refuse a rubric through this check.
 *
 * @param rubric - Criteria of one task
 * @returns The repeated id, or `undefined` when every id is distinct
 */
export function firstDuplicateCriterionId(rubric: readonly { id: string }[]): string | undefined {
  const seen = new Set<string>();
  for (const { id } of rubric) {
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return undefined;
}

/**
 * Feedback for one task from judge results. Criteria missing from `criteria` fail with
 * `no judge result`; `null` (judge failed) fails every criterion. When the results repeat a
 * criterion id, the first result wins, as in {@link scoreTask}.
 *
 * @param task - Task that was judged
 * @param criteria - Judge results, or `null` when the judge failed
 * @returns Feedback in rubric order
 */
export function feedbackFromCriteria(task: TaskRecord, criteria: readonly CriterionResult[] | null): Feedback {
  const criteriaOut = task.rubric.map((c): CriterionResult => {
    if (criteria === null) return { criterionId: c.id, pass: false, note: 'judge failed' };
    return firstResultFor(criteria, c.id) ?? { criterionId: c.id, pass: false, note: 'no judge result' };
  });
  return {
    taskId: task.id,
    criteria: criteriaOut,
    allPass: task.rubric.length > 0 && criteriaOut.every((c) => c.pass),
    source: 'judge',
  };
}

/**
 * Effective weight of a criterion: `weight` when finite and >= 0, else 1.
 * A zero weight is kept: the criterion still counts toward `allPass` but adds
 * nothing to `meanCriteria`.
 *
 * @param weight - Declared weight
 * @returns Weight to use and whether the declared value was rejected
 */
export function effectiveWeight(weight: number | undefined): { weight: number; invalid: boolean } {
  if (weight === undefined) return { weight: 1, invalid: false };
  if (Number.isFinite(weight) && weight >= 0) return { weight, invalid: false };
  return { weight: 1, invalid: true };
}

/**
 * Mean of a list.
 *
 * @param values - Numbers to average
 * @returns The mean, 0 for an empty list
 */
export function mean(values: readonly number[]): number {
  return values.length === 0 ? 0 : values.reduce((sum, v) => sum + v, 0) / values.length;
}

/**
 * Weighted pass fraction of a feedback record. Weight defaults to 1 per criterion;
 * see {@link effectiveWeight} for invalid and zero weights. A task without feedback fails.
 *
 * @param task - Task the feedback belongs to
 * @param feedback - Feedback to score, or `undefined` when the task has none
 * @returns Score with a fraction in [0, 1]; 0 for an empty rubric or zero total weight
 */
export function scoreTask(task: TaskRecord, feedback: Feedback | undefined): TaskScore {
  let total = 0;
  let passed = 0;
  for (const criterion of task.rubric) {
    const { weight } = effectiveWeight(criterion.weight);
    total += weight;
    if (feedback && firstResultFor(feedback.criteria, criterion.id)?.pass) {
      passed += weight;
    }
  }
  return {
    allPass: feedback?.allPass === true,
    fraction: total > 0 ? passed / total : 0,
  };
}

/**
 * Aggregate per-task scores into {@link EvalMetrics}.
 *
 * @param tasks - Tasks evaluated, with their categories
 * @param scores - Score per task, aligned with `tasks`
 * @returns Metrics overall and per category
 */
export function aggregate(tasks: readonly TaskRecord[], scores: readonly TaskScore[]): EvalMetrics {
  const groups = new Map<string, TaskScore[]>();
  tasks.forEach((task, i) => {
    const key = task.category ?? UNCATEGORIZED;
    const bucket = groups.get(key) ?? [];
    bucket.push(scores[i]!);
    groups.set(key, bucket);
  });
  // Map entries keep `__proto__` / `constructor` categories as own properties.
  const byCategory: EvalMetrics['byCategory'] = Object.fromEntries(
    [...groups].map(([key, bucket]) => [
      key,
      {
        tasks: bucket.length,
        allPass: bucket.filter((s) => s.allPass).length / bucket.length,
        meanCriteria: mean(bucket.map((s) => s.fraction)),
      },
    ]),
  );
  return {
    tasks: tasks.length,
    allPass: tasks.length === 0 ? 0 : scores.filter((s) => s.allPass).length / tasks.length,
    meanCriteria: mean(scores.map((s) => s.fraction)),
    byCategory,
  };
}
