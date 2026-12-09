/**
 * remove() on a fresh storage: ExclusionManager, HeuristicManager and ToolAffordanceManager.
 *
 * A new process opens a storage over a file that already holds the record. `remove` must see the
 * record without a prior read, delete it, and return true.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { ExclusionManager } from '../../../src/agent/ExclusionManager.js';
import { HeuristicManager } from '../../../src/agent/HeuristicManager.js';
import { ToolAffordanceManager } from '../../../src/agent/ToolAffordanceManager.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

/** A storage and entity manager over `path`; nothing is loaded yet. */
function open(path: string): { storage: GraphStorage; entityManager: EntityManager } {
  const storage = new GraphStorage(path);
  return { storage, entityManager: new EntityManager(storage as never) };
}

describe('remove() on a storage that has not loaded its file', () => {
  it('ExclusionManager.remove deletes a rule written by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    const writer = open(path);
    const rule = await new ExclusionManager(writer.storage, writer.entityManager).add({
      pattern: 'secret',
      scope: 'future-only',
    });

    const fresh = open(path);
    const manager = new ExclusionManager(fresh.storage, fresh.entityManager);
    expect(await manager.remove(rule.id)).toBe(true);
    expect(await manager.list()).toEqual([]);
    expect(await new ExclusionManager(open(path).storage, open(path).entityManager).list()).toEqual([]);
  });

  it('HeuristicManager.remove deletes a heuristic written by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    const writer = open(path);
    const id = await new HeuristicManager(writer.storage, writer.entityManager).add({
      condition: 'the build fails',
      action: 'read the first error',
    });

    const fresh = open(path);
    const manager = new HeuristicManager(fresh.storage, fresh.entityManager);
    expect(await manager.remove(id)).toBe(true);
    expect(await manager.size()).toBe(0);
  });

  it('ToolAffordanceManager.remove deletes a record written by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    const writer = open(path);
    await new ToolAffordanceManager(writer.storage, writer.entityManager).recordOutcome('grep', { outcome: 'success' });

    const fresh = open(path);
    const manager = new ToolAffordanceManager(fresh.storage, fresh.entityManager);
    expect(await manager.remove('grep')).toBe(true);
    expect(await manager.list()).toEqual([]);
  });

  it('returns false for an id that no storage holds', async () => {
    const path = makeTempJsonlPath();
    const { storage, entityManager } = open(path);
    expect(await new ExclusionManager(storage, entityManager).remove('exclusion-none')).toBe(false);
    expect(await new HeuristicManager(storage, entityManager).remove('h_none')).toBe(false);
    expect(await new ToolAffordanceManager(storage, entityManager).remove('none')).toBe(false);
  });
});
