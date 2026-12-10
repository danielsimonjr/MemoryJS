/**
 * Name lookups on a fresh storage: ToolAffordanceManager, HeuristicManager and ProjectContextManager.
 *
 * A new process opens a storage over a file that already holds the record. Each async method that looks a
 * record up by name must load the file first, so the lookup sees the record without a prior read.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { HeuristicManager } from '../../../src/agent/HeuristicManager.js';
import { ProjectContextManager } from '../../../src/agent/ProjectContextManager.js';
import { ToolAffordanceManager } from '../../../src/agent/ToolAffordanceManager.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

/** A storage and entity manager over `path`; nothing is loaded yet. */
function open(path: string): { storage: GraphStorage; entityManager: EntityManager } {
  const storage = new GraphStorage(path);
  return { storage, entityManager: new EntityManager(storage as never) };
}

describe('ToolAffordanceManager on a storage that has not loaded its file', () => {
  it('recordOutcome appends to the stored history and writes no second record', async () => {
    const path = makeTempJsonlPath();
    const writer = open(path);
    await new ToolAffordanceManager(writer.storage, writer.entityManager).recordOutcome('grep', {
      outcome: 'success',
    });

    const fresh = open(path);
    const manager = new ToolAffordanceManager(fresh.storage, fresh.entityManager);
    const record = await manager.recordOutcome('grep', { outcome: 'failure', errorMessage: 'boom' });

    expect(record.totalCalls).toBe(2);
    expect(record.outcomes).toHaveLength(2);
    const reopened = open(path);
    const all = await new ToolAffordanceManager(reopened.storage, reopened.entityManager).list();
    expect(all).toHaveLength(1);
    expect(all[0]?.totalCalls).toBe(2);
  });
});

describe('HeuristicManager on a storage that has not loaded its file', () => {
  async function seed(path: string): Promise<string> {
    const writer = open(path);
    return new HeuristicManager(writer.storage, writer.entityManager).add({
      id: 'h_fixed',
      condition: 'the build fails',
      action: 'read the first error',
    });
  }

  it('add with an existing id keeps the stored record and its counters', async () => {
    const path = makeTempJsonlPath();
    await seed(path);
    const writer = open(path);
    await new HeuristicManager(writer.storage, writer.entityManager).reinforce('h_fixed');

    const fresh = open(path);
    const id = await new HeuristicManager(fresh.storage, fresh.entityManager).add({
      id: 'h_fixed',
      condition: 'the build fails',
      action: 'read the first error',
    });

    expect(id).toBe('h_fixed');
    const reopened = open(path);
    const manager = new HeuristicManager(reopened.storage, reopened.entityManager);
    expect(await manager.size()).toBe(1);
    expect((await manager.list())[0]?.support).toBe(1);
  });

  it('reinforce updates a heuristic written by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    await seed(path);

    const fresh = open(path);
    const manager = new HeuristicManager(fresh.storage, fresh.entityManager);
    expect(await manager.reinforce('h_fixed')).toBe('updated');
    expect(manager.get('h_fixed')?.support).toBe(1);
  });

  it('recordContradiction updates a heuristic written by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    await seed(path);

    const fresh = open(path);
    const manager = new HeuristicManager(fresh.storage, fresh.entityManager);
    expect(await manager.recordContradiction('h_fixed')).toBe('updated');
    expect(manager.get('h_fixed')?.contradictions).toBe(1);
  });
});

describe('ProjectContextManager on a storage that has not loaded its file', () => {
  async function seed(path: string): Promise<void> {
    const writer = open(path);
    await new ProjectContextManager(writer.storage, writer.entityManager).upsert('proj', {
      facts: ['uses bun', 'ships ESM'],
    });
  }

  it('removeFact removes a fact stored by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    await seed(path);

    const fresh = open(path);
    const manager = new ProjectContextManager(fresh.storage, fresh.entityManager);
    expect(await manager.removeFact('proj', 'uses bun')).toBe(true);
    expect(manager.get('proj')?.facts).toEqual(['ships ESM']);
  });

  it('forContext renders a record stored by an earlier storage', async () => {
    const path = makeTempJsonlPath();
    await seed(path);

    const fresh = open(path);
    const text = await new ProjectContextManager(fresh.storage, fresh.entityManager).forContext('proj');
    expect(text).toContain('uses bun');
  });
});
