/**
 * Factory for the Recursa learning loop of the manager context.
 *
 * @module core/context/LearningFacade
 * @internal
 */

import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { RelationManager } from '../RelationManager.js';
import type { KnowledgeRepository } from '../../agent/knowledge/KnowledgeRepository.js';
import type { SkillManager } from '../../agent/skills/SkillManager.js';
import type { SkillPublisher } from '../../agent/skills/SkillPublisher.js';
import type { FailureManager } from '../../agent/FailureManager.js';
import type { AgentReflectionManager } from '../../agent/AgentReflectionManager.js';
import type { InteractionLog } from '../../agent/harness/InteractionLog.js';
import { LearningAccountant, type LearningReport } from '../../agent/learning/LearningAccountant.js';
import { LearningTrace } from '../../agent/learning/LearningTrace.js';
import { Diagnoser } from '../../agent/learning/Diagnoser.js';
import { KnowledgeEditor } from '../../agent/learning/KnowledgeEditor.js';
import { LeafLearner, type LeafStartOptions } from '../../agent/learning/LeafLearner.js';
import { createLeafLearnerDeps } from '../../agent/learning/LeafLearnerDeps.js';
import { LearningReflector } from '../../agent/learning/LearningReflector.js';
import { RecursiveLearner, type MergeDeps, type MergeOutcome, type RecursiveStartOptions, type ReflectDecision } from '../../agent/learning/RecursiveLearner.js';
import type { RecursiveState, SubsetRecord } from '../../agent/learning/RecursiveLearnerState.js';
import { readEnvStrictInt } from '../../utils/envConfig.js';
import { RevisionMerger } from '../../agent/learning/RevisionMerger.js';
import type { LearningDeps, StepRequest } from '../../agent/learning/types.js';
import type { CriterionResult, LearnResult, LeafState, SolveResult, TaskRecord } from '../../types/learning.js';

/** Constructor dependencies of {@link LearningFacade}; each getter is called only by `learningLoop`. */
export interface LearningFacadeDeps {
  storage: GraphStorage;
  getEntityManager: () => EntityManager;
  getRelationManager: () => RelationManager;
  getKnowledgeRepository: () => KnowledgeRepository;
  getSkillManager: () => SkillManager;
  getSkillPublisher: () => SkillPublisher;
  getFailureManager: () => FailureManager;
  getReflectionManager: () => AgentReflectionManager;
}

/** Deps of `learningLoop`: the learning deps plus run-level settings. */
export type LearningLoopDeps = LearningDeps & {
  /** Directory that SKILL.md files are published to after every accepted revision. */
  publishDir?: string;
  /** Instruction set the solver reads; `instruction.patch` targets it when set. */
  solverInstructionSetId?: string;
  sessionId?: string;
  interactionLog?: InteractionLog;
  /** Keeps solver trace addresses on trace actions; defaults to whether `interactionLog` is given. */
  includeTraceAddrs?: boolean;
};

/** Handle of a learning loop: `learn`, `start` and `status` route between the leaf and recursive learners. */
export interface LearningLoop {
  learn(opts: RecursiveStartOptions): Promise<LearnResult>;
  start(opts: RecursiveStartOptions): Promise<LeafState | RecursiveState>;
  /** Leaf runs only. */
  next(traceId: string, opts?: { signal?: AbortSignal }): Promise<StepRequest>;
  /** Leaf runs only. */
  submit(traceId: string, kind: 'solve' | 'judge', payload: Record<string, SolveResult | CriterionResult[] | null>): Promise<LeafState>;
  status(traceId: string): Promise<(LeafState | RecursiveState) & { report: LearningReport }>;
  /** Recursive runs: split the round's tasks and create one child run per subset. */
  plan(traceId: string): Promise<{ subsets: SubsetRecord[]; childTraceIds: string[] }>;
  submitChild(traceId: string, childTraceId: string, failure?: string): Promise<RecursiveState>;
  merge(traceId: string, deps?: MergeDeps): Promise<MergeOutcome>;
  reflect(traceId: string): Promise<ReflectDecision>;
  childDriver(childTraceId: string): Promise<LeafLearner | RecursiveLearner>;
}

/** Leaf threshold of a run when neither the option nor the env var is set. */
export const DEFAULT_LOOP_LEAF_THRESHOLD = 20;

/** Returns the leaf threshold of a run: `opts.leafThreshold`, else `MEMORY_LEARNING_LEAF_THRESHOLD`, else 20. */
export function leafThresholdOf(opts: { leafThreshold?: number }): number {
  return opts.leafThreshold ?? readEnvStrictInt('MEMORY_LEARNING_LEAF_THRESHOLD', { min: 0 }) ?? DEFAULT_LOOP_LEAF_THRESHOLD;
}

/** Returns whether a run uses the recursive learner: more tasks than the leaf threshold, or a `split` with several tasks. */
export function usesRecursiveLearner(opts: { tasks: TaskRecord[]; split?: unknown; leafThreshold?: number }): boolean {
  return opts.tasks.length > leafThresholdOf(opts) || (opts.split !== undefined && opts.tasks.length > 1);
}

/** Builds learning loops over the owning context's managers; holds only its dependency getters.
 * @internal
 */
export class LearningFacade {
  constructor(private readonly deps: LearningFacadeDeps) {}

  /** Builds new, independent learners on every call; the owning context's managers are touched only here. */
  learningLoop(deps: LearningLoopDeps): LearningLoop {
    const storage = this.deps.storage;
    const repository = this.deps.getKnowledgeRepository();
    const skills = this.deps.getSkillManager();
    const entityManager = this.deps.getEntityManager();
    const traces = new LearningTrace(storage, { entityManager, relationManager: this.deps.getRelationManager() });
    const llm = () => (deps.llmProvider ? { llmProvider: deps.llmProvider } : {});
    const diagnoser = new Diagnoser({
      failureManager: this.deps.getFailureManager(),
      reflections: this.deps.getReflectionManager(),
      ...(deps.interactionLog ? { interactionLog: deps.interactionLog } : {}),
      ...llm(),
    });
    const editor = new KnowledgeEditor({ skills, ...llm() });
    const adapters = createLeafLearnerDeps({
      diagnoser,
      editor,
      round: () => noContext('round'),
      tasks: () => noContext('tasks'),
      results: () => noContext('results'),
      feedback: () => noContext('feedback'),
      baseSnapshotId: () => noContext('baseSnapshotId'),
      ...(deps.solverInstructionSetId !== undefined ? { solverInstructionSetId: deps.solverInstructionSetId } : {}),
      ...(deps.sessionId !== undefined ? { sessionId: deps.sessionId } : {}),
    });
    const publisher = this.deps.getSkillPublisher();
    const includeTraceAddrs = deps.includeTraceAddrs ?? deps.interactionLog !== undefined;
    const learner = new LeafLearner({
      repository,
      traces,
      diagnoser: adapters.diagnoser,
      editor: adapters.editor,
      publisher,
      ...(deps.publishDir !== undefined ? { publishDir: deps.publishDir } : {}),
      includeTraceAddrs,
    });
    const recursive = new RecursiveLearner({
      repository,
      traces,
      storage,
      entityManager,
      diagnoser: adapters.diagnoser,
      editor: adapters.editor,
      reflector: new LearningReflector(this.deps.getReflectionManager(), traces, llm()),
      merger: new RevisionMerger(llm()),
      includeTraceAddrs,
      publisher,
      ...(deps.publishDir !== undefined ? { publishDir: deps.publishDir } : {}),
    });
    const withThreshold = (opts: RecursiveStartOptions) => ({ ...opts, leafThreshold: leafThresholdOf(opts) });
    const leafOnly = async (op: 'next' | 'submit', traceId: string) => {
      if ((await traces.get(traceId))?.learnerKind === 'recursive') {
        throw new Error(`learningLoop.${op}: ${traceId} is a recursive run; drive it with plan / submitChild / merge / reflect`);
      }
    };
    return {
      learn: (opts) => (usesRecursiveLearner(opts) ? recursive.learn(withThreshold(opts), deps) : learner.learn(opts as LeafStartOptions, deps)),
      start: (opts) => (usesRecursiveLearner(opts) ? recursive.start(withThreshold(opts)) : learner.start(opts as LeafStartOptions)),
      next: async (traceId, nextOpts) => {
        await leafOnly('next', traceId);
        return learner.next(traceId, nextOpts ?? {});
      },
      submit: async (traceId, kind, payload) => {
        await leafOnly('submit', traceId);
        return kind === 'solve'
          ? learner.submit(traceId, 'solve', payload as Record<string, SolveResult | null>)
          : learner.submit(traceId, 'judge', payload as Record<string, CriterionResult[] | null>);
      },
      status: async (traceId) => {
        if ((await traces.get(traceId))?.learnerKind === 'recursive') {
          const state = await recursive.state(traceId);
          return { ...state, report: LearningAccountant.fromState(state.accounting).report() };
        }
        return { ...(await learner.state(traceId)), report: await learner.report(traceId) };
      },
      plan: (traceId) => recursive.plan(traceId),
      submitChild: (traceId, childTraceId, failure) => recursive.submitChild(traceId, childTraceId, failure),
      merge: (traceId, mergeDeps) => recursive.merge(traceId, { solver: deps.solver, judge: deps.judge, signal: deps.signal, ...(mergeDeps ?? {}) }),
      reflect: (traceId) => recursive.reflect(traceId),
      childDriver: (childTraceId) => recursive.childDriver(childTraceId),
    };
  }
}

function noContext(field: string): never {
  throw new Error(`learningLoop: ${field} is supplied by the learner's round context; call through the learner`);
}
