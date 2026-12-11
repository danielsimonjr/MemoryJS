/**
 * Lazy agent record-keeping managers of the manager context.
 *
 * @module core/context/AgentBookkeepingFacade
 * @internal
 */

import { FreshnessManager } from '../../features/FreshnessManager.js';
import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { ObservationManager } from '../ObservationManager.js';
import type { SemanticSearch } from '../../search/SemanticSearch.js';
import { ContradictionDetector } from '../../features/ContradictionDetector.js';
import { SemanticForget } from '../../features/SemanticForget.js';
import { MemoryValidator } from '../../agent/MemoryValidator.js';
import { HeuristicManager } from '../../agent/HeuristicManager.js';
import { ObservationDedupManager } from '../../agent/ObservationDedupManager.js';
import { ExclusionManager } from '../../agent/ExclusionManager.js';
import { DecisionManager } from '../../agent/DecisionManager.js';
import { ProjectContextManager } from '../../agent/ProjectContextManager.js';
import { ToolAffordanceManager } from '../../agent/ToolAffordanceManager.js';
import { ToolCallObserver } from '../../agent/ToolCallObserver.js';
import { SpellChecker } from '../../search/SpellChecker.js';
import { asSystemWriter } from '../governedStorage.js';

/** Constructor dependencies of {@link AgentBookkeepingFacade}. */
export interface AgentBookkeepingFacadeDeps {
  storage: GraphStorage;
  getEntityManager: () => EntityManager;
  getObservationManager: () => ObservationManager;
  getSemanticSearch: () => SemanticSearch | null;
}

/** Owns the agent record-keeping managers; each member resolves once, on first read.
 * @internal
 */
export class AgentBookkeepingFacade {
  private readonly deps: AgentBookkeepingFacadeDeps;

  private _heuristicManager?: HeuristicManager;
  private _observationDedupManager?: ObservationDedupManager;
  private _exclusionManager?: ExclusionManager;
  private _decisionManager?: DecisionManager;
  private _projectContextManager?: ProjectContextManager;
  private _spellChecker?: SpellChecker;
  private _toolAffordanceManager?: ToolAffordanceManager;
  private _toolCallObserver?: ToolCallObserver;
  private _memoryValidator?: MemoryValidator;
  private _semanticForget?: SemanticForget;
  private _freshnessManager?: FreshnessManager;

  constructor(deps: AgentBookkeepingFacadeDeps) {
    this.deps = deps;
  }

  get freshnessManager(): FreshnessManager {
    return (this._freshnessManager ??= new FreshnessManager(asSystemWriter(this.deps.storage, 'FreshnessManager')));
  }

  get heuristicManager(): HeuristicManager {
    return (this._heuristicManager ??= new HeuristicManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get observationDedupManager(): ObservationDedupManager {
    return (this._observationDedupManager ??= new ObservationDedupManager(this.deps.storage));
  }

  get exclusionManager(): ExclusionManager {
    return (this._exclusionManager ??= new ExclusionManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get decisionManager(): DecisionManager {
    return (this._decisionManager ??= new DecisionManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get projectContextManager(): ProjectContextManager {
    return (this._projectContextManager ??= new ProjectContextManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get spellChecker(): SpellChecker {
    return (this._spellChecker ??= new SpellChecker(this.deps.storage));
  }

  get toolAffordanceManager(): ToolAffordanceManager {
    return (this._toolAffordanceManager ??= new ToolAffordanceManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get toolCallObserver(): ToolCallObserver {
    return (this._toolCallObserver ??= new ToolCallObserver(this.toolAffordanceManager));
  }

  /** Without a semantic search the detector gets a stub that scores every pair `0`; the threshold is fixed at `0.85`. */
  get memoryValidator(): MemoryValidator {
    return (this._memoryValidator ??= new MemoryValidator(
      new ContradictionDetector(
        this.deps.getSemanticSearch() || ({ calculateSimilarity: async () => 0 } as never),
        0.85,
      ),
    ));
  }

  get semanticForget(): SemanticForget {
    return (this._semanticForget ??= new SemanticForget(
      this.deps.storage,
      this.deps.getObservationManager(),
      this.deps.getEntityManager(),
      this.deps.getSemanticSearch() ?? undefined,
      undefined,
    ));
  }
}
