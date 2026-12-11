/**
 * The governed write gate of the agent-side managers.
 *
 * `governStorage` returns a view of a storage whose mutating methods ask the governance hooks before they write and
 * send an audit event after the write. Every other member goes to the storage unchanged. The agent-side managers that
 * `ManagerContext` builds get such a view, so their direct storage writes obey the same policy as `EntityManager`.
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
import {
  fireGovernanceAudits,
  preflightGovernanceUpdate,
  preflightGovernedGraphMutation,
  type GovernanceAuditEvent,
  type GovernanceHooks,
} from './EntityManager.js';
import { assertCreateAllowed } from './entityCreateChecks.js';
import { ValidationError } from '../utils/errors.js';
import {
  GovernanceError,
  SYSTEM_WRITER_PREFIX,
  type GovernanceActor,
  type GovernanceWriteContext,
} from '../features/GovernanceManager.js';

/** A function that returns the current governance hooks, or `undefined` when governance is off. */
export type GovernanceHooksSource = () => GovernanceHooks | undefined;

const GATE = Symbol('memoryjs.governedStorage');

interface GateState {
  readonly target: IGraphStorage;
  readonly source: GovernanceHooksSource;
  readonly systemActor?: GovernanceActor;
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
  const caller = callerActor.getStore();
  // Only a governed write with hooks gets here. A caller id with the system-writer prefix is refused.
  if (!state.systemActor && caller?.id.startsWith(SYSTEM_WRITER_PREFIX)) {
    throw new ValidationError(
      `Agent id '${caller.id}' is reserved: the '${SYSTEM_WRITER_PREFIX}' prefix names a system writer`,
      ['agentId:reserved-prefix'],
    );
  }
  const actor = state.systemActor ?? caller;
  return actor ? { actor } : {};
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
  const active = (): GovernanceHooks | undefined => {
    const hooks = state.source();
    return hooks ? bindHooks(hooks, currentContext(state)) : undefined;
  };
  const audit = (hooks: GovernanceHooks, events: GovernanceAuditEvent[]): void =>
    fireGovernanceAudits(hooks, events, 'governedStorage');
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
    async appendEntity(entity: Entity): Promise<void> {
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
      const hooks = active();
      if (!hooks) return target.updateEntity(entityName, updates);
      await ensureLoaded(target);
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
      if (!hooks) return target.renameEntity(oldName, newName);
      await ensureLoaded(target);
      const before = target.getEntityByName(oldName);
      if (before) preflightGovernanceUpdate(hooks, before, { ...before, name: newName }, { name: newName });
      const renamed = await target.renameEntity(oldName, newName);
      if (before) audit(hooks, [{ operation: 'update', entityName: oldName, before: structuredClone(before), after: structuredClone(renamed) }]);
      return renamed;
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
      const hooks = active();
      if (!hooks) return updateEntities(batch, options);
      await ensureLoaded(target);
      const events = batch.flatMap(({ name, updates }) => updatedEvent(hooks, name, updates) ?? []);
      const result = await updateEntities(batch, options);
      audit(hooks, withAfter(events));
      return result;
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
      const result = await deleteEntities(names);
      audit(hooks, result.deletedEntities.map(entity => ({
        operation: 'delete' as const, entityName: entity.name, before: structuredClone(entity),
      })));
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

  return new Proxy(target, {
    get(obj, prop) {
      if (prop === GATE) return state;
      if (Object.prototype.hasOwnProperty.call(overrides, prop)) return overrides[prop as keyof IGraphStorage];
      const value = Reflect.get(obj, prop, obj);
      return typeof value === 'function' ? value.bind(obj) : value;
    },
  });
}

async function ensureLoaded(storage: IGraphStorage): Promise<void> {
  if (storage.isLoaded?.() !== true) await storage.ensureLoaded();
}
