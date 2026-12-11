/**
 * `GraphStorage.close()` refuses every write that has not taken the write lock, waits for the writes that
 * have, and never makes a file or a folder after that.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

const alice = { name: 'Alice', entityType: 'person', observations: [] as string[] };
const bob = { name: 'Bob', entityType: 'person', observations: [] as string[] };

async function openWithAlice(): Promise<{ storage: GraphStorage; dir: string }> {
  const dir = makeTempDir('memoryjs-gsclose-');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  await storage.appendEntity(alice);
  return { storage, dir };
}

describe('GraphStorage.close', () => {
  const writes: Array<[string, (s: GraphStorage) => Promise<unknown>]> = [
    ['saveGraph', (s) => s.saveGraph({ entities: [bob], relations: [] })],
    ['appendEntity', (s) => s.appendEntity(bob)],
    ['appendEntities', (s) => s.appendEntities([bob])],
    ['appendRelation', (s) => s.appendRelation({ from: 'Alice', to: 'Alice', relationType: 'knows' })],
    ['appendRelations', (s) => s.appendRelations([{ from: 'Alice', to: 'Alice', relationType: 'knows' }])],
    ['compact', (s) => s.compact()],
    ['updateEntity', (s) => s.updateEntity('Alice', { importance: 3 })],
    ['updateEntities', (s) => s.updateEntities([{ name: 'Alice', updates: { importance: 3 } }])],
    ['deleteEntities', (s) => s.deleteEntities(['Alice'])],
    ['deleteRelations', (s) => s.deleteRelations([{ from: 'Alice', to: 'Alice', relationType: 'knows' }])],
    ['renameEntity', (s) => s.renameEntity('Alice', 'Alicia')],
  ];

  it.each(writes)('%s rejects after close and makes no folder', async (_name, write) => {
    const { storage, dir } = await openWithAlice();
    await storage.close();
    rmSync(dir, { recursive: true, force: true });

    await expect(write(storage)).rejects.toThrow(/closed/);

    expect(existsSync(dir)).toBe(false);
  });

  it('waits for a write called before it, so the folder can go away after it', async () => {
    const { storage, dir } = await openWithAlice();
    const started = storage.appendEntity(bob);
    await Promise.resolve();

    await storage.close();
    await started;
    rmSync(dir, { recursive: true, force: true });

    expect(existsSync(dir)).toBe(false);
    await expect(storage.appendEntity({ ...bob, name: 'Late' })).rejects.toThrow(/closed/);
    expect(existsSync(dir)).toBe(false);
  });

  it('still reads after close and is idempotent', async () => {
    const { storage } = await openWithAlice();
    await storage.close();
    await expect(storage.close()).resolves.toBeUndefined();

    expect((await storage.loadGraph()).entities.map((e) => e.name)).toEqual(['Alice']);
  });
});
