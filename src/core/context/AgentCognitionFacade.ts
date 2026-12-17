/**
 * Lazy agent reasoning and procedural managers of the manager context.
 *
 * @module core/context/AgentCognitionFacade
 * @internal
 */

import { logger } from '../../utils/logger.js';
import type { GraphStorage } from '../GraphStorage.js';
import type { EntityManager } from '../EntityManager.js';
import type { RelationManager } from '../RelationManager.js';
import type { GraphTraversal } from '../GraphTraversal.js';
import type { RankedSearch } from '../../search/RankedSearch.js';
import type { SemanticSearch } from '../../search/SemanticSearch.js';
import { sidecarPath } from '../../utils/sidecarPath.js';
import type { MemoryValidator } from '../../agent/MemoryValidator.js';
import { ProcedureManager } from '../../agent/procedural/ProcedureManager.js';
import {
  ProceduralGraphManager,
  createProceduralGraphBacking,
  type IProceduralGraphBacking,
  type PGPolicy,
  type PGCompletionProvider,
} from '../../agent/procedural/graph/index.js';
import { EventManager } from '../../agent/events/EventManager.js';
import { ProspectiveMemoryManager, type PredicateEvaluator } from '../../agent/ProspectiveMemoryManager.js';
import { FailureManager } from '../../agent/FailureManager.js';
import { PlanManager } from '../../agent/PlanManager.js';
import { AgentReflectionManager } from '../../agent/AgentReflectionManager.js';
import { CausalReasoner } from '../../agent/causal/CausalReasoner.js';
import { WorldModelManager } from '../../agent/world/WorldModelManager.js';
import { ActiveRetrievalController } from '../../agent/retrieval/ActiveRetrievalController.js';
import {
  ReconstructiveMemory,
  type ReconstructiveMemoryConfig,
  type ReconstructiveBacking,
} from '../../agent/reconstruction/index.js';
import { readEnvNumber } from '../../utils/envConfig.js';

type BackingSpec = { type: 'jsonl' | 'sqlite' | 'memory'; path?: string };

/** Constructor dependencies of {@link AgentCognitionFacade}. */
export interface AgentCognitionFacadeDeps {
  storage: GraphStorage;
  /** The base path of the sidecar files; the storage path when unset. */
  sidecarBasePath?: string;
  getEntityManager: () => EntityManager;
  getRelationManager: () => RelationManager;
  getGraphTraversal: () => GraphTraversal;
  getRankedSearch: () => RankedSearch;
  getSemanticSearch: () => SemanticSearch | null;
  getMemoryValidator: () => MemoryValidator;
  /** Code-supplied evaluator for conditional prospective-memory triggers. */
  prospectivePredicateEvaluator?: PredicateEvaluator;
}

/** Config of `createProceduralGraph`: a backing spec (built and owned) or an injected backing (not owned). */
export interface ProceduralGraphConfig {
  backing: BackingSpec | IProceduralGraphBacking;
  policy?: PGPolicy;
  guidanceProvider?: PGCompletionProvider;
  paperCompatible?: boolean;
}

/** Owns the agent reasoning managers; each member resolves once, on first read, and env flags are read at that moment.
 * @internal
 */
export class AgentCognitionFacade {
  private readonly deps: AgentCognitionFacadeDeps;

  private _procedureManager?: ProcedureManager;
  private _proceduralGraphManagers: ProceduralGraphManager[] = [];
  private _eventManager?: EventManager;
  private _prospectiveMemory?: ProspectiveMemoryManager;
  private _failureManager?: FailureManager;
  private _plan?: PlanManager;
  private _reflectionManager?: AgentReflectionManager;
  private _causalReasoner?: CausalReasoner;
  private _worldModelManager?: WorldModelManager;
  private _activeRetrieval?: ActiveRetrievalController;
  private _reconstructiveMemory?: ReconstructiveMemory;

  constructor(deps: AgentCognitionFacadeDeps) {
    this.deps = deps;
  }

  get procedureManager(): ProcedureManager {
    return (this._procedureManager ??= new ProcedureManager(this.deps.getEntityManager(), this.deps.getRelationManager()));
  }

  /** Builds a new manager per call; only managers over a backing built here are disposed by `close()`. */
  async createProceduralGraph(config: ProceduralGraphConfig): Promise<ProceduralGraphManager> {
    const spec = config.backing;
    const ownsBacking = !isProceduralGraphBacking(spec);
    const backing = ownsBacking
      ? await createProceduralGraphBacking({
          type: spec.type,
          path: spec.path ?? this.defaultProceduralGraphPath(spec.type),
        })
      : spec;
    const manager = new ProceduralGraphManager({
      backing,
      ownsBacking,
      policy: config.policy,
      guidanceProvider: config.guidanceProvider,
      paperCompatible: config.paperCompatible,
    });
    if (ownsBacking) this._proceduralGraphManagers.push(manager);
    return manager;
  }

  private defaultProceduralGraphPath(type: BackingSpec['type']): string | undefined {
    return type === 'memory'
      ? undefined
      : sidecarPath(this.deps.sidecarBasePath ?? this.deps.storage.getFilePath(), '-procedural-graph', type === 'sqlite' ? '.db' : '.jsonl');
  }

  /**
   * Starts `dispose()` on every owned procedural graph at once.
   *
   * @returns A promise that settles when every disposal has settled. It never rejects: a failure is logged.
   */
  close(): Promise<void> {
    const disposals = this._proceduralGraphManagers.map((manager) =>
      manager.dispose().catch((error: unknown) => {
        logger.warn('ProceduralGraphManager.dispose() failed during ManagerContext.close()', {
          error: error instanceof Error ? error.message : String(error),
        });
      }),
    );
    this._proceduralGraphManagers = [];
    return Promise.all(disposals).then(() => undefined);
  }

  get eventManager(): EventManager {
    return (this._eventManager ??= new EventManager(this.deps.getEntityManager(), this.deps.getRelationManager()));
  }

  get prospectiveMemory(): ProspectiveMemoryManager {
    if (!this._prospectiveMemory) {
      this._prospectiveMemory = new ProspectiveMemoryManager(this.deps.storage, {
        defaultExpiryHours: readEnvNumber('MEMORY_PROSPECTIVE_DEFAULT_EXPIRY_HOURS', 168, { min: 0 }),
        maxPendingPerSession: readEnvNumber('MEMORY_PROSPECTIVE_MAX_PENDING_PER_SESSION', 100, { integer: true, min: 1 }),
        procedureInvoker: async (procedureId) => {
          const result = await this.procedureManager.invoke(procedureId);
          if (!result.found) {
            throw new Error(`ProcedureInvoker: procedure '${procedureId}' not found`);
          }
        },
        predicateEvaluator: this.deps.prospectivePredicateEvaluator,
      });
    }
    return this._prospectiveMemory;
  }

  get failureManager(): FailureManager {
    return (this._failureManager ??= new FailureManager(this.deps.storage, this.deps.getEntityManager(), {
      defaultLookupLimit: readEnvNumber('MEMORY_FAILURE_LOOKUP_LIMIT', 5, { integer: true, min: 1 }),
      findPlanNodeOwners: (nodeId) => this.plan.findNodeOwners(nodeId),
    }));
  }

  get plan(): PlanManager {
    return (this._plan ??= new PlanManager(this.deps.storage));
  }

  get reflectionManager(): AgentReflectionManager {
    return (this._reflectionManager ??= new AgentReflectionManager(this.deps.storage, this.deps.getEntityManager()));
  }

  get causalReasoner(): CausalReasoner {
    return (this._causalReasoner ??= new CausalReasoner(this.deps.getGraphTraversal()));
  }

  get worldModelManager(): WorldModelManager {
    return (this._worldModelManager ??= new WorldModelManager(
      this.deps.getEntityManager(),
      this.causalReasoner,
      this.deps.getMemoryValidator(),
    ));
  }

  get activeRetrieval(): ActiveRetrievalController {
    return (this._activeRetrieval ??= new ActiveRetrievalController(this.deps.getRankedSearch()));
  }

  /** A truthy `config` replaces the cached instance; its own `backing` key, even `undefined`, wins over the default. */
  reconstructiveMemory(config?: ReconstructiveMemoryConfig): ReconstructiveMemory {
    if (config) {
      const backing = 'backing' in config ? config.backing : this.buildReconstructiveBacking();
      this._reconstructiveMemory = new ReconstructiveMemory({ ...config, backing });
    } else if (!this._reconstructiveMemory) {
      this._reconstructiveMemory = new ReconstructiveMemory({ backing: this.buildReconstructiveBacking() });
    }
    return this._reconstructiveMemory;
  }

  // Agent entities bypass the plain-Entity schema, so they are appended straight to storage.
  private buildReconstructiveBacking(): ReconstructiveBacking {
    const semantic = this.deps.getSemanticSearch();
    const storage = this.deps.storage;
    return {
      createEntities: async (entities) => {
        const existing = new Set((await storage.loadGraph()).entities.map((e) => e.name));
        for (const entity of entities) {
          if (existing.has(entity.name)) continue;
          existing.add(entity.name);
          await storage.appendEntity(entity);
        }
      },
      createRelations: (relations) => this.deps.getRelationManager().createRelations(relations),
      similarity: semantic ? (a, b) => semantic.calculateSimilarity(a, b) : undefined,
      indexEntity: semantic ? (entity) => semantic.indexEntity(entity) : undefined,
    };
  }

  /** Returns the cached prospective memory; never builds. */
  peekProspectiveMemory(): ProspectiveMemoryManager | undefined {
    return this._prospectiveMemory;
  }
}

function isProceduralGraphBacking(value: BackingSpec | IProceduralGraphBacking): value is IProceduralGraphBacking {
  return typeof (value as IProceduralGraphBacking).createGraph === 'function';
}
