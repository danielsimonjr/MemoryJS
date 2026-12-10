/**
 * Factory for the Recursa bootstrapper of the manager context.
 *
 * @module core/context/BootstrapFacade
 * @internal
 */

import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { RelationManager } from '../RelationManager.js';
import type { KnowledgeRepository } from '../../agent/knowledge/KnowledgeRepository.js';
import type { SkillManager } from '../../agent/skills/SkillManager.js';
import { SummarizationService } from '../../agent/SummarizationService.js';
import type { PGCompletionProvider } from '../../agent/procedural/graph/CompletionProvider.js';
import { Bootstrapper, type BootstrapLearner } from '../../agent/bootstrap/Bootstrapper.js';
import { KeywordExtractor } from '../../features/KeywordExtractor.js';
import type { LearningLoop, LearningLoopDeps } from './LearningFacade.js';

/** Constructor dependencies of {@link BootstrapFacade}; each getter is called only by `bootstrapper`. */
export interface BootstrapFacadeDeps {
  storage: GraphStorage;
  getEntityManager: () => EntityManager;
  getRelationManager: () => RelationManager;
  getSkillManager: () => SkillManager;
  getKnowledgeRepository: () => KnowledgeRepository;
  learningLoop: (deps: LearningLoopDeps) => LearningLoop;
}

/** Options of `bootstrapper`; every field is optional. */
export interface BootstrapperOptions {
  /** Default: `new SummarizationService()`. */
  summarizer?: SummarizationService;
  /** Default: `new KeywordExtractor()`. */
  keywords?: KeywordExtractor;
  llmProvider?: PGCompletionProvider;
  /** Settings of the learning loop behind bootstrap learning; solver and judge arrive per `run`. */
  learning?: Pick<LearningLoopDeps, 'publishDir' | 'solverInstructionSetId' | 'sessionId' | 'interactionLog' | 'includeTraceAddrs'>;
  /** Replaces the learning-loop adapter. */
  learner?: BootstrapLearner;
}

/** Builds bootstrappers over the owning context's managers; holds only its dependency getters.
 * @internal
 */
export class BootstrapFacade {
  constructor(private readonly deps: BootstrapFacadeDeps) {}

  /** Builds a new bootstrapper on every call; the owning context's managers are touched only here. */
  bootstrapper(options: BootstrapperOptions = {}): Bootstrapper {
    const learning = options.learning ?? {};
    const llm = options.llmProvider;
    const learner: BootstrapLearner = options.learner ?? {
      learn: (opts, learnDeps) =>
        this.deps.learningLoop({ ...learning, ...(llm ? { llmProvider: llm } : {}), ...learnDeps }).learn(opts),
    };
    return new Bootstrapper({
      storage: this.deps.storage,
      entityManager: this.deps.getEntityManager(),
      relationManager: this.deps.getRelationManager(),
      skills: this.deps.getSkillManager(),
      repository: this.deps.getKnowledgeRepository(),
      summarizer: options.summarizer ?? new SummarizationService(),
      keywords: options.keywords ?? new KeywordExtractor(),
      ...(llm ? { llmProvider: llm } : {}),
      learner,
    });
  }
}
