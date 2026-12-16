/**
 * Lazy governance, knowledge and RBAC managers of the manager context.
 *
 * @module core/context/KnowledgeGovernanceFacade
 * @internal
 */

import { GovernanceManager } from '../../features/GovernanceManager.js';
import { AuditLog } from '../../features/AuditLog.js';
import { TransitionLedger } from '../TransitionLedger.js';
import { SkillManager } from '../../agent/skills/SkillManager.js';
import { SkillPublisher } from '../../agent/skills/SkillPublisher.js';
import { InstructionSetManager } from '../../agent/knowledge/InstructionSetManager.js';
import { KnowledgeRepository } from '../../agent/knowledge/KnowledgeRepository.js';
import { RbacMiddleware } from '../../agent/rbac/RbacMiddleware.js';
import { RoleAssignmentStore } from '../../agent/rbac/RoleAssignmentStore.js';
import type { SemanticSearch } from '../../search/SemanticSearch.js';
import type { EntityManager, GovernanceHooks } from '../EntityManager.js';
import type { FailureManager } from '../../agent/FailureManager.js';
import type { GraphStorage } from '../GraphStorage.js';
import { readEnvLooseFlag } from '../../utils/envConfig.js';
import { sidecarPath } from '../../utils/sidecarPath.js';
import { logger } from '../../utils/logger.js';

/** Constructor dependencies of {@link KnowledgeGovernanceFacade}. */
export interface KnowledgeGovernanceFacadeDeps {
  storage: GraphStorage;
  /** The base path of the sidecar files; the storage path when unset. */
  sidecarBasePath?: string;
  getEntityManager: () => EntityManager;
  getFailureManager: () => FailureManager;
  /** Reads the semantic search without building it: `undefined` while unresolved. */
  peekSemanticSearch: () => SemanticSearch | null | undefined;
  /** Confinement root of the skill publisher; absent means `process.cwd()`. */
  skillPublishRoot?: string;
}

/** Owns the governance, knowledge and RBAC managers; each member resolves once, on first read.
 * @internal
 */
export class KnowledgeGovernanceFacade {
  private readonly deps: KnowledgeGovernanceFacadeDeps;

  private _governanceManager?: GovernanceManager;
  private _governanceHooks?: GovernanceHooks;
  // `undefined` = unresolved, `null` = gated off.
  private _transitionLedger?: TransitionLedger | null;
  private _skillManager?: SkillManager;
  private _instructionSets?: InstructionSetManager;
  private _knowledgeRepository?: KnowledgeRepository;
  private _skillPublisher?: SkillPublisher;
  private _roleAssignmentStore?: RoleAssignmentStore;
  private _rbacMiddleware?: RbacMiddleware;

  constructor(deps: KnowledgeGovernanceFacadeDeps) {
    this.deps = deps;
  }

  /** Wait for the pending governance audit appends and ledger appends; nothing to wait for in a member that was never built. */
  async flushAudits(): Promise<void> {
    await Promise.all([this.flushGovernanceAudits(), this.flushLedger()]);
  }

  /** Wait for the pending governance audit appends; nothing to wait for when the manager was never built. */
  async flushGovernanceAudits(): Promise<void> {
    await this._governanceManager?.flushAudits();
  }

  /** Wait for the pending transition ledger appends; nothing to wait for when the ledger was never built. */
  async flushLedger(): Promise<void> {
    await this._transitionLedger?.flush();
  }

  get governanceManager(): GovernanceManager {
    if (!this._governanceManager) {
      const auditPath = process.env.MEMORY_AUDIT_LOG_FILE || sidecarPath(this.deps.sidecarBasePath ?? this.deps.storage.getFilePath(), '-audit');
      this._governanceManager = new GovernanceManager(this.deps.storage, new AuditLog(auditPath));
    }
    return this._governanceManager;
  }

  /** Returns the shared hooks, or `undefined` unless `MEMORY_GOVERNANCE_ENABLED` is `'true'`; the flag is re-read on every call.
   * @internal
   */
  getGovernanceHooks(): GovernanceHooks | undefined {
    if (process.env.MEMORY_GOVERNANCE_ENABLED !== 'true') return undefined;
    if (!this._governanceHooks) {
      const gov = this.governanceManager;
      this._governanceHooks = {
        canCreate: (entity, context) => gov.getPolicy().canCreate?.(entity, context) ?? true,
        canUpdate: (entity, updates, context) => gov.getPolicy().canUpdate?.(entity, updates, context) ?? true,
        canDelete: (entity, context) => gov.getPolicy().canDelete?.(entity, context) ?? true,
        audit: (event) =>
          gov.appendAudit({
            operation: event.operation,
            entityName: event.entityName,
            agentId: event.actor?.id,
            before: event.before,
            after: event.after,
            status: 'committed',
          }),
      };
    }
    return this._governanceHooks;
  }

  get transitionLedger(): TransitionLedger | null {
    if (this._transitionLedger === undefined) {
      if (readEnvLooseFlag('MEMORY_TRANSITION_LEDGER', false)) {
        this._transitionLedger = new TransitionLedger(this.deps.sidecarBasePath ?? this.deps.storage.getFilePath());
        this._transitionLedger.attachToEmitter(this.deps.storage.events, (error: unknown) => {
          logger.warn('TransitionLedger append failed; the transition is not on disk', {
            error: error instanceof Error ? error.message : String(error),
          });
        });
      } else {
        this._transitionLedger = null;
      }
    }
    return this._transitionLedger;
  }

  /** Uses the semantic search only when it is already resolved; never builds it. */
  get skillManager(): SkillManager {
    if (!this._skillManager) {
      const manager = new SkillManager(this.deps.storage, this.deps.getEntityManager());
      const semantic = this.deps.peekSemanticSearch();
      if (semantic) manager.setSemanticSearch(semantic);
      this._skillManager = manager;
    }
    return this._skillManager;
  }

  get instructionSets(): InstructionSetManager {
    return (this._instructionSets ??= new InstructionSetManager(this.deps.storage, {
      ledger: this.transitionLedger,
      entityManager: this.deps.getEntityManager(),
    }));
  }

  get knowledgeRepository(): KnowledgeRepository {
    return (this._knowledgeRepository ??= new KnowledgeRepository({
      storage: this.deps.storage,
      instructionSets: this.instructionSets,
      skills: this.skillManager,
      failures: this.deps.getFailureManager(),
      entityManager: this.deps.getEntityManager(),
      governanceHooks: this.getGovernanceHooks(),
    }));
  }

  get skillPublisher(): SkillPublisher {
    return (this._skillPublisher ??= new SkillPublisher(
      this.deps.storage,
      this.skillManager,
      this.deps.skillPublishRoot !== undefined ? { root: this.deps.skillPublishRoot } : {},
    ));
  }

  get roleAssignmentStore(): RoleAssignmentStore {
    return (this._roleAssignmentStore ??= new RoleAssignmentStore());
  }

  get rbacMiddleware(): RbacMiddleware {
    return (this._rbacMiddleware ??= new RbacMiddleware(this.roleAssignmentStore));
  }

  /** Returns the cached skill manager; never builds. */
  peekSkillManager(): SkillManager | undefined {
    return this._skillManager;
  }

  /** Returns the cached instruction sets; never builds. */
  peekInstructionSets(): InstructionSetManager | undefined {
    return this._instructionSets;
  }

  /** Returns the cached knowledge repository; never builds. */
  peekKnowledgeRepository(): KnowledgeRepository | undefined {
    return this._knowledgeRepository;
  }

  /** Returns the cached skill publisher; never builds. */
  peekSkillPublisher(): SkillPublisher | undefined {
    return this._skillPublisher;
  }
}
