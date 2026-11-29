/**
 * Procedural Memory Module — Barrel Export (3B.4)
 *
 * @module agent/procedural
 */

export {
  ProcedureManager,
  type ProcedureManagerConfig,
  type InvocationResult,
} from './ProcedureManager.js';
export {
  ProcedureStore,
  decodeProcedure,
  migrateLegacyProcedures,
  stepEntityName,
  fallbackEntityName,
  PROCEDURE_ENTITY_TYPE,
  PROCEDURE_STEP_ENTITY_TYPE,
  HAS_STEP_RELATION,
  PRECEDES_RELATION,
  HAS_FALLBACK_RELATION,
  HAS_NAME_RELATION,
  PROCEDURE_NAME_ENTITY_TYPE,
  PROCEDURE_OBSERVATION_PREFIXES,
  nameEntityName,
} from './ProcedureStore.js';
export { StepSequencer } from './StepSequencer.js';
export * from './graph/index.js';
