/** Atomic transaction support for knowledge graph operations. */

import { assertVisibilityWindow } from '../utils/visibilityWindow.js';
import type {
  Entity,
  Relation,
  IGraphStorage,
  KnowledgeGraph,
  LongRunningOperationOptions,
  BatchOperation,
  BatchResult,
  BatchOptions,
  OperationResult,
} from '../types/index.js';
import type { GraphStorage } from './GraphStorage.js';
import { hasWriteLock } from './storageCapabilities.js';
import { PROSPECTIVE_STATE_FIELDS } from './persistedEntityFields.js';
import { validateEntityForCreate, validateEntityUpdate, validateRelationForCreate, assertNameNotReserved, assertCreateAllowed, assertGraphSizeAllows, assertNoRepeatedNames, prepareEntityForCreate, repeatedNameMessage } from './entityCreateChecks.js';
import { preflightGovernanceUpdate, fireGovernanceAudits, type GovernanceAuditEvent, type GovernanceHooks } from './EntityManager.js';
import { GovernanceError } from '../features/GovernanceManager.js';
import { IOManager } from '../features/IOManager.js';
import { KnowledgeGraphError } from '../utils/errors.js';
import { checkCancellation, createProgressReporter, createProgress, sanitizeObject } from '../utils/index.js';

export enum OperationType {
  CREATE_ENTITY = 'CREATE_ENTITY',
  UPDATE_ENTITY = 'UPDATE_ENTITY',
  DELETE_ENTITY = 'DELETE_ENTITY',
  CREATE_RELATION = 'CREATE_RELATION',
  DELETE_RELATION = 'DELETE_RELATION',
}

/** One staged operation in a {@link TransactionManager} transaction. */
export type TransactionOperation =
  | {
      type: OperationType.CREATE_ENTITY;
      data: Omit<Entity, 'createdAt' | 'lastModified'>;
    }
  | {
      type: OperationType.UPDATE_ENTITY;
      data: { name: string; updates: Partial<Entity> };
    }
  | {
      type: OperationType.DELETE_ENTITY;
      data: { name: string };
    }
  | {
      type: OperationType.CREATE_RELATION;
      data: Omit<Relation, 'createdAt' | 'lastModified'>;
    }
  | {
      type: OperationType.DELETE_RELATION;
      data: { from: string; to: string; relationType: string };
    };

/**
 * Acquire the storage's manager-level write lock (`graphMutex`). The same
 * lock serializes `EntityManager`, `RelationManager` and `ObservationManager`
 * writes, so holding it across read-validate-mutate-commit prevents lost
 * updates. Lock order is `graphMutex` then the storage's internal I/O mutex,
 * the same order the managers use. A storage without `graphMutex` gets a
 * no-op release.
 */
async function acquireWriteLock(storage: IGraphStorage, signal?: AbortSignal): Promise<() => void> {
  return hasWriteLock(storage) ? storage.graphMutex.acquire({ signal }) : () => undefined;
}

function emptyBatchResult(): BatchResult {
  return {
    success: true,
    operationsExecuted: 0,
    entitiesCreated: 0,
    entitiesUpdated: 0,
    entitiesDeleted: 0,
    relationsCreated: 0,
    relationsDeleted: 0,
    executionTimeMs: 0,
  };
}

/** Outcome of {@link TransactionManager.commit}. */
export interface TransactionResult {
  success: boolean;
  operationsExecuted: number;
  error?: string;
  rollbackBackup?: string;
}

/** The entity and relation subset of {@link BatchOperation}. */
type GraphOperation = Extract<
  BatchOperation,
  { type: 'createEntity' | 'updateEntity' | 'deleteEntity' | 'createRelation' | 'deleteRelation' }
>;

/** Batch result counter that one {@link GraphOperation} increments. */
type GraphEffect = 'entitiesCreated' | 'entitiesUpdated' | 'entitiesDeleted' | 'relationsCreated' | 'relationsDeleted';

/**
 * The governance hooks of one batch or transaction run, with the audit events of the operations that passed. The
 * caller sends the events after the save, so a run that does not save sends none.
 */
interface GovernanceRun {
  hooks?: GovernanceHooks;
  events: GovernanceAuditEvent[];
  /** The project id that a create stamps on an entity without one, as `EntityManager` does. */
  defaultProjectId?: string;
}

/** Ask `canUpdate` for an entity change, as `EntityManager.updateEntity` does, and keep its audit event. */
function governUpdate(governance: GovernanceRun | undefined, before: Entity, merged: Entity, updates: Partial<Entity>): void {
  if (!governance?.hooks) return;
  const event = preflightGovernanceUpdate(governance.hooks, before, { ...before, ...merged }, updates);
  if (event) governance.events.push(event);
}

/** Ask `canDelete` for an entity, as `EntityManager.deleteEntities` does, and keep its audit event. */
function governDelete(governance: GovernanceRun | undefined, entity: Entity): void {
  if (!governance?.hooks) return;
  const { canDelete } = governance.hooks;
  if (canDelete && !canDelete(entity)) {
    throw new GovernanceError('delete', entity.name, `Governance policy blocked deletion of entity "${entity.name}"`);
  }
  governance.events.push({ operation: 'delete', entityName: entity.name, before: structuredClone(entity) });
}

/** Ask `canUpdate` for each endpoint of a changed relation, as `RelationManager` does, and keep their audit events. */
function governRelationEndpoints(
  governance: GovernanceRun | undefined,
  graph: KnowledgeGraph,
  relation: Pick<Relation, 'from' | 'to'>,
  updates: Partial<Entity>,
): void {
  if (!governance?.hooks) return;
  const events: GovernanceAuditEvent[] = [];
  for (const name of new Set([relation.from, relation.to])) {
    const entity = graph.entities.find(e => e.name === name);
    if (!entity) continue;
    const event = preflightGovernanceUpdate(governance.hooks, entity, { ...entity, ...updates }, updates);
    if (event) events.push(event);
  }
  governance.events.push(...events);
}

/**
 * Apply one entity or relation operation to an in-memory graph.
 * The transaction path and the batch path both call this function.
 * The function throws a KnowledgeGraphError when the operation cannot apply.
 * The batch path counts the returned GraphEffect. The transaction path ignores it.
 *
 * A create rejects an existing name, or an existing from, to and relationType triple.
 * A create sets createdAt and lastModified to the timestamp.
 * An update merges sanitized updates into the entity and sets lastModified.
 * A delete removes the entity and every relation that touches it.
 * A relation delete removes the first relation that matches from, to and relationType.
 *
 * @param graph - Graph to change in place.
 * @param operation - Operation to apply.
 * @param timestamp - Time to write into the changed records.
 * @param governance - The governance hooks of the run. Each operation asks its policy before it changes the graph,
 *   as the managers do, and adds its audit event to the run.
 * @returns Counter name that the operation increments.
 */
function applyGraphOperation(
  graph: KnowledgeGraph,
  operation: GraphOperation,
  timestamp: string,
  governance?: GovernanceRun,
): GraphEffect {
  const hooks = governance?.hooks;
  switch (operation.type) {
    case 'createEntity': {
      // The checks of `EntityManager.createEntities`, from the same module: the create schema, the reserved names
      // and the governance policy. The entity is stored as given, as there.
      // The two timestamps are replaced below, so a stale value in the data is not checked.
      const checked: Record<string, unknown> = { ...operation.data };
      delete checked.createdAt;
      delete checked.lastModified;
      validateEntityForCreate(checked);
      assertNameNotReserved(operation.data);
      if (graph.entities.some(e => e.name === operation.data.name)) {
        throw new KnowledgeGraphError(`Entity "${operation.data.name}" already exists`, 'DUPLICATE_ENTITY');
      }
      assertGraphSizeAllows(graph.entities.length, 1);
      // The shared create routine of EntityManager.createEntities; a batch create stamps the run time.
      const entity = prepareEntityForCreate(operation.data as Entity, {
        timestamp,
        defaultProjectId: governance?.defaultProjectId,
        replaceTimestamps: true,
      });
      assertCreateAllowed(hooks, entity);
      if (governance?.hooks) governance.events.push({ operation: 'create', entityName: entity.name, after: structuredClone(entity) });
      graph.entities.push(entity);
      return 'entitiesCreated';
    }

    case 'updateEntity': {
      const { name, updates } = operation.data;
      const entity = graph.entities.find(e => e.name === name);
      if (!entity) {
        throw new KnowledgeGraphError(`Entity "${name}" not found`, 'ENTITY_NOT_FOUND');
      }
      // The update schema of `EntityManager.updateEntity` drops an unlisted key (`name`, `id`, the state machine of a
      // prospective intention). Sanitize the result too, to prevent prototype pollution.
      const safe = sanitizeObject(validateEntityUpdate(updates) as Record<string, unknown>) as Record<string, unknown>;
      if (safe) for (const key of PROSPECTIVE_STATE_FIELDS) delete safe[key];
      assertVisibilityWindow({ ...entity, ...safe }, name);
      governUpdate(governance, entity, { ...safe, lastModified: timestamp } as Entity, (safe ?? {}) as Partial<Entity>);
      Object.assign(entity, safe);
      entity.lastModified = timestamp;
      return 'entitiesUpdated';
    }

    case 'deleteEntity': {
      const { name } = operation.data;
      const index = graph.entities.findIndex(e => e.name === name);
      if (index === -1) {
        throw new KnowledgeGraphError(`Entity "${name}" not found`, 'ENTITY_NOT_FOUND');
      }
      governDelete(governance, graph.entities[index]);
      graph.entities.splice(index, 1);
      // Delete related relations
      graph.relations = graph.relations.filter(r => r.from !== name && r.to !== name);
      return 'entitiesDeleted';
    }

    case 'createRelation': {
      // The checks of `RelationManager.createRelations`: the create schema (the two timestamps are replaced below, so a
      // stale value is not checked), and both endpoints exist.
      const { createdAt: _createdAt, lastModified: _lastModified, ...checked } = operation.data as Relation;
      validateRelationForCreate(checked);
      for (const endpoint of [operation.data.from, operation.data.to]) {
        if (!graph.entities.some(e => e.name === endpoint)) {
          throw new KnowledgeGraphError(`Relation endpoint "${endpoint}" not found`, 'ENTITY_NOT_FOUND');
        }
      }
      const relation: Relation = {
        ...operation.data,
        createdAt: timestamp,
        lastModified: timestamp,
      };
      const exists = graph.relations.some(
        r => r.from === relation.from && r.to === relation.to && r.relationType === relation.relationType
      );
      if (exists) {
        throw new KnowledgeGraphError(
          `Relation "${relation.from}" -> "${relation.to}" (${relation.relationType}) already exists`,
          'DUPLICATE_RELATION'
        );
      }
      governRelationEndpoints(governance, graph, relation, {});
      graph.relations.push(relation);
      return 'relationsCreated';
    }

    case 'deleteRelation': {
      const { from, to, relationType } = operation.data;
      const index = graph.relations.findIndex(
        r => r.from === from && r.to === to && r.relationType === relationType
      );
      if (index === -1) {
        throw new KnowledgeGraphError(
          `Relation "${from}" -> "${to}" (${relationType}) not found`,
          'RELATION_NOT_FOUND'
        );
      }
      governRelationEndpoints(governance, graph, graph.relations[index], {});
      graph.relations.splice(index, 1);
      return 'relationsDeleted';
    }
  }
}

/** Options of a {@link TransactionManager}. */
export interface TransactionManagerOptions {
  /** The base path from which the backup folder is named. A storage that has no file (PostgreSQL) needs it; the storage path is the default. */
  sidecarBasePath?: string;
}

/** Manages atomic transactions with backup-based rollback. */
export class TransactionManager {
  private operations: TransactionOperation[] = [];
  private inTransaction: boolean = false;
  private ioManager: IOManager;
  private transactionBackup?: string;
  private preCommitGraph?: KnowledgeGraph;
  private governanceHooks?: GovernanceHooks;
  private defaultProjectId?: string;

  /** Set the governance hooks that every operation of this manager obeys, as {@link EntityManager.setGovernanceHooks} does: `canCreate`, `canUpdate` (also for an endpoint of a changed relation), `canDelete`, and `audit` after the commit. Without hooks no policy is checked. */
  setGovernanceHooks(hooks: GovernanceHooks | undefined): void {
    this.governanceHooks = hooks;
  }

  /** Set the project id that a create stamps on an entity without one, as `EntityManager` does with its `defaultProjectId`. */
  setDefaultProjectId(projectId: string | undefined): void {
    this.defaultProjectId = projectId;
  }

  constructor(private storage: IGraphStorage, options: TransactionManagerOptions = {}) {
    // IOManager is still typed against the concrete GraphStorage. It places its backups from the storage
    // file, or from `sidecarBasePath` when the storage has no file (PostgreSQL). Widening it is out of DES-1 scope.
    this.ioManager = new IOManager(storage as GraphStorage, { sidecarBasePath: options.sidecarBasePath });
  }

  /** Begin a new transaction. */
  begin(): void {
    if (this.inTransaction) {
      throw new KnowledgeGraphError('Transaction already in progress', 'TRANSACTION_ACTIVE');
    }

    this.operations = [];
    this.inTransaction = true;
  }

  /** Stage a create entity operation. */
  createEntity(entity: Omit<Entity, 'createdAt' | 'lastModified'>): void {
    this.ensureInTransaction();
    this.operations.push({
      type: OperationType.CREATE_ENTITY,
      data: entity,
    });
  }

  /** Stage an update entity operation. */
  updateEntity(name: string, updates: Partial<Entity>): void {
    this.ensureInTransaction();
    this.operations.push({
      type: OperationType.UPDATE_ENTITY,
      data: { name, updates },
    });
  }

  /** Stage a delete entity operation. */
  deleteEntity(name: string): void {
    this.ensureInTransaction();
    this.operations.push({
      type: OperationType.DELETE_ENTITY,
      data: { name },
    });
  }

  /** Stage a create relation operation. */
  createRelation(relation: Omit<Relation, 'createdAt' | 'lastModified'>): void {
    this.ensureInTransaction();
    this.operations.push({
      type: OperationType.CREATE_RELATION,
      data: relation,
    });
  }

  /** Stage a delete relation operation. */
  deleteRelation(from: string, to: string, relationType: string): void {
    this.ensureInTransaction();
    this.operations.push({
      type: OperationType.DELETE_RELATION,
      data: { from, to, relationType },
    });
  }

  /**
   * Commit the transaction, applying all staged operations atomically.
   *
   * The storage write lock (`graphMutex`) is held from before the backup
   * until the save or the rollback ends, so no other in-process writer can
   * change the graph between the read and the save. `options.signal` can
   * cancel the commit while it waits for that lock. JSONL storage is
   * single-process: the lock cannot coordinate another process.
   */
  async commit(options?: LongRunningOperationOptions): Promise<TransactionResult> {
    this.ensureInTransaction();

    // Setup progress reporter
    const reportProgress = createProgressReporter(options?.onProgress);
    const totalOperations = this.operations.length;
    reportProgress?.(createProgress(0, 100, 'commit'));

    let release: (() => void) | undefined;
    try {
      // Check for early cancellation (inside try block to handle gracefully)
      checkCancellation(options?.signal, 'commit');
      release = await acquireWriteLock(this.storage, options?.signal);
      checkCancellation(options?.signal, 'commit');
      // Phase 1: Create backup for rollback (0-20% progress)
      reportProgress?.(createProgress(5, 100, 'creating backup'));
      const backupResult = await this.ioManager.createBackup({
        description: 'Transaction backup (auto-created)',
      });
      this.transactionBackup = backupResult.path;

      // Check for cancellation after backup
      checkCancellation(options?.signal, 'commit');
      reportProgress?.(createProgress(20, 100, 'backup created'));

      // Phase 2: Load graph (20-30% progress)
      reportProgress?.(createProgress(25, 100, 'loading graph'));
      const graph = await this.storage.getGraphForMutation();
      const timestamp = new Date().toISOString();
      reportProgress?.(createProgress(30, 100, 'graph loaded'));

      // Phase 3: Apply all operations (30-80% progress)
      assertNoRepeatedNames(this.operations.flatMap(op => (op.type === OperationType.CREATE_ENTITY ? [op.data.name] : [])));
      const governance: GovernanceRun = { hooks: this.governanceHooks, events: [], defaultProjectId: this.defaultProjectId };
      let operationsExecuted = 0;
      for (const operation of this.operations) {
        // Check for cancellation between operations
        checkCancellation(options?.signal, 'commit');

        this.applyOperation(graph, operation, timestamp, governance);
        operationsExecuted++;

        // Map operation progress (0-100%) to overall progress (30-80%)
        const opProgress = totalOperations > 0 ? Math.round(30 + (operationsExecuted / totalOperations) * 50) : 80;
        reportProgress?.(createProgress(opProgress, 100, 'applying operations'));
      }

      // Check for cancellation before save
      checkCancellation(options?.signal, 'commit');

      // Phase 4: Save the modified graph (80-95% progress)
      reportProgress?.(createProgress(85, 100, 'saving graph'));
      // Exact pre-commit state for rollback. Taken only once a save is about
      // to run: before this point nothing on disk or in the cache has changed.
      this.preCommitGraph = await this.storage.getGraphForMutation();
      await this.storage.saveGraph(graph);
      reportProgress?.(createProgress(95, 100, 'graph saved'));

      // Clean up transaction state
      this.inTransaction = false;
      this.operations = [];
      this.preCommitGraph = undefined;
      // From here a failure cannot roll the save back (no pre-commit graph is kept), so the audit events go out now.
      fireGovernanceAudits(governance.hooks, governance.events, 'TransactionManager');

      // Delete the transaction backup (no longer needed)
      if (this.transactionBackup) {
        await this.ioManager.deleteBackup(this.transactionBackup);
        this.transactionBackup = undefined;
      }

      // Report completion
      reportProgress?.(createProgress(100, 100, 'commit'));

      return {
        success: true,
        operationsExecuted,
      };
    } catch (error) {
      // Rollback on error
      const rollbackResult = await this.rollback();

      return {
        success: false,
        operationsExecuted: 0,
        error: error instanceof Error ? error.message : String(error),
        rollbackBackup: rollbackResult.backupUsed,
      };
    } finally {
      release?.();
    }
  }

  /**
   * Rollback the current transaction to the exact pre-commit state.
   *
   * When no save was attempted, storage still holds the pre-commit state and
   * nothing is rewritten. When a save was attempted, the in-memory pre-commit
   * graph is saved back unchanged. Rollback does not restore through
   * `restoreFromBackup`, because that path normalizes legacy records (it
   * fills a missing `createdAt` / `lastModified`), which would change data
   * the transaction never touched. The backup file is deleted after a
   * successful rollback and kept for manual recovery when rollback fails.
   */
  async rollback(): Promise<{ success: boolean; backupUsed?: string }> {
    const backupUsed = this.transactionBackup;
    const preCommitGraph = this.preCommitGraph;
    this.inTransaction = false;
    this.operations = [];
    this.preCommitGraph = undefined;

    if (!backupUsed) {
      return { success: false };
    }

    try {
      if (preCommitGraph) {
        await this.storage.saveGraph(preCommitGraph);
      }
      await this.ioManager.deleteBackup(backupUsed);
      this.transactionBackup = undefined;
      return { success: true, backupUsed };
    } catch {
      // Rollback failed - keep backup for manual recovery
      return { success: false, backupUsed };
    }
  }

  /** Check if a transaction is currently in progress. */
  isInTransaction(): boolean {
    return this.inTransaction;
  }

  /** Get the number of staged operations. */
  getOperationCount(): number {
    return this.operations.length;
  }

  /** Throw NO_TRANSACTION unless begin() has started a transaction. */
  private ensureInTransaction(): void {
    if (!this.inTransaction) {
      throw new KnowledgeGraphError('No transaction in progress. Call begin() first.', 'NO_TRANSACTION');
    }
  }

  /** Apply one staged operation to the mutable graph copy; throws on conflict. */
  private applyOperation(graph: KnowledgeGraph, operation: TransactionOperation, timestamp: string, governance: GovernanceRun): void {
    switch (operation.type) {
      case OperationType.CREATE_ENTITY:
        applyGraphOperation(graph, { type: 'createEntity', data: operation.data }, timestamp, governance);
        break;

      case OperationType.UPDATE_ENTITY:
        applyGraphOperation(graph, { type: 'updateEntity', data: operation.data }, timestamp, governance);
        break;

      case OperationType.DELETE_ENTITY:
        applyGraphOperation(graph, { type: 'deleteEntity', data: operation.data }, timestamp, governance);
        break;

      case OperationType.CREATE_RELATION:
        applyGraphOperation(graph, { type: 'createRelation', data: operation.data }, timestamp, governance);
        break;

      case OperationType.DELETE_RELATION:
        applyGraphOperation(graph, { type: 'deleteRelation', data: operation.data }, timestamp, governance);
        break;

      default: {
        // Exhaustiveness check - TypeScript will error if we miss a case
        const _exhaustiveCheck: never = operation;
        throw new KnowledgeGraphError(`Unknown operation type: ${(_exhaustiveCheck as TransactionOperation).type}`, 'UNKNOWN_OPERATION');
      }
    }
  }
}

/** Fluent API for building and executing batch transactions. */
export class BatchTransaction {
  private operations: BatchOperation[] = [];
  private storage: IGraphStorage;
  private governanceHooks?: GovernanceHooks;
  private defaultProjectId?: string;

  /** Set the governance hooks that every operation of this batch obeys, as {@link EntityManager.setGovernanceHooks} does: `canCreate`, `canUpdate` (also for an observation change and for an endpoint of a changed relation), `canDelete`, and `audit` after the save. Without hooks no policy is checked. */
  setGovernanceHooks(hooks: GovernanceHooks | undefined): this {
    this.governanceHooks = hooks;
    return this;
  }

  /** Set the project id that a create stamps on an entity without one, as `EntityManager` does with its `defaultProjectId`. */
  setDefaultProjectId(projectId: string | undefined): this {
    this.defaultProjectId = projectId;
    return this;
  }

  constructor(storage: IGraphStorage) {
    this.storage = storage;
  }

  /** Add a create entity operation. */
  createEntity(entity: Omit<Entity, 'createdAt' | 'lastModified'>): this {
    this.operations.push({ type: 'createEntity', data: entity });
    return this;
  }

  /** Add an update entity operation. */
  updateEntity(name: string, updates: Partial<Entity>): this {
    this.operations.push({ type: 'updateEntity', data: { name, updates } });
    return this;
  }

  /** Add a delete entity operation. */
  deleteEntity(name: string): this {
    this.operations.push({ type: 'deleteEntity', data: { name } });
    return this;
  }

  /** Add a create relation operation. */
  createRelation(relation: Omit<Relation, 'createdAt' | 'lastModified'>): this {
    this.operations.push({ type: 'createRelation', data: relation });
    return this;
  }

  /** Add a delete relation operation. */
  deleteRelation(from: string, to: string, relationType: string): this {
    this.operations.push({ type: 'deleteRelation', data: { from, to, relationType } });
    return this;
  }

  /** Add observations to an existing entity. */
  addObservations(name: string, observations: string[]): this {
    this.operations.push({ type: 'addObservations', data: { name, observations } });
    return this;
  }

  /** Delete observations from an existing entity. */
  deleteObservations(name: string, observations: string[]): this {
    this.operations.push({ type: 'deleteObservations', data: { name, observations } });
    return this;
  }

  /** Add multiple operations from an array. */
  addOperations(operations: BatchOperation[]): this {
    this.operations.push(...operations);
    return this;
  }

  /** Get the number of operations in this batch. */
  size(): number {
    return this.operations.length;
  }

  /** Clear all operations. */
  clear(): this {
    this.operations = [];
    return this;
  }

  /** Get a copy of the operations. */
  getOperations(): BatchOperation[] {
    return [...this.operations];
  }

  /**
   * Execute all operations atomically.
   *
   * Holds the storage write lock (`graphMutex`) from the graph load until the
   * save ends, so concurrent batches and manager writes in this process
   * cannot overwrite each other. `options.signal` cancels the batch only
   * while it waits for the lock. JSONL storage is single-process: the lock
   * cannot coordinate another process that opens the same file.
   */
  async execute(options: BatchOptions = {}): Promise<BatchResult> {
    const startTime = Date.now();
    const result = emptyBatchResult();
    if (this.operations.length === 0) {
      return result;
    }

    let release: () => void;
    try {
      release = await acquireWriteLock(this.storage, options.signal);
    } catch (error) {
      return {
        ...result,
        success: false,
        error: error instanceof Error ? error.message : String(error),
        executionTimeMs: Date.now() - startTime,
      };
    }
    try {
      return await this.executeLocked(options, result, startTime);
    } finally {
      release();
    }
  }

  /** Load, validate, apply and save. Caller must hold the write lock. */
  private async executeLocked(
    options: BatchOptions,
    result: BatchResult,
    startTime: number,
  ): Promise<BatchResult> {
    const { stopOnError = true, validateBeforeExecute = true } = options;

    // Load graph for mutation
    const graph = await this.storage.getGraphForMutation();
    const timestamp = new Date().toISOString();

    // Optional: Validate all operations before executing
    if (validateBeforeExecute) {
      const validationError = this.validateOperations(graph);
      if (validationError) {
        return {
          ...result,
          success: false,
          error: validationError.message,
          failedOperationIndex: validationError.index,
          executionTimeMs: Date.now() - startTime,
        };
      }
    }

    // Track per-operation results when stopOnError is false
    const operationResults: OperationResult[] = [];
    const governance: GovernanceRun = { hooks: this.governanceHooks, events: [], defaultProjectId: this.defaultProjectId };
    let failedCount = 0;

    // Execute operations
    for (let i = 0; i < this.operations.length; i++) {
      const operation = this.operations[i];

      try {
        this.applyBatchOperation(graph, operation, timestamp, result, governance);
        result.operationsExecuted++;
        if (!stopOnError) {
          operationResults.push({ index: i, success: true });
        }
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        result.success = false;
        result.failedOperationIndex ??= i;

        if (stopOnError) {
          result.error = errorMsg;
          result.executionTimeMs = Date.now() - startTime;
          return result;
        }

        failedCount++;
        operationResults.push({ index: i, success: false, error: errorMsg });
      }
    }

    // Attach per-operation results when not stopping on error
    if (!stopOnError && operationResults.length > 0) {
      result.operationResults = operationResults;
      if (failedCount > 0) {
        result.error = `${failedCount} of ${this.operations.length} operations failed`;
      }
    }

    // Save the modified graph if any operations succeeded
    if (result.operationsExecuted > 0) {
      try {
        await this.storage.saveGraph(graph);
        fireGovernanceAudits(governance.hooks, governance.events, 'BatchTransaction');
      } catch (error) {
        result.success = false;
        result.error = `Failed to save graph: ${error instanceof Error ? error.message : String(error)}`;
      }
    }

    result.executionTimeMs = Date.now() - startTime;
    return result;
  }

  /**
   * Validate all operations before executing.
   * @private
   */
  private validateOperations(
    graph: KnowledgeGraph
  ): { message: string; index: number } | null {
    const entityNames = new Set(graph.entities.map(e => e.name));
    const pendingCreates = new Set<string>();
    const pendingDeletes = new Set<string>();

    for (let i = 0; i < this.operations.length; i++) {
      const op = this.operations[i];

      switch (op.type) {
        case 'createEntity': {
          const name = op.data.name;
          if (entityNames.has(name) && !pendingDeletes.has(name)) {
            return { message: `Entity "${name}" already exists`, index: i };
          }
          if (pendingCreates.has(name)) {
            return { message: repeatedNameMessage(name), index: i };
          }
          pendingCreates.add(name);
          break;
        }

        case 'updateEntity':
        case 'addObservations':
        case 'deleteObservations': {
          const name = op.data.name;
          const exists = (entityNames.has(name) || pendingCreates.has(name)) && !pendingDeletes.has(name);
          if (!exists) {
            return { message: `Entity "${name}" not found`, index: i };
          }
          break;
        }

        case 'deleteEntity': {
          const name = op.data.name;
          const exists = (entityNames.has(name) || pendingCreates.has(name)) && !pendingDeletes.has(name);
          if (!exists) {
            return { message: `Entity "${name}" not found for deletion`, index: i };
          }
          pendingDeletes.add(name);
          break;
        }

        case 'createRelation': {
          const { from, to } = op.data;
          const fromExists = (entityNames.has(from) || pendingCreates.has(from)) && !pendingDeletes.has(from);
          const toExists = (entityNames.has(to) || pendingCreates.has(to)) && !pendingDeletes.has(to);
          if (!fromExists) {
            return { message: `Source entity "${from}" not found for relation`, index: i };
          }
          if (!toExists) {
            return { message: `Target entity "${to}" not found for relation`, index: i };
          }
          break;
        }

        case 'deleteRelation': {
          // Relations are validated at execution time
          break;
        }
      }
    }

    return null;
  }

  /**
   * Apply a single batch operation to the graph.
   * @private
   */
  private applyBatchOperation(
    graph: KnowledgeGraph,
    operation: BatchOperation,
    timestamp: string,
    result: BatchResult,
    governance: GovernanceRun,
  ): void {
    switch (operation.type) {
      // Each case builds the operation again, so that operation.type is read once
      // (by this switch) and operation.data once, as before the shared function.
      case 'createEntity':
        result[applyGraphOperation(graph, { type: 'createEntity', data: operation.data }, timestamp, governance)]++;
        break;

      case 'updateEntity':
        result[applyGraphOperation(graph, { type: 'updateEntity', data: operation.data }, timestamp, governance)]++;
        break;

      case 'deleteEntity':
        result[applyGraphOperation(graph, { type: 'deleteEntity', data: operation.data }, timestamp, governance)]++;
        break;

      case 'createRelation':
        result[applyGraphOperation(graph, { type: 'createRelation', data: operation.data }, timestamp, governance)]++;
        break;

      case 'deleteRelation':
        result[applyGraphOperation(graph, { type: 'deleteRelation', data: operation.data }, timestamp, governance)]++;
        break;

      case 'addObservations': {
        const { name, observations } = operation.data;
        const entity = graph.entities.find(e => e.name === name);
        if (!entity) {
          throw new KnowledgeGraphError(`Entity "${name}" not found`, 'ENTITY_NOT_FOUND');
        }
        // Add only new observations
        const existingSet = new Set(entity.observations);
        const newObs = observations.filter((o: string) => !existingSet.has(o));
        const next = [...entity.observations, ...newObs];
        governUpdate(governance, entity, { ...entity, observations: next, lastModified: timestamp }, { observations: next });
        entity.observations = next;
        entity.lastModified = timestamp;
        result.entitiesUpdated++;
        break;
      }

      case 'deleteObservations': {
        const { name, observations } = operation.data;
        const entity = graph.entities.find(e => e.name === name);
        if (!entity) {
          throw new KnowledgeGraphError(`Entity "${name}" not found`, 'ENTITY_NOT_FOUND');
        }
        const toDelete = new Set(observations);
        const next = entity.observations.filter((o: string) => !toDelete.has(o));
        governUpdate(governance, entity, { ...entity, observations: next, lastModified: timestamp }, { observations: next });
        entity.observations = next;
        entity.lastModified = timestamp;
        result.entitiesUpdated++;
        break;
      }

      default: {
        const _exhaustiveCheck: never = operation;
        throw new KnowledgeGraphError(
          `Unknown batch operation type: ${(_exhaustiveCheck as BatchOperation).type}`,
          'UNKNOWN_OPERATION'
        );
      }
    }
  }
}
