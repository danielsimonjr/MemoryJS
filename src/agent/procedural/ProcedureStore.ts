/**
 * Procedure Store (3B.4)
 *
 * Persists `Procedure` records as real graph structure instead of JSON
 * blobs, so procedure content is queryable and traversable:
 *
 * - The procedure itself is an `entityType: 'procedure'` entity (name =
 *   `procedure.id`). Its observations carry the description plus
 *   human-readable scalar lines (`[success-rate]: 0.85`,
 *   `[execution-count]: 12`). Tags = `['procedure', ...triggers]`.
 * - The name, when it is not blank and differs from the id, is a companion
 *   `entityType: 'procedure-name'` entity named `${procedureId}::name`
 *   (one observation: the name; `parentId` = the procedure id), linked by
 *   procedure —`has_name`→ companion. `load` reads the name only through
 *   that relation and returns the id when there is none. A save replaces
 *   the companion with the steps, so there is never a second one, and a
 *   save whose name equals the id removes it. Older readers (4.2.0 to
 *   5.1.0) ignore the companion and return name = id; their writes keep
 *   it. Residual: a delete by an older version (`deleteEntities([id])`)
 *   leaves the companion as an orphan entity with no relation. No reader
 *   uses an orphan, and the next save of that id replaces it.
 * - Every step is its own `entityType: 'procedure-step'` entity named
 *   `${procedureId}::step-${order}` (fallbacks: `${parentStepName}::fallback`,
 *   recursively). Step observations encode one field per line:
 *   `[order]: <n>`, `[action]: <action>`, `[timeout]: <ms>`, and one
 *   `[param]: <JSON-key>=<JSON-value>` line per parameter — key and value
 *   are JSON-encoded separately so arbitrary strings (equals signs,
 *   newlines, unicode) roundtrip.
 * - Relations wire it together: procedure —`has_step`→ each top-level
 *   step, step —`precedes`→ the next step in sequence, and step
 *   —`has_fallback`→ its fallback step. Step entities set `parentId` to
 *   the procedure id for hierarchy integration.
 *
 * Legacy JSON-blob procedures (`[procedure-steps]:` / `[procedure-meta]:`
 * observations) remain decodable via `decodeProcedure` and are
 * auto-migrated to the decomposed shape on `load()`; use
 * `migrateLegacyProcedures` for bulk migration.
 *
 * @module agent/procedural/ProcedureStore
 */

import { assertNoRepeatedNames } from '../../core/entityCreateChecks.js';
import type { Entity, Relation } from '../../types/index.js';
import type { EntityManager } from '../../core/EntityManager.js';
import type { RelationManager } from '../../core/RelationManager.js';
import type { Procedure, ProcedureStep } from '../../types/procedure.js';
import { decodeKeyValueBody, encodeKeyValueBody } from '../keyValueLine.js';
import {
  BatchCreateEntitiesSchema,
  BatchCreateRelationsSchema,
} from '../../utils/schemas.js';
import { ValidationError } from '../../utils/errors.js';

/**
 * Per-graph, per-id write queues. Keyed by the `EntityManager`, so two
 * stores over the same manager share one queue per procedure id.
 */
const writeQueues = new WeakMap<EntityManager, Map<string, Promise<void>>>();

/** Run `task` after every earlier queued write of `id` on `entityManager`. */
async function serializeById(
  entityManager: EntityManager,
  id: string,
  task: () => Promise<void>,
): Promise<void> {
  let queues = writeQueues.get(entityManager);
  if (!queues) {
    queues = new Map();
    writeQueues.set(entityManager, queues);
  }
  const previous = queues.get(id) ?? Promise.resolve();
  const run = previous.then(task);
  const tail = run.catch(() => undefined);
  queues.set(id, tail);
  try {
    await run;
  } finally {
    if (queues.get(id) === tail) queues.delete(id);
  }
}

/** Legacy sentinel prefixes for the JSON-blob observation lines. */
const STEPS_PREFIX = '[procedure-steps]:';
const META_PREFIX = '[procedure-meta]:';

/** Scalar observation prefixes on the procedure entity. */
const SUCCESS_RATE_PREFIX = '[success-rate]: ';
const EXECUTION_COUNT_PREFIX = '[execution-count]: ';

/** Field observation prefixes on step entities. */
const ORDER_PREFIX = '[order]: ';
const ACTION_PREFIX = '[action]: ';
const TIMEOUT_PREFIX = '[timeout]: ';
const PARAM_PREFIX = '[param]: ';

export const PROCEDURE_ENTITY_TYPE = 'procedure';
export const PROCEDURE_STEP_ENTITY_TYPE = 'procedure-step';

/** Relation types linking procedures and steps. */
export const HAS_STEP_RELATION = 'has_step';
export const PRECEDES_RELATION = 'precedes';
export const HAS_FALLBACK_RELATION = 'has_fallback';

/** Entity type of the companion entity that holds a procedure's name. */
export const PROCEDURE_NAME_ENTITY_TYPE = 'procedure-name';
/** Relation from a procedure to its name companion. */
export const HAS_NAME_RELATION = 'has_name';

/**
 * Observation prefixes that the procedure codec reserves on procedure and
 * step entities. `GuardedComponentEdit` refuses edits that use them.
 */
export const PROCEDURE_OBSERVATION_PREFIXES = [
  SUCCESS_RATE_PREFIX,
  EXECUTION_COUNT_PREFIX,
  ORDER_PREFIX,
  ACTION_PREFIX,
  TIMEOUT_PREFIX,
  PARAM_PREFIX,
  STEPS_PREFIX,
  META_PREFIX,
] as const;

/** Entity name of the name companion of a procedure. */
export function nameEntityName(procedureId: string): string {
  return `${procedureId}::name`;
}

/**
 * True when the procedure name is stored: a non-blank name that differs
 * from the id. Any other name reads back as the id.
 */
function storesName(procedure: Procedure): boolean {
  return (
    typeof procedure.name === 'string' &&
    procedure.name.trim() !== '' &&
    procedure.name !== procedure.id
  );
}

/** Entity name for a top-level step of a procedure. */
export function stepEntityName(procedureId: string, order: number): string {
  return `${procedureId}::step-${order}`;
}

/** Entity name for the fallback of a step entity. */
export function fallbackEntityName(parentStepName: string): string {
  return `${parentStepName}::fallback`;
}

/**
 * Saves and loads procedures as graph entities and relations.
 *
 * The procedure, each step and each fallback become separate entities, so
 * search and traversal can reach procedure content.
 */
export class ProcedureStore {
  constructor(
    private readonly entityManager: EntityManager,
    private readonly relationManager: RelationManager,
  ) {}

  /**
   * Persist a procedure (upsert). The entity name = `procedure.id`; each step
   * (and recursive fallback) becomes its own `procedure-step` entity
   * linked via `has_step` / `precedes` / `has_fallback` relations.
   * When a procedure with the same id exists, `procedure` replaces it
   * through `update`: description, triggers, scalars and the whole step
   * graph are the new ones, and no old step remains. Step `order` values
   * are assumed unique within a procedure (they name the step entities).
   *
   * The whole new graph is validated before any write, so a rejected
   * procedure leaves the stored one unchanged. A later write failure
   * writes the old procedure entity and step graph back. Saves and updates
   * of one id run one at a time (per `EntityManager`), so parallel saves
   * never mix steps.
   *
   * @throws ValidationError when an entity with this name exists and is
   *   not a procedure, or when the new procedure fails validation.
   */
  async save(procedure: Procedure): Promise<void> {
    await serializeById(this.entityManager, procedure.id, async () => {
      const existing = await this.entityManager.getEntity(procedure.id);
      assertProcedureOrAbsent(procedure.id, existing);
      validateProcedureGraph(procedure);
      await this.assertCompanionSlotFree(procedure);
      if (existing) {
        await this.replace(procedure);
        return;
      }
      // A name companion left by a delete in an older version would make
      // createEntities skip the new one, so the stale name would stay.
      const orphan = await this.entityManager.getEntity(nameEntityName(procedure.id));
      if (orphan?.entityType === PROCEDURE_NAME_ENTITY_TYPE) {
        await this.entityManager.deleteEntities([orphan.name]);
      }
      await this.entityManager.createEntities([procedureEntity(procedure)]);
      await this.createStepGraph(procedure);
    });
  }

  /**
   * Load a procedure by id, or undefined if not found. Tolerant of
   * partial encodings — steps default to `[]`, scalars to zero.
   *
   * **Side effect (auto-migration):** when the entity still uses the
   * legacy JSON-blob encoding (`[procedure-steps]:` observation), it is
   * decoded with the legacy decoder and then rewritten in place to the
   * decomposed graph shape (step entities + relations) before returning.
   */
  async load(id: string): Promise<Procedure | undefined> {
    const entity = await this.entityManager.getEntity(id);
    if (!entity || entity.entityType !== PROCEDURE_ENTITY_TYPE) return undefined;

    if (hasLegacyEncoding(entity.observations)) {
      const legacy = decodeProcedure(id, entity.observations);
      await this.update(legacy); // auto-migrate to the decomposed shape
      return legacy;
    }

    let successRate = 0;
    let executionCount = 0;
    const descriptionLines: string[] = [];
    for (const obs of entity.observations) {
      if (obs.startsWith(SUCCESS_RATE_PREFIX)) {
        const n = Number(obs.slice(SUCCESS_RATE_PREFIX.length));
        if (Number.isFinite(n)) successRate = n;
      } else if (obs.startsWith(EXECUTION_COUNT_PREFIX)) {
        const n = Number(obs.slice(EXECUTION_COUNT_PREFIX.length));
        if (Number.isFinite(n)) executionCount = n;
      } else {
        descriptionLines.push(obs);
      }
    }

    return {
      id,
      name: (await this.loadName(id)) ?? id,
      description: descriptionLines.join('\n'),
      steps: await this.loadSteps(id),
      triggers: (entity.tags ?? []).filter(t => t !== 'procedure'),
      successRate,
      executionCount,
    };
  }

  /**
   * Replace an existing procedure's steps + metadata. Deletes the
   * procedure's current step entities (cascading their relations — see
   * `EntityManager.deleteEntities`) and recreates the step graph from
   * `procedure.steps`. Throws if the entity doesn't exist. Validation,
   * restore on failure and per-id ordering are the same as in `save`.
   *
   * @throws ValidationError when the entity is not a procedure, or when
   *   the new procedure fails validation.
   */
  async update(procedure: Procedure): Promise<void> {
    await serializeById(this.entityManager, procedure.id, async () => {
      const existing = await this.entityManager.getEntity(procedure.id);
      assertProcedureOrAbsent(procedure.id, existing);
      validateProcedureGraph(procedure);
      await this.assertCompanionSlotFree(procedure);
      await this.replace(procedure);
    });
  }

  /**
   * Delete a procedure with its steps, fallbacks, name companion and all
   * their relations. Returns false when no procedure has this id.
   *
   * @throws ValidationError when the entity exists and is not a procedure.
   */
  async delete(id: string): Promise<boolean> {
    let deleted = false;
    await serializeById(this.entityManager, id, async () => {
      const existing = await this.entityManager.getEntity(id);
      assertProcedureOrAbsent(id, existing);
      if (!existing) return;
      const owned = await this.collectStepEntityNames(id);
      // deleteEntities drops every relation that touches a deleted entity.
      await this.entityManager.deleteEntities([id, ...owned]);
      deleted = true;
    });
    return deleted;
  }

  /**
   * The stored name: the observation of the companion that the procedure
   * reaches through `has_name`. A companion with no relation is not read.
   */
  private async loadName(id: string): Promise<string | undefined> {
    const relations = await this.relationManager.getRelations(id);
    for (const r of relations) {
      if (r.from !== id || r.relationType !== HAS_NAME_RELATION) continue;
      const companion = await this.entityManager.getEntity(r.to);
      if (companion?.entityType === PROCEDURE_NAME_ENTITY_TYPE && companion.observations.length > 0) {
        return companion.observations[0];
      }
    }
    return undefined;
  }

  /** Throw when the companion name is taken by an entity of another type. */
  private async assertCompanionSlotFree(procedure: Procedure): Promise<void> {
    if (!storesName(procedure)) return;
    const name = nameEntityName(procedure.id);
    const entity = await this.entityManager.getEntity(name);
    if (entity && entity.entityType !== PROCEDURE_NAME_ENTITY_TYPE) {
      throw new ValidationError(
        `Entity '${name}' exists and is not a procedure name (entityType '${entity.entityType}')`,
        [`name: '${name}' is taken by a '${entity.entityType}' entity`],
      );
    }
  }

  // -------- internals --------

  /**
   * Replace the stored procedure with `procedure`. The caller holds the
   * id queue and has validated the new graph. On a write failure, the old
   * entity fields and the old step graph are written back, and the
   * original error is rethrown.
   */
  private async replace(procedure: Procedure): Promise<void> {
    const old = await this.entityManager.getEntity(procedure.id);
    const oldStepNames = await this.collectStepEntityNames(procedure.id);
    const oldSteps: Entity[] = [];
    for (const name of oldStepNames) {
      const entity = await this.entityManager.getEntity(name);
      if (entity) oldSteps.push(entity);
    }
    const oldRelations = await this.collectGraphRelations(procedure.id, oldStepNames);

    // updateEntity throws EntityNotFoundError when missing, before any
    // other write.
    await this.entityManager.updateEntity(procedure.id, {
      observations: encodeProcedureObservations(procedure),
      tags: procedureTags(procedure),
    });
    try {
      if (oldStepNames.length > 0) {
        // deleteEntities also drops every relation touching the deleted
        // step entities (has_step / precedes / has_fallback).
        await this.entityManager.deleteEntities(oldStepNames);
      }
      await this.createStepGraph(procedure);
    } catch (error) {
      await this.restore(procedure, old, oldSteps, oldRelations);
      throw error;
    }
  }

  /** Write back a snapshot that `replace` took. Best effort. */
  private async restore(
    procedure: Procedure,
    old: Entity | null,
    oldSteps: Entity[],
    oldRelations: Relation[],
  ): Promise<void> {
    try {
      if (old) {
        await this.entityManager.updateEntity(procedure.id, {
          observations: old.observations,
          tags: old.tags ?? [],
        });
      }
      const candidates = new Set(buildStepGraph(procedure).entities.map(e => e.name));
      for (const name of await this.collectStepEntityNames(procedure.id)) candidates.add(name);
      const present: string[] = [];
      for (const name of candidates) {
        if (await this.entityManager.getEntity(name)) present.push(name);
      }
      if (present.length > 0) await this.entityManager.deleteEntities(present);
      if (oldSteps.length > 0) {
        await this.entityManager.createEntities(
          oldSteps.map(e => ({
            name: e.name,
            entityType: e.entityType,
            observations: e.observations,
            ...(e.parentId !== undefined ? { parentId: e.parentId } : {}),
            ...(e.tags !== undefined ? { tags: e.tags } : {}),
          })),
        );
      }
      if (oldRelations.length > 0) {
        await this.relationManager.createRelations(
          oldRelations.map(r => ({ from: r.from, to: r.to, relationType: r.relationType })),
        );
      }
    } catch {
      // The caller rethrows the original error; that error explains the
      // failure better than a failed restore can.
    }
  }

  /** The has_step / precedes / has_fallback relations of a step graph. */
  private async collectGraphRelations(
    procedureId: string,
    stepNames: string[],
  ): Promise<Relation[]> {
    const types = new Set([HAS_STEP_RELATION, PRECEDES_RELATION, HAS_FALLBACK_RELATION, HAS_NAME_RELATION]);
    const seen = new Set<string>();
    const out: Relation[] = [];
    for (const name of [procedureId, ...stepNames]) {
      for (const r of await this.relationManager.getRelations(name)) {
        if (r.from !== name || !types.has(r.relationType)) continue;
        const key = JSON.stringify([r.from, r.relationType, r.to]);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(r);
      }
    }
    return out;
  }

  /** Create step entities + linking relations for `procedure.steps`. */
  private async createStepGraph(procedure: Procedure): Promise<void> {
    const { entities, relations } = buildStepGraph(procedure);
    if (entities.length > 0) {
      await this.entityManager.createEntities(entities);
    }
    if (relations.length > 0) {
      await this.relationManager.createRelations(relations);
    }
  }

  /**
   * All step entity names reachable from the procedure via `has_step`
   * then recursive `has_fallback` edges, plus the name companion.
   */
  private async collectStepEntityNames(procedureId: string): Promise<string[]> {
    const procRelations = await this.relationManager.getRelations(procedureId);
    const queue = procRelations
      .filter(r => r.from === procedureId && r.relationType === HAS_STEP_RELATION)
      .map(r => r.to);
    const seen = new Set<string>();
    // The name companion belongs to the step graph: it is replaced and
    // restored with the steps. A companion with no has_name relation (left
    // by a delete in an older version) is included, so it is replaced and
    // never read.
    for (const r of procRelations) {
      if (r.from === procedureId && r.relationType === HAS_NAME_RELATION) seen.add(r.to);
    }
    const companion = await this.entityManager.getEntity(nameEntityName(procedureId));
    if (companion?.entityType === PROCEDURE_NAME_ENTITY_TYPE) seen.add(companion.name);
    while (queue.length > 0) {
      const name = queue.pop() as string;
      if (seen.has(name)) continue;
      seen.add(name);
      const stepRelations = await this.relationManager.getRelations(name);
      for (const r of stepRelations) {
        if (r.from === name && r.relationType === HAS_FALLBACK_RELATION && !seen.has(r.to)) {
          queue.push(r.to);
        }
      }
    }
    return [...seen];
  }

  /**
   * Load top-level steps via `has_step`, ordered by the `precedes` chain
   * (preserving the original array order); falls back to a numeric sort
   * on `[order]` when the chain is incomplete.
   */
  private async loadSteps(procedureId: string): Promise<ProcedureStep[]> {
    const procRelations = await this.relationManager.getRelations(procedureId);
    const topNames = procRelations
      .filter(r => r.from === procedureId && r.relationType === HAS_STEP_RELATION)
      .map(r => r.to);
    if (topNames.length === 0) return [];

    const topSet = new Set(topNames);
    const successor = new Map<string, string>();
    const byName = new Map<string, ProcedureStep>();

    for (const name of topNames) {
      const step = await this.loadStepTree(name, topSet, successor);
      if (step) byName.set(name, step);
    }

    const hasIncoming = new Set(successor.values());
    const head = topNames.find(n => byName.has(n) && !hasIncoming.has(n));
    const chain: ProcedureStep[] = [];
    const visited = new Set<string>();
    let cursor = head;
    while (cursor !== undefined && byName.has(cursor) && !visited.has(cursor)) {
      visited.add(cursor);
      chain.push(byName.get(cursor) as ProcedureStep);
      cursor = successor.get(cursor);
    }
    if (chain.length === byName.size) return chain;

    return [...byName.values()].sort((a, b) => a.order - b.order);
  }

  /**
   * Load one step entity plus its recursive fallback chain. Records the
   * step's `precedes` successor (among `topSet`) into `successor` when
   * provided. Returns null when the entity is missing or not a step.
   */
  private async loadStepTree(
    name: string,
    topSet?: Set<string>,
    successor?: Map<string, string>,
  ): Promise<ProcedureStep | null> {
    const entity = await this.entityManager.getEntity(name);
    if (!entity || entity.entityType !== PROCEDURE_STEP_ENTITY_TYPE) return null;
    const step = decodeStepObservations(entity.observations);
    const relations = await this.relationManager.getRelations(name);
    for (const rel of relations) {
      if (rel.from !== name) continue;
      if (rel.relationType === PRECEDES_RELATION && topSet?.has(rel.to)) {
        successor?.set(name, rel.to);
      } else if (rel.relationType === HAS_FALLBACK_RELATION) {
        const fallback = await this.loadStepTree(rel.to);
        if (fallback) step.fallback = fallback;
      }
    }
    return step;
  }
}

/**
 * Scan every `entityType: 'procedure'` entity and migrate any that still
 * use the legacy JSON-blob encoding to the decomposed graph shape.
 *
 * @returns Number of procedures migrated.
 */
export async function migrateLegacyProcedures(
  entityManager: EntityManager,
  relationManager: RelationManager,
): Promise<number> {
  const procedures = await entityManager.listEntities({
    entityType: PROCEDURE_ENTITY_TYPE,
  });
  const legacyIds = procedures
    .filter(e => hasLegacyEncoding(e.observations))
    .map(e => e.name);

  const store = new ProcedureStore(entityManager, relationManager);
  for (const id of legacyIds) {
    await store.load(id); // load() auto-migrates legacy entities
  }
  return legacyIds.length;
}

// -------- validation --------

/** Throw when `entity` exists and is not a procedure entity. */
function assertProcedureOrAbsent(id: string, entity: Entity | null | undefined): void {
  if (entity && entity.entityType !== PROCEDURE_ENTITY_TYPE) {
    throw new ValidationError(
      `Entity '${id}' exists and is not a procedure (entityType '${entity.entityType}')`,
      [`name: '${id}' is taken by a '${entity.entityType}' entity`],
    );
  }
}

/**
 * Validate the procedure entity, every step entity and every relation
 * with the schemas of `createEntities` and `createRelations`, so a
 * rejected procedure fails before any write.
 */
function validateProcedureGraph(procedure: Procedure): void {
  const { entities, relations } = buildStepGraph(procedure);
  // Two steps with one order map to one step entity; refuse them before the first write.
  assertNoRepeatedNames([procedure.id, ...entities.map(e => e.name)]);
  const entityCheck = BatchCreateEntitiesSchema.safeParse([procedureEntity(procedure), ...entities]);
  if (!entityCheck.success) {
    throw new ValidationError(
      'Invalid entity data',
      entityCheck.error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
    );
  }
  if (relations.length > 0) {
    const relationCheck = BatchCreateRelationsSchema.safeParse(relations);
    if (!relationCheck.success) {
      throw new ValidationError(
        'Invalid relation data',
        relationCheck.error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
      );
    }
  }
}

// -------- encoding / decoding --------

/** Tags of the procedure entity. */
function procedureTags(procedure: Procedure): string[] {
  return ['procedure', ...(procedure.triggers ?? [])];
}

/** The procedure entity in the shape that `createEntities` takes. */
function procedureEntity(procedure: Procedure): Entity {
  return {
    name: procedure.id,
    entityType: PROCEDURE_ENTITY_TYPE,
    observations: encodeProcedureObservations(procedure),
    tags: procedureTags(procedure),
  };
}

/** True when the observation list still uses the legacy JSON-blob shape. */
function hasLegacyEncoding(observations: string[]): boolean {
  return observations.some(
    obs => obs.startsWith(STEPS_PREFIX) || obs.startsWith(META_PREFIX),
  );
}

/**
 * Observation list for the procedure entity: description (when
 * non-empty, to satisfy the storage layer's non-empty-string contract)
 * plus human-readable scalar lines.
 */
function encodeProcedureObservations(procedure: Procedure): string[] {
  const observations: string[] = [];
  if (procedure.description && procedure.description.trim() !== '') {
    observations.push(procedure.description);
  }
  observations.push(`${SUCCESS_RATE_PREFIX}${procedure.successRate ?? 0}`);
  observations.push(`${EXECUTION_COUNT_PREFIX}${procedure.executionCount ?? 0}`);
  return observations;
}

/** One observation line per step field; params JSON-encode key and value. */
function encodeStepObservations(step: ProcedureStep): string[] {
  const observations = [
    `${ORDER_PREFIX}${step.order}`,
    `${ACTION_PREFIX}${step.action}`,
  ];
  if (step.timeout !== undefined) {
    observations.push(`${TIMEOUT_PREFIX}${step.timeout}`);
  }
  for (const [key, value] of Object.entries(step.parameters ?? {})) {
    observations.push(`${PARAM_PREFIX}${encodeKeyValueBody(key, value, 'literal')}`);
  }
  return observations;
}

/** Inverse of `encodeStepObservations`. Tolerant of unknown lines. */
function decodeStepObservations(observations: string[]): ProcedureStep {
  const step: ProcedureStep = { order: 0, action: '', parameters: {} };
  for (const obs of observations) {
    if (obs.startsWith(ORDER_PREFIX)) {
      const n = Number(obs.slice(ORDER_PREFIX.length));
      if (Number.isFinite(n)) step.order = n;
    } else if (obs.startsWith(ACTION_PREFIX)) {
      step.action = obs.slice(ACTION_PREFIX.length);
    } else if (obs.startsWith(TIMEOUT_PREFIX)) {
      const n = Number(obs.slice(TIMEOUT_PREFIX.length));
      if (Number.isFinite(n)) step.timeout = n;
    } else if (obs.startsWith(PARAM_PREFIX)) {
      const kv = decodeKeyValueBody(obs.slice(PARAM_PREFIX.length));
      if (kv && typeof kv[1] === 'string') step.parameters[kv[0]] = kv[1];
    }
  }
  return step;
}

/** Step entities + relations for a procedure's full step forest. */
function buildStepGraph(procedure: Procedure): {
  entities: Entity[];
  relations: Relation[];
} {
  const entities: Entity[] = [];
  const relations: Relation[] = [];
  const topNames: string[] = [];

  for (const step of procedure.steps) {
    const name = stepEntityName(procedure.id, step.order);
    topNames.push(name);
    relations.push({ from: procedure.id, to: name, relationType: HAS_STEP_RELATION });
    addStepTree(name, step, procedure.id, entities, relations);
  }
  for (let i = 0; i + 1 < topNames.length; i++) {
    relations.push({
      from: topNames[i],
      to: topNames[i + 1],
      relationType: PRECEDES_RELATION,
    });
  }
  if (storesName(procedure)) {
    const companion = nameEntityName(procedure.id);
    entities.push({
      name: companion,
      entityType: PROCEDURE_NAME_ENTITY_TYPE,
      observations: [procedure.name],
      parentId: procedure.id,
    });
    relations.push({ from: procedure.id, to: companion, relationType: HAS_NAME_RELATION });
  }
  return { entities, relations };
}

/** Append the entity for `step` (and its fallback chain, recursively). */
function addStepTree(
  name: string,
  step: ProcedureStep,
  procedureId: string,
  entities: Entity[],
  relations: Relation[],
): void {
  entities.push({
    name,
    entityType: PROCEDURE_STEP_ENTITY_TYPE,
    observations: encodeStepObservations(step),
    parentId: procedureId,
  });
  if (step.fallback) {
    const fbName = fallbackEntityName(name);
    relations.push({ from: name, to: fbName, relationType: HAS_FALLBACK_RELATION });
    addStepTree(fbName, step.fallback, procedureId, entities, relations);
  }
}

/**
 * Pure decoder for the legacy JSON-blob observation shape
 * (`[procedure-steps]:` / `[procedure-meta]:` lines).
 *
 * @deprecated Legacy decoder — kept for reading pre-decomposition
 * entities. `ProcedureStore.load()` auto-migrates such entities; new
 * code should go through `ProcedureStore`.
 */
export function decodeProcedure(
  id: string,
  observations: string[],
): Procedure {
  let steps: ProcedureStep[] = [];
  let triggers: string[] = [];
  let successRate = 0;
  let executionCount = 0;
  const descriptionLines: string[] = [];

  for (const obs of observations) {
    if (obs.startsWith(STEPS_PREFIX)) {
      try {
        const parsed = JSON.parse(obs.slice(STEPS_PREFIX.length));
        if (Array.isArray(parsed)) steps = parsed as ProcedureStep[];
      } catch { /* tolerate */ }
    } else if (obs.startsWith(META_PREFIX)) {
      try {
        const parsed = JSON.parse(obs.slice(META_PREFIX.length)) as {
          triggers?: string[];
          successRate?: number;
          executionCount?: number;
        };
        triggers = parsed.triggers ?? [];
        successRate = parsed.successRate ?? 0;
        executionCount = parsed.executionCount ?? 0;
      } catch { /* tolerate */ }
    } else {
      descriptionLines.push(obs);
    }
  }

  return {
    id,
    name: id,
    description: descriptionLines.join('\n'),
    steps,
    triggers,
    successRate,
    executionCount,
  };
}
