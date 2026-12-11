/**
 * The checks that every path which creates entities applies before it writes. `EntityManager.createEntities`,
 * `ctx.batch()` and `TransactionManager` call these functions, so one rule serves all of them.
 *
 * @module core/entityCreateChecks
 * @internal Not re-exported from a barrel.
 */

import { CreateEntitySchema, BatchCreateEntitiesSchema, UpdateEntitySchema, CreateRelationSchema } from '../utils/schemas.js';
import { ValidationError } from '../utils/errors.js';
import { GovernanceError, type GovernancePolicy } from '../features/GovernanceManager.js';
import type { Entity } from '../types/index.js';

/** Throw a `ValidationError` that lists one line (`path: message`) for each issue of a failed schema parse. */
function throwInvalid(issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>): never {
  throw new ValidationError('Invalid entity data', issues.map(issue => `${issue.path.map(String).join('.')}: ${issue.message}`));
}

/**
 * Check a list of entities against the create schema and return the parsed list.
 *
 * @param entities - The entities to create, as the caller gave them.
 * @returns The parsed entities (the caller decides whether to store these or the input).
 * @throws ValidationError - When an entity fails the create schema, or the list holds more than 1000 entities.
 */
export function validateEntitiesForCreate(entities: unknown): Array<{ name: string; entityType: string }> {
  const result = BatchCreateEntitiesSchema.safeParse(entities);
  return result.success ? result.data : throwInvalid(result.error.issues);
}

// A name prefix that belongs to one system, with the entity type that system gives it.
const RESERVED_NAMES: ReadonlyArray<{ prefix: string; entityType: string; system: string }> = [
  { prefix: 'profile-', entityType: 'profile', system: 'profile' },
  { prefix: 'diary-', entityType: 'diary', system: 'diary' },
];

/**
 * Refuse an entity whose name starts with a reserved prefix (`profile-`, `diary-`) unless it has the entity type of
 * that system.
 *
 * @param entity - The entity to create.
 * @throws ValidationError - When the name is reserved for another entity type.
 */
export function assertNameNotReserved(entity: { name: string; entityType: string }): void {
  for (const { prefix, entityType, system } of RESERVED_NAMES) {
    if (entity.name.startsWith(prefix) && entity.entityType !== entityType) {
      throw new ValidationError(
        `Entity name '${entity.name}' is reserved for the ${system} system. ` +
        `Use entityType='${entityType}' or choose a different name.`,
        []
      );
    }
  }
}

/**
 * Ask the governance policy whether it allows the creation of an entity. Without hooks, or without a `canCreate`
 * hook, every creation is allowed.
 *
 * @param hooks - The governance hooks of the caller, if it has any.
 * @param entity - The entity to create, in the form that the caller stores.
 * @throws GovernanceError - When the policy refuses the creation.
 */
export function assertCreateAllowed(hooks: Pick<GovernancePolicy, 'canCreate'> | undefined, entity: Entity): void {
  if (hooks?.canCreate && !hooks.canCreate(entity)) {
    throw new GovernanceError('create', entity.name, `Governance policy blocked creation of entity "${entity.name}"`);
  }
}

/**
 * Check one entity against the create schema. The message of the thrown error holds every issue, because a batch
 * result keeps only the message of an error.
 *
 * @param entity - The entity to create, as the caller gave it.
 * @throws ValidationError - When the entity fails the create schema.
 */
export function validateEntityForCreate(entity: unknown): void {
  const result = CreateEntitySchema.safeParse(entity);
  if (!result.success) throwInvalidWithIssues('Invalid entity data', result.error.issues);
}

/**
 * Check an entity patch against the update schema of `EntityManager.updateEntity` and return the parsed patch. The
 * schema drops a key that it does not list, `name` and `id` included, so a patch cannot rename an entity. The message
 * of the thrown error holds every issue.
 *
 * @param updates - The patch, as the caller gave it.
 * @returns The parsed patch, which the caller stores in place of the input.
 * @throws ValidationError - When the patch fails the update schema.
 */
export function validateEntityUpdate(updates: unknown): Partial<Entity> {
  const result = UpdateEntitySchema.safeParse(updates);
  if (result.success) return result.data as Partial<Entity>;
  return throwInvalidWithIssues('Invalid update data', result.error.issues);
}

/**
 * Check one relation against the create schema of `RelationManager.createRelations`. The message of the thrown
 * error holds every issue.
 *
 * @param relation - The relation to create, as the caller gave it.
 * @throws ValidationError - When the relation fails the create schema.
 */
export function validateRelationForCreate(relation: unknown): void {
  const result = CreateRelationSchema.safeParse(relation);
  if (!result.success) throwInvalidWithIssues('Invalid relation data', result.error.issues);
}

/** Throw a `ValidationError` whose message names every issue, because a batch result keeps only the message. */
function throwInvalidWithIssues(
  message: string,
  issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>,
): never {
  const lines = issues.map(issue => `${issue.path.map(String).join('.')}: ${issue.message}`);
  throw new ValidationError(`${message}: ${lines.join('; ')}`, lines);
}
