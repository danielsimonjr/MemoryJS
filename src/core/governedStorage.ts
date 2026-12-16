/**
 * The governed write gate of the agent-side managers.
 *
 * `governStorage` returns a view of a storage whose mutating methods ask the governance hooks before they write and
 * send an audit event after the write. The agent-side managers that `ManagerContext` builds get such a view, so their
 * direct storage writes obey the same policy as `EntityManager`.
 *
 * The view has an allow-list of members. {@link GOVERNED_VIEW_INTERCEPTED} members are replaced by a gated, frozen or
 * view-bound version. {@link GOVERNED_VIEW_FORWARDED} members go to the storage unchanged: they read, change only
 * derived data, or manage the storage life cycle. Every other member of the storage reads as absent, so the view never
 * hands out a database handle, a cache or a private writer, and it cannot be assigned to.
 *
 * Rules:
 * - The view reads its hooks from a source function on every write, so a later change of the hooks is seen.
 * - Without hooks a write goes to the storage unchanged.
 * - A denial throws `GovernanceError` before the write. A batch write checks every item first.
 * - The policy gets a {@link GovernanceWriteContext} as its last argument. Its `actor` is the system writer of the
 *   view (see {@link asSystemWriter}), else the caller actor of {@link withGovernanceActor}, else absent.
 * - The audit event carries the same actor.
 *
 * @module core/governedStorage
 * @internal Not re-exported from a barrel.
 */

import { AsyncLocalStorage } from 'node:async_hooks';
import type { Entity, IGraphStorage, KnowledgeGraph, Relation, ReadonlyKnowledgeGraph } from '../types/index.js';
import type { GraphEvent } from '../types/index.js';
import type { IGraphEventEmitter as GraphEventEmitter } from '../types/index.js';
import {
  fireGovernanceAudits,
  preflightGovernanceUpdate,
  preflightGovernedGraphMutation,
  type GovernanceAuditEvent,
  type GovernanceHooks,
} from './EntityManager.js';
import { assertCreateAllowed } from './entityCreateChecks.js';
import { deepCopyPlain, frozenCopy } from '../utils/graphCopy.js';
import { ValidationError } from '../utils/errors.js';
import { assertVisibilityWindow } from '../utils/visibilityWindow.js';
import {
  GovernanceError,
  SYSTEM_WRITER_PREFIX,
  type GovernanceActor,
  type GovernanceWriteContext,
} from '../features/GovernanceManager.js';

/** A function that returns the current governance hooks, or `undefined` when governance is off. */
export type GovernanceHooksSource = () => GovernanceHooks | undefined;

const GATE = Symbol('memoryjs.governedStorage');

/**
 * The members that the view replaces: each write asks the policy, each reader returns frozen copies, and
 * `transaction` builds its batch over the view. A member that the storage lacks (for example `deleteEntities` on
 * PostgreSQL) is absent from the view too.
 */
export const GOVERNED_VIEW_INTERCEPTED = [
  'loadGraph', 'cachedGraph', 'events', 'transaction',
  'saveGraph', 'appendEntity', 'appendEntities', 'appendRelation', 'appendRelations',
  'updateEntity', 'updateEntities', 'deleteEntities', 'deleteRelations', 'renameEntity',
  'getEntityByName', 'getEntitiesByType', 'getRelationsFrom', 'getRelationsTo', 'getRelationsFor',
  'getRelationsInGraphOrder', 'getEntitiesByContentHash', 'getSessionEntities',
] as const;

/**
 * The members that the view forwards to the storage unchanged. None of them changes entity or relation content:
 * they answer from a derived index or return a copy (`getGraphForMutation`), write derived data (`storeEmbedding`,
 * `removeEmbedding`, `clearAllEmbeddings`, `compact`), or manage the life cycle (`ensureLoaded`, `flush`, `close`, `whenWritesSettled`,
 * `clearCache`). `graphMutex` is the write lock that the managers share.
 */
export const GOVERNED_VIEW_FORWARDED = [
  'graphMutex', 'ensureLoaded', 'isLoaded', 'getGraphForMutation', 'compact', 'clearCache', 'flush', 'close', 'whenWritesSettled',
  'hasEntity', 'getEntityTypes', 'getLowercased', 'hasCachedRelation', 'hasRelations', 'getFilePath', 'fileBacked', 'getPendingAppends',
  'getEntitiesByObservationWord', 'getEntitiesByAnyObservationWord', 'getEntitiesByAllObservationWords',
  'getObservationIndexStats', 'fullTextSearch', 'simpleSearch', 'countSessionEntities',
  'recordFilter', 'partialIndexAdvisorSnapshot',
  'storeEmbedding', 'getEmbedding', 'loadAllEmbeddings', 'loadEmbeddingMetadata', 'removeEmbedding',
  'clearAllEmbeddings', 'hasEmbedding', 'getEmbeddingStats',
] as const;

const FORWARDED = new Set<PropertyKey>(GOVERNED_VIEW_FORWARDED);
const INTERCEPTED = new Set<PropertyKey>(GOVERNED_VIEW_INTERCEPTED);
/** The members of `Object.prototype` that the view keeps, so `String(view)` and `view.hasOwnProperty` still work. */
const OBJECT_BASICS = new Set<PropertyKey>(['toString', 'valueOf', 'toLocaleString', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable']);

interface GateState {
  readonly target: IGraphStorage;
  readonly source: GovernanceHooksSource;
  readonly systemActor?: GovernanceActor;
  /** A rollback view: its writes are audited, and the policy is not asked. */
  readonly rollback?: boolean;
}

type Governed = IGraphStorage & { readonly [GATE]?: GateState };

const callerActor = new AsyncLocalStorage<GovernanceActor>();

/**
 * Run `fn` with a caller actor. Governed writes inside `fn` pass this actor to the policy and the audit event,
 * unless the view has a system writer.
 *
 * @param agentId - The caller identity. Without one, `fn` runs with no caller actor.
 * @param fn - The work to run.
 * @returns The result of `fn`.
 * A governed write with hooks refuses a caller actor whose id starts with the system-writer prefix (see
 * {@link currentContext}), so a caller cannot take the identity of a system writer. Without hooks such an id is
 * accepted as before.
 */
export function withGovernanceActor<T>(agentId: string | undefined, fn: () => Promise<T>): Promise<T> {
  if (!agentId) return fn();
  return callerActor.run({ kind: 'caller', id: agentId }, fn);
}

/** Return the system-writer actor of a component: `{ kind: 'system', id: 'system:<component>' }`. */
export function systemWriter(component: string): GovernanceActor {
  return { kind: 'system', id: `${SYSTEM_WRITER_PREFIX}${component}` };
}

/**
 * Wrap a storage in the governed write gate. A storage that is already a governed view is returned unchanged.
 *
 * @param storage - The storage to wrap.
 * @param source - The source of the governance hooks, read on every write.
 * @returns The governed view.
 */
export function governStorage(storage: IGraphStorage, source: GovernanceHooksSource): IGraphStorage {
  if ((storage as Governed)[GATE]) return storage;
  return makeView({ target: storage, source });
}

/**
 * Return a view of a governed storage whose writes run as the system writer of `component`. A storage that is not
 * a governed view is returned unchanged, so a manager built without governance behaves as before.
 *
 * @param storage - A storage, governed or not.
 * @param component - The name of the maintenance component, for example `DecayEngine`.
 * @returns The system-writer view, or `storage` itself.
 */
export function asSystemWriter(storage: IGraphStorage, component: string): IGraphStorage {
  const state = (storage as Governed)[GATE];
  if (!state) return storage;
  return makeView({ target: state.target, source: state.source, systemActor: systemWriter(component) });
}

/**
 * Return a view of a governed storage for the rollback of `component`. A rollback restores a state that the caller
 * held before its own failed write, and the policy allowed that state, so the view does not ask the policy again.
 * Each write is audited with the actor `system:<component>:rollback`. A storage that is not a governed view is
 * returned unchanged.
 *
 * Use it only to put back what the same operation removed or changed a moment before.
 *
 * @param storage - A storage, governed or not.
 * @param component - The name of the component that rolls back, for example `ConsolidationPipeline`.
 * @returns The rollback view, or `storage` itself.
 */
export function asRollbackWriter(storage: IGraphStorage, component: string): IGraphStorage {
  const state = (storage as Governed)[GATE];
  if (!state) return storage;
  return makeView({ target: state.target, source: state.source, systemActor: systemWriter(`${component}:rollback`), rollback: true });
}

/**
 * Return the storage under a governed view, or `storage` itself. Only `AccessTracker` uses it: it writes the access
 * statistics (`accessCount`, `lastAccessedAt`, `accessHistory`) on every read, which are not governed content.
 */
export function accessStatisticsStorage(storage: IGraphStorage): IGraphStorage {
  return (storage as Governed)[GATE]?.target ?? storage;
}

/** The writes of a multi-write method, for {@link preflightGovernedWrites}. */
export interface GovernedWritePlan {
  /** Entities that the method creates. */
  create?: readonly Entity[];
  /** Entity patches that the method applies. */
  update?: ReadonlyArray<{ name: string; updates: Partial<Entity> }>;
  /** Names of the entities that the method deletes. */
  delete?: readonly string[];
}

/**
 * Ask the policy about every write of a multi-write method before the first write, so a denial leaves no partial
 * state. The writes themselves ask the policy again. Does nothing for a storage that is not governed or without hooks.
 *
 * @param storage - The storage that the method writes to.
 * @param plan - The writes of the method.
 * @returns `undefined` when there is nothing to check, so a caller without governance stays synchronous; else a
 *   promise that settles after the checks.
 * @throws GovernanceError - When the policy refuses one of the writes (the promise rejects).
 */
export function preflightGovernedWrites(storage: IGraphStorage, plan: GovernedWritePlan): Promise<void> | undefined {
  const state = (storage as Governed)[GATE];
  const raw = state?.source();
  if (!state || !raw) return undefined;
  return checkPlan(state, bindHooks(raw, currentContext(state)), plan);
}

/**
 * Split the names that a system sweep plans to delete into the ones the policy allows and the ones it denies.
 * A sweep deletes the allowed names and reports the denied ones, so one protected entity does not stop the sweep.
 * For a storage that is not governed, or without hooks, every name is allowed.
 *
 * @param storage - The storage that the sweep writes to.
 * @param names - The names that the sweep plans to delete.
 * @returns The allowed and the denied names, in input order.
 */
export async function partitionGovernedDeletes(
  storage: IGraphStorage,
  names: readonly string[],
): Promise<{ allowed: string[]; denied: string[] }> {
  const state = (storage as Governed)[GATE];
  const raw = state?.source();
  if (!state || !raw?.canDelete) return { allowed: [...names], denied: [] };
  const hooks = bindHooks(raw, currentContext(state));
  await ensureLoaded(state.target);
  const allowed: string[] = [];
  const denied: string[] = [];
  for (const name of names) {
    const entity = state.target.getEntityByName(name);
    (entity && !hooks.canDelete!(entity) ? denied : allowed).push(name);
  }
  return { allowed, denied };
}

async function checkPlan(state: GateState, hooks: GovernanceHooks, plan: GovernedWritePlan): Promise<void> {
  await ensureLoaded(state.target);
  for (const entity of plan.create ?? []) assertCreateAllowed(hooks, entity);
  for (const { name, updates } of plan.update ?? []) {
    const before = state.target.getEntityByName(name);
    if (before) preflightGovernanceUpdate(hooks, before, { ...before, ...updates } as Entity, updates);
  }
  for (const name of plan.delete ?? []) {
    const entity = state.target.getEntityByName(name);
    if (entity && hooks.canDelete && !hooks.canDelete(entity)) throw new GovernanceError('delete', name);
  }
}

/** Return the context of a write: the system actor of the view, else the caller actor, else none. */
function currentContext(state: GateState): GovernanceWriteContext {
  return writeContext(state.systemActor);
}

function writeContext(systemActor: GovernanceActor | undefined): GovernanceWriteContext {
  const caller = callerActor.getStore();
  // Only a governed write with hooks gets here. A caller id with the system-writer prefix is refused.
  if (!systemActor && caller?.id.startsWith(SYSTEM_WRITER_PREFIX)) {
    throw new ValidationError(
      `Agent id '${caller.id}' is reserved: the '${SYSTEM_WRITER_PREFIX}' prefix names a system writer`,
      ['agentId:reserved-prefix'],
    );
  }
  const actor = systemActor ?? caller;
  return actor ? { actor } : {};
}

/**
 * Return the hooks bound to the caller of the current `withGovernanceActor` call, for a manager that writes the
 * storage itself (for example `IOManager.importGraph`). The policy then sees the caller as the actor.
 *
 * @param hooks - The governance hooks, or `undefined`.
 * @returns The bound hooks, or `undefined` when `hooks` is `undefined`.
 * @throws ValidationError - When the caller id starts with the system-writer prefix.
 */
export function bindCallerActor(hooks: GovernanceHooks | undefined): GovernanceHooks | undefined {
  return hooks && bindHooks(hooks, writeContext(undefined));
}

/** Bind the write context to the hooks, so the shared preflight helpers pass it to the policy and the audit sink. */
function bindHooks(hooks: GovernanceHooks, context: GovernanceWriteContext): GovernanceHooks {
  const { canCreate, canUpdate, canDelete, audit } = hooks;
  return {
    canCreate: canCreate && ((entity) => canCreate(entity, context)),
    canUpdate: canUpdate && ((entity, updates) => canUpdate(entity, updates, context)),
    canDelete: canDelete && ((entity) => canDelete(entity, context)),
    audit: audit && ((event: GovernanceAuditEvent) => audit(context.actor ? { ...event, actor: context.actor } : event)),
  };
}

function relationEndpointEvents(
  hooks: GovernanceHooks,
  target: IGraphStorage,
  relations: ReadonlyArray<Pick<Relation, 'from' | 'to'>>,
): GovernanceAuditEvent[] {
  const events: GovernanceAuditEvent[] = [];
  const seen = new Set<string>();
  for (const { from, to } of relations) {
    for (const name of [from, to]) {
      if (seen.has(name)) continue;
      seen.add(name);
      const endpoint = target.getEntityByName(name);
      if (!endpoint) continue;
      const event = preflightGovernanceUpdate(hooks, endpoint, endpoint, {});
      if (event) events.push(event);
    }
  }
  return events;
}

function createEvents(hooks: GovernanceHooks, entities: readonly Entity[]): GovernanceAuditEvent[] {
  for (const entity of entities) assertCreateAllowed(hooks, entity);
  return entities.map(entity => ({ operation: 'create', entityName: entity.name, after: structuredClone(entity) }));
}

function makeView(state: GateState): IGraphStorage {
  const { target } = state;
  const guard = readGuardOf(target);
  const active = (): GovernanceHooks | undefined => {
    const hooks = state.source();
    if (!hooks) return undefined;
    const bound = bindHooks(hooks, currentContext(state));
    if (state.rollback) return { audit: bound.audit };
    // A policy hook gets a frozen copy, so a hook that changes its argument cannot change the cache.
    const { canCreate, canUpdate, canDelete } = bound;
    return {
      canCreate: canCreate && (entity => canCreate(guard.entity(entity))),
      canUpdate: canUpdate && ((entity, updates) => canUpdate(guard.entity(entity), updates)),
      canDelete: canDelete && (entity => canDelete(guard.entity(entity))),
      audit: bound.audit,
    };
  };
  const audit = (hooks: GovernanceHooks, events: GovernanceAuditEvent[]): void => {
    guard.written();
    fireGovernanceAudits(hooks, events, 'governedStorage');
  };
  const updatedEvent = (hooks: GovernanceHooks, name: string, updates: Partial<Entity>): GovernanceAuditEvent | undefined => {
    const before = target.getEntityByName(name);
    if (!before) return undefined;
    return preflightGovernanceUpdate(hooks, before, { ...before, ...updates } as Entity, updates);
  };
  const withAfter = (events: GovernanceAuditEvent[]): GovernanceAuditEvent[] =>
    events.map(event => {
      const after = target.getEntityByName(event.entityName);
      return after ? { ...event, after: structuredClone(after) } : event;
    });

  const overrides: Partial<IGraphStorage> = {
    ...guardedReaders(target, guard),
    async appendEntity(entity: Entity): Promise<void> {
      assertVisibilityWindow(entity, entity.name);
      const hooks = active();
      if (!hooks) return target.appendEntity(entity);
      const events = createEvents(hooks, [entity]);
      await target.appendEntity(entity);
      audit(hooks, events);
    },
    async appendRelation(relation: Relation): Promise<void> {
      const hooks = active();
      if (!hooks) return target.appendRelation(relation);
      await ensureLoaded(target);
      const events = relationEndpointEvents(hooks, target, [relation]);
      await target.appendRelation(relation);
      audit(hooks, withAfter(events));
    },
    async updateEntity(entityName: string, updates: Partial<Entity>): Promise<boolean> {
      // The storage keeps the lists of `updates`, so the view passes a copy: a later change of the caller's list
      // cannot reach the cache.
      updates = deepCopyPlain(updates);
      // A storage that has not loaded may answer a read as not found (PostgreSQL does), so load before the check.
      if (target.isLoaded?.() !== true) await target.ensureLoaded();
      const current = target.getEntityByName(entityName);
      if (current) assertVisibilityWindow({ ...current, ...updates }, entityName);
      const hooks = active();
      if (!hooks) return target.updateEntity(entityName, updates);
      const event = updatedEvent(hooks, entityName, updates);
      const ok = await target.updateEntity(entityName, updates);
      if (ok && event) audit(hooks, withAfter([event]));
      return ok;
    },
    async saveGraph(graph: KnowledgeGraph): Promise<void> {
      const hooks = active();
      if (!hooks) return target.saveGraph(graph);
      const before: ReadonlyKnowledgeGraph = target.cachedGraph ?? (await target.loadGraph());
      const events = preflightGovernedGraphMutation(hooks, before, graph);
      await target.saveGraph(graph);
      audit(hooks, events);
    },
    async renameEntity(oldName: string, newName: string): Promise<Entity> {
      const hooks = active();
      if (!target.renameEntity) throw new TypeError('renameEntity is not supported by this storage');
      if (!hooks) return guard.entity(await target.renameEntity(oldName, newName));
      await ensureLoaded(target);
      const before = target.getEntityByName(oldName);
      if (before) preflightGovernanceUpdate(hooks, before, { ...before, name: newName }, { name: newName });
      const renamed = await target.renameEntity(oldName, newName);
      if (before) audit(hooks, [{ operation: 'update', entityName: oldName, before: structuredClone(before), after: structuredClone(renamed) }]);
      return guard.entity(renamed);
    },
  };

  if (target.appendEntities) {
    const appendEntities = target.appendEntities.bind(target);
    overrides.appendEntities = async (entities: Entity[]): Promise<void> => {
      const hooks = active();
      if (!hooks) return appendEntities(entities);
      const events = createEvents(hooks, entities);
      await appendEntities(entities);
      audit(hooks, events);
    };
  }
  if (target.appendRelations) {
    const appendRelations = target.appendRelations.bind(target);
    overrides.appendRelations = async (relations: Relation[]): Promise<void> => {
      const hooks = active();
      if (!hooks) return appendRelations(relations);
      await ensureLoaded(target);
      const events = relationEndpointEvents(hooks, target, relations);
      await appendRelations(relations);
      audit(hooks, withAfter(events));
    };
  }
  if (target.updateEntities) {
    const updateEntities = target.updateEntities.bind(target);
    overrides.updateEntities = async (batch, options) => {
      batch = batch.map(({ name, updates }) => ({ name, updates: deepCopyPlain(updates) }));
      if (target.isLoaded?.() !== true) await target.ensureLoaded();
      for (const { name, updates } of batch) {
        const current = target.getEntityByName(name);
        if (current) assertVisibilityWindow({ ...current, ...updates }, name);
      }
      const hooks = active();
      if (!hooks) {
        const result = await updateEntities(batch, options);
        return Array.isArray(result) ? (result as Entity[]).map(e => guard.entity(e)) as typeof result : result;
      }
      const events = batch.flatMap(({ name, updates }) => updatedEvent(hooks, name, updates) ?? []);
      const result = await updateEntities(batch, options);
      audit(hooks, withAfter(events));
      return Array.isArray(result) ? (result as Entity[]).map(e => guard.entity(e)) as typeof result : result;
    };
  }
  if (target.deleteEntities) {
    const deleteEntities = target.deleteEntities.bind(target);
    overrides.deleteEntities = async (names: string[]) => {
      const hooks = active();
      if (!hooks) return deleteEntities(names);
      await ensureLoaded(target);
      for (const name of names) {
        const entity = target.getEntityByName(name);
        if (entity && hooks.canDelete && !hooks.canDelete(entity)) throw new GovernanceError('delete', name);
      }
      // The delete also removes every relation of a deleted entity. A relation whose other endpoint stays is a
      // change of that endpoint, so the policy decides it as RelationManager decides a relation delete. A denial
      // refuses the whole delete, so no dangling relation and no partial delete remain.
      const deleting = new Set(names);
      const cascade = names.flatMap(name => target.getRelationsFor(name))
        .filter(({ from, to }) => !deleting.has(from) || !deleting.has(to))
        .map(({ from, to }) => (deleting.has(from) ? { from: to, to } : { from, to: from }));
      const endpointEvents = relationEndpointEvents(hooks, target, cascade);
      const result = await deleteEntities(names);
      audit(hooks, [
        ...result.deletedEntities.map(entity => ({
          operation: 'delete' as const, entityName: entity.name, before: structuredClone(entity),
        })),
        ...withAfter(endpointEvents),
      ]);
      return result;
    };
  }
  if (target.deleteRelations) {
    const deleteRelations = target.deleteRelations.bind(target);
    overrides.deleteRelations = async (keys, options) => {
      const hooks = active();
      if (!hooks) return deleteRelations(keys, options);
      await ensureLoaded(target);
      const events = relationEndpointEvents(hooks, target, keys);
      const result = await deleteRelations(keys, options);
      audit(hooks, withAfter(events));
      return result;
    };
  }

  // The proxy target is an empty object with the prototype of the storage, so `instanceof` still works and no trap
  // falls through to a field of the storage. Only the allow-list reaches the storage.
  const shell = Object.create(Object.getPrototypeOf(target)) as IGraphStorage;
  const owns = (prop: PropertyKey): boolean => Object.prototype.hasOwnProperty.call(overrides, prop);
  const refuse = (): boolean => false;
  const view: IGraphStorage = new Proxy(shell, {
    get(_shell, prop) {
      if (prop === GATE) return state;
      if (owns(prop)) return overrides[prop as keyof IGraphStorage];
      if (prop === 'events') return target.events && frozenEvents(target.events, guard);
      if (prop === 'cachedGraph') {
        const live = target.cachedGraph;
        return live && guard.graph(live);
      }
      // A batch of the view writes through the view, so the gate covers it.
      if (prop === 'transaction') {
        const transaction = Reflect.get(target, prop, target);
        return typeof transaction === 'function' ? () => transaction.call(view) : transaction;
      }
      if (OBJECT_BASICS.has(prop)) return Reflect.get(Object.prototype, prop);
      if (!FORWARDED.has(prop)) return undefined;
      const value = Reflect.get(target, prop, target);
      return typeof value === 'function' ? value.bind(target) : value;
    },
    has: (_shell, prop) =>
      prop === GATE || owns(prop) || ((INTERCEPTED.has(prop) || FORWARDED.has(prop)) && prop in target),
    // A caller cannot change the view, and so cannot change a member of the storage through it.
    set: refuse,
    defineProperty: refuse,
    deleteProperty: refuse,
    setPrototypeOf: refuse,
  });
  return view;
}

/**
 * The read guard of one storage. A reader of a governed view returns a frozen copy of each entity and relation, so
 * a caller cannot change the cache in place and then save a graph that the gate compares against that same cache.
 * The copies are kept until the storage changes the item: a storage event about the item, a new `lastModified`, or
 * a write through a governed view drops the copy.
 */
interface ReadGuard {
  entity(live: Entity): Entity;
  relation(live: Relation): Relation;
  graph(live: ReadonlyKnowledgeGraph): ReadonlyKnowledgeGraph;
  /** The frozen copies of the entities of one type, kept until an entity changes; each read gets its own list. */
  entitiesOfType(entityType: string, live: () => readonly Entity[]): Entity[];
  /** Drop the copies after a write through a governed view, when no storage event reports that write. */
  written(): void;
}

const readGuards = new WeakMap<IGraphStorage, ReadGuard>();

function readGuardOf(target: IGraphStorage): ReadGuard {
  const known = readGuards.get(target);
  if (known) return known;
  const guard = createReadGuard(target);
  readGuards.set(target, guard);
  return guard;
}

/** The most changed entities that a read patches into the last frozen graph; more make a full copy. */
const MAX_PATCHED_ENTITIES = 64;

function createReadGuard(target: IGraphStorage): ReadGuard {
  type Kept<T> = { stamp: string | undefined; copy: T };
  let entities = new WeakMap<Entity, Kept<Entity>>();
  let relations = new WeakMap<Relation, Kept<Relation>>();
  // The frozen graph of the last read. An event that changes one entity or adds an item marks it, and the next read
  // patches the lists instead of copying the whole graph again.
  type GraphCopy = {
    live: ReadonlyKnowledgeGraph;
    frozen: ReadonlyKnowledgeGraph;
    changed: Set<string>;
    relationsChanged: boolean;
  };
  let graphCopy: GraphCopy | null = null;
  // Without storage events nothing tells the guard about a write by another path, so it keeps no copy.
  const keep = target.events !== undefined;
  const freeze = frozenCopy;
  const byType = new Map<string, Entity[]>();
  const clear = (): void => {
    byType.clear();
    entities = new WeakMap();
    relations = new WeakMap();
    graphCopy = null;
  };
  // A storage with events reports each write itself; one without them keeps no copies.
  const written = (): void => {
    if (keep) return;
    clear();
  };
  target.events?.onAny(event => {
    const named = event as { entityName?: unknown; entity?: { name?: unknown } };
    const name = typeof named.entityName === 'string' ? named.entityName : named.entity?.name;
    // A created relation is a new object and a deleted one is never read again, so no kept copy is stale.
    if (event.type.startsWith('relation:')) {
      if (graphCopy) graphCopy.relationsChanged = true;
      return;
    }
    byType.clear();
    if (typeof name === 'string' && event.type !== 'entity:renamed' && event.type !== 'entity:deleted') {
      const live = target.getEntityByName(name);
      if (live) entities.delete(live);
      graphCopy?.changed.add(name);
    } else clear();
  });
  // Each read gets its own lists of the frozen items: freezing a long list costs more than copying it.
  const fresh = (graph: ReadonlyKnowledgeGraph): ReadonlyKnowledgeGraph =>
    ({ entities: graph.entities.slice(), relations: graph.relations.slice() });
  // The lists of `live`, made from the last frozen graph when only marked entities and added items differ.
  const patched = (copy: GraphCopy, live: ReadonlyKnowledgeGraph): ReadonlyKnowledgeGraph | null => {
    const old = copy.frozen;
    if (live.entities.length < old.entities.length || live.relations.length < old.relations.length) return null;
    const list = old.entities.slice();
    for (let i = old.entities.length; i < live.entities.length; i++) list.push(guard.entity(live.entities[i]));
    // A scan for each changed entity costs less than a name index while few entities changed.
    if (copy.changed.size > MAX_PATCHED_ENTITIES) return null;
    for (const name of copy.changed) {
      const entity = target.getEntityByName(name);
      const i = entity ? live.entities.indexOf(entity) : -1;
      if (i >= old.entities.length) continue;
      if (i < 0) return null;
      list[i] = guard.entity(entity!);
    }
    let relationList = old.relations as Relation[];
    if (copy.relationsChanged || live.relations.length !== old.relations.length) {
      relationList = old.relations.slice();
      for (let i = old.relations.length; i < live.relations.length; i++) relationList.push(guard.relation(live.relations[i]));
      // A deleted relation shifts the list; check that every kept copy still stands for the live relation at its place.
      for (let i = 0; i < old.relations.length; i++) {
        const r = live.relations[i];
        if (relations.get(r)?.copy !== old.relations[i]) return null;
      }
    }
    return { entities: list, relations: relationList };
  };
  const guard: ReadGuard = {
    entity(live) {
      if (!keep) return freeze(live);
      const kept = entities.get(live);
      if (kept && kept.stamp === live.lastModified) return kept.copy;
      const copy = freeze(live);
      entities.set(live, { stamp: live.lastModified, copy });
      return copy;
    },
    relation(live) {
      if (!keep) return freeze(live);
      const kept = relations.get(live);
      if (kept && kept.stamp === live.lastModified) return kept.copy;
      const copy = freeze(live);
      relations.set(live, { stamp: live.lastModified, copy });
      return copy;
    },
    graph(live) {
      if (Object.isFrozen(live)) return live;
      if (keep && graphCopy?.live === live) {
        if (graphCopy.changed.size === 0 && !graphCopy.relationsChanged
          && graphCopy.frozen.entities.length === live.entities.length
          && graphCopy.frozen.relations.length === live.relations.length) return fresh(graphCopy.frozen);
        const frozen = patched(graphCopy, live);
        if (frozen) {
          graphCopy = { live, frozen, changed: new Set(), relationsChanged: false };
          return fresh(frozen);
        }
      }
      const frozen = {
        entities: live.entities.map(e => guard.entity(e)),
        relations: live.relations.map(r => guard.relation(r)),
      };
      graphCopy = keep ? { live, frozen, changed: new Set(), relationsChanged: false } : null;
      return fresh(frozen);
    },
    entitiesOfType(entityType, live) {
      if (!keep) return live().map(e => guard.entity(e));
      let list = byType.get(entityType);
      if (!list) {
        list = live().map(e => guard.entity(e));
        byType.set(entityType, list);
      }
      return list.slice();
    },
    written,
  };
  return guard;
}

const frozenEventViews = new WeakMap<GraphEventEmitter, GraphEventEmitter>();

/**
 * The event emitter of a governed view. A listener gets each event with a frozen copy of its entity or relation,
 * never the live object of the storage cache. `off` and `offAny` take the listener that `on` or `onAny` got.
 */
function frozenEvents(events: GraphEventEmitter, guard: ReadGuard): GraphEventEmitter {
  const known = frozenEventViews.get(events);
  if (known) return known;
  type Listener = (event: GraphEvent) => void;
  const wrapped = new WeakMap<Listener, Listener>();
  const wrap = (listener: Listener): Listener => {
    let w = wrapped.get(listener);
    if (!w) {
      w = event => {
        const { entity, relation } = event as { entity?: Entity; relation?: Relation };
        if (!entity && !relation) return listener(event);
        const copy: Record<string, unknown> = { ...event };
        if (entity) copy.entity = guard.entity(entity);
        if (relation) copy.relation = guard.relation(relation);
        return listener(Object.freeze(copy) as unknown as GraphEvent);
      };
      wrapped.set(listener, w);
    }
    return w;
  };
  const unwrap = (listener: Listener): Listener => wrapped.get(listener) ?? listener;
  const view = new Proxy(events, {
    get(obj, prop) {
      switch (prop) {
        case 'on': case 'once':
          return (type: string, listener: Listener) => (obj[prop] as (t: string, l: Listener) => () => void).call(obj, type, wrap(listener));
        case 'off':
          return (type: string, listener: Listener) => (obj.off as (t: string, l: Listener) => void).call(obj, type, unwrap(listener));
        case 'onAny':
          return (listener: Listener) => obj.onAny(wrap(listener));
        case 'offAny':
          return (listener: Listener) => obj.offAny(unwrap(listener));
        default: {
          const value = Reflect.get(obj, prop, obj);
          return typeof value === 'function' ? value.bind(obj) : value;
        }
      }
    },
  });
  frozenEventViews.set(events, view);
  return view;
}

/** The readers of a governed view: each returns frozen copies, never a live object of the storage cache. */
function guardedReaders(target: IGraphStorage, guard: ReadGuard): Partial<IGraphStorage> {
  const entityList = (list: readonly Entity[]): Entity[] => list.map(e => guard.entity(e));
  const relationList = (list: readonly Relation[]): Relation[] => list.map(r => guard.relation(r));
  const readers: Partial<IGraphStorage> = {
    async loadGraph() {
      return guard.graph(await target.loadGraph());
    },
    getEntityByName(name: string) {
      const live = target.getEntityByName(name);
      return live && guard.entity(live);
    },
    getEntitiesByType: (entityType: string) => guard.entitiesOfType(entityType, () => target.getEntitiesByType(entityType)),
    getRelationsFrom: (name: string) => relationList(target.getRelationsFrom(name)),
    getRelationsTo: (name: string) => relationList(target.getRelationsTo(name)),
    getRelationsFor: (name: string) => relationList(target.getRelationsFor(name)),
  };
  if (target.getRelationsInGraphOrder) {
    readers.getRelationsInGraphOrder = (name: string) => relationList(target.getRelationsInGraphOrder!(name));
  }
  if (target.getEntitiesByContentHash) {
    readers.getEntitiesByContentHash = (hash: string) => {
      const found = target.getEntitiesByContentHash!(hash);
      return Array.isArray(found) ? entityList(found) : found.then(entityList);
    };
  }
  if (target.getSessionEntities) {
    readers.getSessionEntities = (sessionId, options) => {
      const found = target.getSessionEntities!(sessionId, options);
      return Array.isArray(found) ? entityList(found) : found.then(entityList);
    };
  }
  return readers;
}

async function ensureLoaded(storage: IGraphStorage): Promise<void> {
  if (storage.isLoaded?.() !== true) await storage.ensureLoaded();
}
