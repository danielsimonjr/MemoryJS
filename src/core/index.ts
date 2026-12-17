/**
 * Core Module Barrel Export
 * Phase 4: Added ObservationManager, HierarchyManager, and GraphTraversal exports
 */

export { GraphStorage } from './GraphStorage.js';
// S9: re-export via the registration shim so that evaluating this barrel also
// registers the SQLiteStorage constructor with StorageFactory (which no longer
// static-imports the SQLiteStorage module itself).
export { SQLiteStorage } from './sqlite-register.js';
export { EntityManager } from './EntityManager.js';
export type { EntityManagerOptions } from './EntityManager.js';
export { RelationManager } from './RelationManager.js';
export { ObservationManager } from './ObservationManager.js';
export { HierarchyManager } from './HierarchyManager.js';
export { ManagerContext } from './ManagerContext.js';
export type { ManagerContextOptions, ProceduralGraphConfig } from './ManagerContext.js';
// Phase 4 Sprint 6-8: Graph traversal algorithms
export { GraphTraversal } from './GraphTraversal.js';
// Backward compatibility alias
export { ManagerContext as KnowledgeGraphManager } from './ManagerContext.js';
export {
  TransactionManager,
  OperationType,
  BatchTransaction,
  type TransactionManagerOptions,
  type TransactionOperation,
  type TransactionResult,
} from './TransactionManager.js';
export {
  createStorage,
  createStorageFromPath,
  preloadSQLiteStorage,
  registerSQLiteStorage,
} from './StorageFactory.js';
// DES-1: storage capability guards
export {
  hasDeltaPrimitives,
  hasWriteLock,
  withStorageWriteLock,
  type DeltaCapableStorage,
  type WriteLockableStorage,
} from './storageCapabilities.js';
// Phase 10 Sprint 2: Graph change events
export { GraphEventEmitter } from './GraphEventEmitter.js';
// Named reference index
export { RefIndex, type RefEntry, type RefIndexStats } from './RefIndex.js';
// Phase 2B: Transition ledger for state change auditing
export { TransitionLedger } from './TransitionLedger.js';
export type { TransitionEvent, TransitionFilter } from './TransitionLedger.js';

// CMP-4: types returned by public ManagerContext getters (observationStore, entity state machine)
export { ObservationStore, type ObservationStoreStats } from './ObservationStore.js';
export {
  EntityStateMachine,
  IllegalStatusTransitionError,
  DEFAULT_ENTITY_STATUS,
  canTransition,
  effectiveStatus,
} from './EntityStateMachine.js';
