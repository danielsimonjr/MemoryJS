/**
 * `GraphStorage.close()` waits for the writes that were called before it. It refuses nothing: a write after
 * it runs as it did before the storage had a `close()`.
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

  it.each(writes)('%s still runs after close', async (_name, write) => {
    const { storage } = await openWithAlice();
    await storage.close();

    await expect(write(storage)).resolves.not.toThrow();
  });

  it('waits for a write called before it, so the folder can go away after it', async () => {
    const dir = makeTempDir('memoryjs-gsclose-');
    const storage = new GraphStorage(join(dir, 'memory.jsonl'));
    // The first write still waits for the first load when close() is called.
    let done = false;
    const started = storage.appendEntity(bob).then(() => (done = true));

    await storage.close();
    expect(done).toBe(true);
    await started;
    rmSync(dir, { recursive: true, force: true });

    expect(existsSync(dir)).toBe(false);
  });

  it('still reads after close and is idempotent', async () => {
    const { storage } = await openWithAlice();
    await storage.close();
    await expect(storage.close()).resolves.toBeUndefined();

    expect((await storage.loadGraph()).entities.map((e) => e.name)).toEqual(['Alice']);
  });
});
