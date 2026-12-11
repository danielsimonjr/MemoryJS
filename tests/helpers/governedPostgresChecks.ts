/**
 * Checks of the governed view over a `PostgreSQLStorage`.
 *
 * One body runs twice: over the mocked `pg` module in the unit suite (`tests/unit/core/PostgreSQLStorage.test.ts`),
 * and over a real database in `tests/integration/postgres-governed.integration.test.ts`. Each check reads the
 * database back through a new storage, so a denied write is proved absent from the database, not only from the cache.
 * PostgreSQL has no `deleteEntities`, `updateEntities`, `renameEntity` or batch appends, so a delete reaches the
 * storage as a `saveGraph` of a smaller graph.
 */
import { expect, it } from 'vitest';
import { governStorage } from '../../src/core/governedStorage.js';
import type { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import type { GovernanceHooks } from '../../src/core/EntityManager.js';
import { GovernanceError } from '../../src/features/GovernanceManager.js';
import { ValidationError } from '../../src/utils/errors.js';
import type { Entity, IGraphStorage, KnowledgeGraph } from '../../src/types/index.js';

export interface GovernedPostgresHarness {
  /** A new storage over the database of the test, not yet loaded. */
  open(): PostgreSQLStorage;
}

const entity = (name: string, extra: Partial<Entity> = {}): Entity =>
  ({ name, entityType: 'note', observations: [`about ${name}`], ...extra }) as Entity;

const SEED: KnowledgeGraph = {
  entities: [entity('mine'), entity('theirs', { visibility: 'private', agentId: 'owner' } as Partial<Entity>), entity('other')],
  relations: [{ from: 'mine', to: 'theirs', relationType: 'knows' }],
};

/** Register the checks. Call inside a `describe` whose database the harness resets by `saveGraph`. */
export function governedViewChecks({ open }: GovernedPostgresHarness): void {
  async function setup(hooks: GovernanceHooks | undefined): Promise<{ raw: PostgreSQLStorage; view: IGraphStorage }> {
    await open().saveGraph(structuredClone(SEED));
    const raw = open();
    await raw.ensureLoaded();
    return { raw, view: governStorage(raw, () => hooks) };
  }
  /** What the database holds now, read through a new storage. */
  async function stored(): Promise<KnowledgeGraph> {
    const fresh = open();
    await fresh.ensureLoaded();
    return structuredClone(fresh.cachedGraph) as KnowledgeGraph;
  }
  const names = (graph: KnowledgeGraph): string[] => graph.entities.map(e => e.name);
  const field = (graph: KnowledgeGraph, name: string, key: string): unknown =>
    (graph.entities.find(e => e.name === name) as unknown as Record<string, unknown>)[key];

  it('governed view: a deny-create policy refuses appendEntity and saveGraph, and the database stays as it was', async () => {
    const { view } = await setup({ canCreate: () => false });
    await expect(view.appendEntity(entity('smuggled'))).rejects.toBeInstanceOf(GovernanceError);
    const bigger = await view.getGraphForMutation();
    bigger.entities.push(entity('smuggled-by-save'));
    await expect(view.saveGraph(bigger)).rejects.toBeInstanceOf(GovernanceError);
    expect(names(await stored())).toEqual(['mine', 'theirs', 'other']);
  });

  it('governed view: a deny-update policy refuses updateEntity and a saved change, and allows another entity', async () => {
    const { view } = await setup({ canUpdate: e => e.name !== 'theirs' });
    await expect(view.updateEntity('theirs', { importance: 9 })).rejects.toBeInstanceOf(GovernanceError);
    const changed = await view.getGraphForMutation();
    (changed.entities.find(e => e.name === 'theirs') as { visibility?: string }).visibility = 'public';
    await expect(view.saveGraph(changed)).rejects.toBeInstanceOf(GovernanceError);
    let after = await stored();
    expect(field(after, 'theirs', 'importance')).toBeUndefined();
    expect(field(after, 'theirs', 'visibility')).toBe('private');

    expect(await view.updateEntity('mine', { importance: 4 })).toBe(true);
    after = await stored();
    expect(field(after, 'mine', 'importance')).toBe(4);
  });

  it('governed view: a deny-delete policy refuses a saved graph without the entity, and the entity and its relation stay', async () => {
    const { view } = await setup({ canDelete: e => e.name !== 'theirs' });
    // PostgreSQL has no deleteEntities: the view has none either, so a delete can only come through saveGraph.
    expect(view.deleteEntities).toBeUndefined();
    const smaller = await view.getGraphForMutation();
    smaller.entities = smaller.entities.filter(e => e.name !== 'theirs');
    smaller.relations = [];
    await expect(view.saveGraph(smaller)).rejects.toBeInstanceOf(GovernanceError);
    const after = await stored();
    expect(names(after)).toEqual(['mine', 'theirs', 'other']);
    expect(after.relations).toHaveLength(1);

    const allowed = await view.getGraphForMutation();
    allowed.entities = allowed.entities.filter(e => e.name !== 'other');
    await view.saveGraph(allowed);
    expect(names(await stored())).toEqual(['mine', 'theirs']);
  });

  it('governed view: a change of a read result in place reaches neither the cache nor the database, also after a save', async () => {
    const { raw, view } = await setup({ canUpdate: e => e.name !== 'theirs' });
    const tamper = (change: () => void): void => {
      try { change(); } catch { /* a frozen copy refuses the change; that closes the door */ }
    };
    const one = view.getEntityByName('theirs') as { visibility?: string; observations: string[] };
    expect(one).toBeDefined();
    tamper(() => { one.visibility = 'public'; });
    tamper(() => { one.observations.push('changed in place'); });
    for (const e of view.getEntitiesByType('note')) tamper(() => { (e as { visibility?: string }).visibility = 'public'; });
    for (const r of view.getRelationsFor('theirs')) tamper(() => { (r as { relationType: string }).relationType = 'owns'; });
    for (const e of view.cachedGraph?.entities ?? []) tamper(() => { (e as { visibility?: string }).visibility = 'public'; });
    const loaded = await view.loadGraph();
    for (const e of loaded.entities) tamper(() => { (e as { visibility?: string }).visibility = 'public'; });

    // The save that follows compares the graph with the cache. A leaked live object would make the change invisible.
    await view.saveGraph(structuredClone(loaded) as KnowledgeGraph);
    expect((raw.getEntityByName('theirs') as { visibility?: string }).visibility).toBe('private');
    expect(raw.getEntityByName('theirs')!.observations).toEqual(['about theirs']);
    expect(raw.getRelationsFor('theirs')[0].relationType).toBe('knows');
    const after = await stored();
    expect(field(after, 'theirs', 'visibility')).toBe('private');
    expect(after.relations[0].relationType).toBe('knows');
  });

  it('governed view: a bad visibility window is refused on a storage that has not loaded yet', async () => {
    await open().saveGraph(structuredClone(SEED));
    const cold = open();
    expect(cold.isLoaded()).toBe(false);
    const view = governStorage(cold, () => undefined);
    await expect(view.updateEntity('mine', { visibleFrom: 'not a date' } as Partial<Entity>)).rejects.toBeInstanceOf(ValidationError);
    await expect(view.updateEntity('mine', {
      visibleFrom: '2026-02-01T00:00:00.000Z', visibleUntil: '2026-01-01T00:00:00.000Z',
    } as Partial<Entity>)).rejects.toBeInstanceOf(ValidationError);
    const after = await stored();
    expect(field(after, 'mine', 'visibleFrom')).toBeUndefined();
  });

  it('governed view: the pool, the cache and the private writers of the storage are not reachable', async () => {
    const { view } = await setup({});
    const members = view as unknown as Record<string, unknown>;
    for (const name of ['pool', 'getPool', 'cache', 'nameIndex', 'insertEntityRows', 'commitGraph', 'initSchema']) {
      expect(members[name], name).toBeUndefined();
    }
  });
}
