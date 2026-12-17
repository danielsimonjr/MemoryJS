/**
 * Storage capability guards (DES-1).
 *
 * `IGraphStorage` declares the batch delta primitives and `graphMutex` as
 * OPTIONAL members so third-party / test implementations stay valid. These
 * helpers let managers narrow an `IGraphStorage` to the capability they need
 * without casting to the concrete `GraphStorage` class.
 *
 * @module core/storageCapabilities
 * @experimental
 */

import type { Entity, IGraphStorage, Relation } from '../types/index.js';

/** Storage whose five batch delta primitives are all present. */
export type DeltaCapableStorage = IGraphStorage &
  Required<
    Pick<
      IGraphStorage,
      'appendEntities' | 'appendRelations' | 'updateEntities' | 'deleteEntities' | 'deleteRelations'
    >
  >;

/** Storage that exposes a manager-level write lock. */
export type WriteLockableStorage = IGraphStorage & {
  graphMutex: NonNullable<IGraphStorage['graphMutex']>;
};

const DELTA_METHODS = [
  'appendEntities',
  'appendRelations',
  'updateEntities',
  'deleteEntities',
  'deleteRelations',
] as const;

/**
 * Report whether `storage` must load before a sync index read. A storage
 * without `isLoaded` always needs the `ensureLoaded()` await. A caller uses
 * `if (needsLoad(storage)) await storage.ensureLoaded();` so a warm storage
 * costs no extra microtask turn.
 */
export function needsLoad(storage: Pick<IGraphStorage, 'isLoaded'>): boolean {
  return typeof storage.isLoaded !== 'function' || !storage.isLoaded();
}

/**
 * True when the storage implements all five batch delta primitives.
 * Both first-party backends do; minimal fakes typically do not.
 */
export function hasDeltaPrimitives(storage: IGraphStorage): storage is DeltaCapableStorage {
  return DELTA_METHODS.every(name => typeof storage[name] === 'function');
}

/**
 * True unless the storage says that it has no storage file. PostgreSQL has none: its path is a secret
 * connection string, so code must not read, copy or derive a file name from `getFilePath()` for it.
 */
export function isFileBacked(storage: IGraphStorage): boolean {
  return (storage as { fileBacked?: boolean }).fileBacked !== false;
}

/** True when the storage exposes a `graphMutex` with an `acquire` method. */
export function hasWriteLock(storage: IGraphStorage): storage is WriteLockableStorage {
  const mutex = storage.graphMutex;
  return mutex !== undefined && mutex !== null && typeof mutex.acquire === 'function';
}

/**
 * Append a batch of entities. Uses the storage's batch primitive when it has
 * one, else appends one entity at a time in input order.
 */
export async function appendEntitiesWithFallback(
  storage: IGraphStorage,
  entities: Entity[],
): Promise<void> {
  if (typeof storage.appendEntities === 'function') {
    await storage.appendEntities(entities);
    return;
  }
  for (const entity of entities) {
    await storage.appendEntity(entity);
  }
}

/**
 * Append a batch of relations. Uses the storage's batch primitive when it has
 * one, else appends one relation at a time in input order.
 */
export async function appendRelationsWithFallback(
  storage: IGraphStorage,
  relations: Relation[],
): Promise<void> {
  if (typeof storage.appendRelations === 'function') {
    await storage.appendRelations(relations);
    return;
  }
  for (const relation of relations) {
    await storage.appendRelation(relation);
  }
}

/**
 * Run `fn` while holding the storage's manager-level write lock. Storages
 * without `graphMutex` run `fn` directly. The lock is released in `finally`
 * even when `fn` throws.
 */
export async function withStorageWriteLock<T>(
  storage: IGraphStorage,
  fn: () => Promise<T>,
): Promise<T> {
  if (!hasWriteLock(storage)) return fn();
  const release = await storage.graphMutex.acquire();
  try {
    return await fn();
  } finally {
    release();
  }
}
