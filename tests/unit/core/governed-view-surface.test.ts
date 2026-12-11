import { describe, it, expect, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import {
  governStorage,
  GOVERNED_VIEW_FORWARDED,
  GOVERNED_VIEW_INTERCEPTED,
} from '../../../src/core/governedStorage.js';
import { hasWriteLock } from '../../../src/core/storageCapabilities.js';
import type { IGraphStorage } from '../../../src/types/index.js';

// The governed view serves only the members that governedStorage.ts lists. Every other member of a storage (a
// database handle, a cache, a private writer) reads as absent, so a member that a storage gains later cannot reach a
// caller of the view until someone lists it. This file names every member of the three backends: a new member makes
// the test fail until it is listed in governedStorage.ts or added to REFUSED here.
const REFUSED = [
  'appendLines', 'appendLocked', 'appendManyLocked', 'appendOneLocked', 'appendViaSegmentSave',
  'applyPreparedEntityUpdate', 'buildEntityIndexes', 'buildRelationIndex', 'cache', 'cacheEntity', 'cacheState',
  'clearIndexes', 'closeReadPool', 'closed', 'commitEmptyGraph', 'commitGraph', 'commitJsonlText',
  'commitLoadedGraph', 'compactInternal', 'compactionThreshold', 'connectionString', 'createTables', 'db',
  'dropLegacyAdvisorIndexes', 'durableAppendFile', 'durableWriteFile', 'embeddingsTableReadyFor', 'ensureColumns',
  'ensureEmbeddingsTable', 'entityLeadingBinds', 'entityPositions', 'entityToRow', 'entityTrailingBinds',
  'eventEmitter', 'getPool', 'incomingRelations', 'indexEntity', 'ingestRecord', 'initReadPool', 'initSchema',
  'initialize', 'initialized', 'insertEntityRow', 'insertEntityRows', 'insertRelationRow', 'insertRelationRows',
  'loadCache', 'loadFromDatabase', 'loadFromDisk', 'loadFromSegments', 'loadSyncIfCold', 'loadViaMmap', 'loading',
  'loadingPromise', 'logFirstMalformed', 'lowercaseCache', 'memoryFilePath', 'migrateEmbeddingsTable',
  'migrateEntitiesTable', 'migrateRelationsTable', 'mutex', 'nameIndex', 'observationIndex', 'openAndPrepare',
  'openForSyncRead', 'opening', 'outgoingRelations', 'parseExtensionFields', 'parseJsonlLine',
  'partialIndexAdvisor', 'pendingAppends', 'pendingChanges', 'pickReadConnection', 'pool', 'prepareCached',
  'readPool', 'readPoolCursor', 'rebuildIndexes', 'rebuildRelationIndexes', 'relationIndex', 'relationKeyMap',
  'relationKeys', 'relationPositions', 'relationsFor', 'releaseHandles', 'repairFullTextIndex', 'rowToEntity',
  'rowToRelation', 'runEntityUpdateRow', 'runEntityUpsert', 'runRelationUpsert', 'saveGraphInternal',
  'schemaInitPromise', 'segmentDirKnownEmpty', 'segmentStorage', 'serializeExtensionFields', 'shouldUseMmap',
  'staleFtsPostingLogged', 'stmtCaches', 'typeIndex', 'updateLowercaseCache', 'validatedDbFilePath', 'writeGraphFile',
];
const LISTED = new Set<string>([...GOVERNED_VIEW_INTERCEPTED, ...GOVERNED_VIEW_FORWARDED]);

/** Every string key of an object: its own keys (fields) and those of its prototype chain (methods and getters). */
function membersOf(object: object): string[] {
  const keys = new Set<string>();
  for (let p: object | null = object; p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
    for (const key of Reflect.ownKeys(p)) if (typeof key === 'string' && key !== 'constructor') keys.add(key);
  }
  return [...keys];
}

describe('governed view surface', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memoryjs-view-surface-'));
  const opened: SQLiteStorage[] = [];
  afterAll(() => {
    for (const storage of opened) storage.close();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  const backends: Array<{ name: string; make: () => IGraphStorage; locked: boolean }> = [
    { name: 'jsonl', make: () => new GraphStorage(path.join(tmpDir, 'm.jsonl')), locked: true },
    {
      name: 'sqlite',
      make: () => {
        const storage = new SQLiteStorage(path.join(tmpDir, 'm.db'));
        opened.push(storage);
        return storage;
      },
      locked: true,
    },
    // The constructor does not connect.
    { name: 'postgres', make: () => new PostgreSQLStorage('postgres://user:pass@localhost:1/none'), locked: false },
  ];

  it('lists only members that a backend has, and each member once', () => {
    const present = new Set(backends.flatMap(({ make }) => membersOf(make())));
    expect([...LISTED].filter(name => !present.has(name))).toEqual([]);
    expect([...GOVERNED_VIEW_INTERCEPTED].filter(name => (GOVERNED_VIEW_FORWARDED as readonly string[]).includes(name))).toEqual([]);
    expect(REFUSED.filter(name => !present.has(name) || LISTED.has(name))).toEqual([]);
  });

  describe.each(backends)('$name backend', ({ make, locked }) => {
    it('every member of the storage is listed or refused on purpose', () => {
      const unclassified = membersOf(make()).filter(name => !LISTED.has(name) && !REFUSED.includes(name));
      expect(unclassified).toEqual([]);
    });

    it('a member that is not listed reads as absent, is not in the view, and cannot be assigned or redefined', () => {
      const raw = make();
      const view = governStorage(raw, () => ({ canCreate: () => true })) as unknown as Record<string, unknown>;
      const refused = membersOf(raw).filter(name => !LISTED.has(name));
      expect(refused.length).toBeGreaterThan(0);
      for (const name of refused) {
        expect(view[name], name).toBeUndefined();
        expect(name in view, name).toBe(false);
        expect(Object.getOwnPropertyDescriptor(view, name), name).toBeUndefined();
        expect(() => { view[name] = {}; }, name).toThrow(TypeError);
        expect(() => Object.defineProperty(view, name, { value: 1 }), name).toThrow(TypeError);
        expect(() => { delete view[name]; }, name).toThrow(TypeError);
      }
    });

    it('a listed member that the storage has is served by the view', () => {
      const raw = make();
      const view = governStorage(raw, () => undefined);
      for (const name of membersOf(raw).filter(n => LISTED.has(n))) {
        expect(name in view, name).toBe(true);
        expect(() => (view as unknown as Record<string, unknown>)[name], name).not.toThrow();
      }
      expect(view.getFilePath).toBeTypeOf('function');
      expect(view.saveGraph).toBeTypeOf('function');
    });

    it('the write lock of the storage reaches the managers through the view', () => {
      const raw = make();
      const view = governStorage(raw, () => undefined);
      expect(hasWriteLock(view)).toBe(locked);
      expect(view.graphMutex).toBe(raw.graphMutex);
    });

    it('the view stays an instance of its storage class and prints as an object', () => {
      const raw = make();
      const view = governStorage(raw, () => undefined);
      expect(view instanceof (raw.constructor as new (...args: never[]) => object)).toBe(true);
      expect(String(view)).toBe('[object Object]');
      expect(Object.keys(view)).toEqual([]);
    });
  });
});
