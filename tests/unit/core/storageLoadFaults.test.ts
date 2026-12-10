/**
 * Storage loads under faults: extension keys that name Object members, a SQLite open that fails
 * and then works, and segment or JSONL records that the index build refuses.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import type { Entity } from '../../../src/types/types.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const opened: SQLiteStorage[] = [];
afterEach(() => {
  for (const s of opened.splice(0)) s.close();
  cleanupTempDirs();
});

function sqlite(path: string): SQLiteStorage {
  const s = new SQLiteStorage(path);
  opened.push(s);
  return s;
}

describe('SQLite extension fields with keys that name Object members', () => {
  it('round-trip constructor and prototype keys at every depth, and an own __proto__ key', async () => {
    const meta = JSON.parse(
      '{"constructor":"Acme","prototype":{"a":1},"nested":{"deep":{"constructor":1,"keep":2}},"__proto__":{"x":1}}',
    );
    const path = makeTempSqlitePath();
    const writer = sqlite(path);
    const entity = { name: 'd1', entityType: 'decision', observations: [], decisionRecord: { meta } };
    await writer.saveGraph({ entities: [entity as unknown as Entity], relations: [] });
    writer.close();
    const reader = sqlite(path);
    await reader.ensureLoaded();
    const stored = (reader.getEntityByName('d1') as unknown as { decisionRecord: { meta: Record<string, unknown> } }).decisionRecord.meta;
    expect(JSON.stringify(stored)).toBe(JSON.stringify(meta));
    expect(Object.hasOwn(stored, '__proto__')).toBe(true);
    expect(Object.getPrototypeOf(reader.getEntityByName('d1'))).toBe(Object.prototype);
  });
});

describe('SQLite sync read after a failed open', () => {
  it('throws while the database file is corrupt and returns the record once the file is good', async () => {
    const good = makeTempSqlitePath();
    const w = sqlite(good);
    await new EntityManager(w).createEntities([{ name: 'alpha', entityType: 't', observations: [] }]);
    w.close();
    const bytes = readFileSync(good);
    const path = join(dirname(good), 'copy.db');
    writeFileSync(path, Buffer.from('not a sqlite database, just text'.repeat(200)));
    const s = sqlite(path);
    expect(() => s.getEntityByName('alpha')).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
    expect(() => s.getEntityByName('alpha')).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
    writeFileSync(path, bytes);
    expect(s.getEntityByName('alpha')?.name).toBe('alpha');
  });
});

describe('index build failure commits nothing', () => {
  it('segment mode: a second ensureLoaded also rejects, and nothing is cached', async () => {
    const prev = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
    process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2';
    try {
      const path = makeTempJsonlPath();
      const segDir = join(dirname(path), 'segments');
      mkdirSync(segDir, { recursive: true });
      const lines = [JSON.stringify({ type: 'entity', name: 'a', entityType: 't' })];
      writeFileSync(join(segDir, '0.jsonl'), lines.join('\n') + '\n');
      writeFileSync(join(segDir, '1.jsonl'), lines.join('\n') + '\n');
      const s = new GraphStorage(path);
      await expect(s.ensureLoaded()).rejects.toThrow();
      await expect(s.ensureLoaded()).rejects.toThrow();
      expect(s.cachedGraph).toBeNull();
    } finally {
      if (prev === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
      else process.env.MEMORY_STORAGE_SEGMENT_COUNT = prev;
    }
  });

  it('getObservationIndexStats loads a cold JSONL storage', async () => {
    const path = makeTempJsonlPath();
    await new EntityManager(new GraphStorage(path)).createEntities([{ name: 'a', entityType: 't', observations: ['likes tea'] }]);
    expect(new GraphStorage(path).getObservationIndexStats().entityCount).toBe(1);
  });
});
