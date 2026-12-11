/**
 * The checks that every path which creates entities applies before it writes. `EntityManager.createEntities`,
 * `ctx.batch()` and `TransactionManager` call these functions, so one rule serves all of them.
 *
 * @module core/entityCreateChecks
 * @internal Not re-exported from a barrel.
 */

import { CreateEntitySchema, BatchCreateEntitiesSchema } from '../utils/schemas.js';
import { ValidationError } from '../utils/errors.js';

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

/**
 * Check one entity against the create schema. The message of the thrown error holds every issue, because a batch
 * result keeps only the message of an error.
 *
 * @param entity - The entity to create, as the caller gave it.
 * @throws ValidationError - When the entity fails the create schema.
 */
export function validateEntityForCreate(entity: unknown): void {
  const result = CreateEntitySchema.safeParse(entity);
  if (result.success) return;
  try {
    throwInvalid(result.error.issues);
  } catch (error) {
    const invalid = error as ValidationError;
    throw new ValidationError(`${invalid.message}: ${invalid.errors.join('; ')}`, invalid.errors);
  }
}
