import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ManagerContext } from '../../src/core/ManagerContext.js';
import type { SQLiteStorage } from '../../src/core/SQLiteStorage.js';
import { rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { removeSqliteFiles } from '../test-utils/sqlite-files.js';

describe('MemoryEngine integration — JSONL roundtrip', () => {
  let file: string;
  beforeEach(() => {
    file = path.join(os.tmpdir(), `memengine-int-${Date.now()}-${Math.random()}.jsonl`);
  });
  afterEach(async () => {
    if (existsSync(file)) rmSync(file, { force: true });
  });

  it('contentHash round-trips through JSONL close/reopen', async () => {
    const ctx1 = new ManagerContext(file);
    await ctx1.memoryEngine.addTurn('persistent content', {
      sessionId: 'p-A',
      role: 'user',
    });

    const ctx2 = new ManagerContext(file);
    const turns = await ctx2.memoryEngine.getSessionTurns('p-A');
    expect(turns).toHaveLength(1);
    expect(turns[0].contentHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it('dedup via contentHash hits across JSONL reopen', async () => {
    const ctx1 = new ManagerContext(file);
    const first = await ctx1.memoryEngine.addTurn('persist dedup jsonl', {
      sessionId: 'p-A',
      role: 'user',
    });

    const ctx2 = new ManagerContext(file);
    const second = await ctx2.memoryEngine.addTurn('persist dedup jsonl', {
      sessionId: 'p-A',
      role: 'user',
    });
    expect(second.duplicateDetected).toBe(true);
    expect(second.duplicateTier).toBe('exact');
    expect(second.duplicateOf).toBe(first.entity.name);
  });

  it('AgentEntity-extension fields survive close/reopen', async () => {
    const ctx1 = new ManagerContext(file);
    await ctx1.memoryEngine.addTurn('round-trip me', {
      sessionId: 'rt-A',
      role: 'assistant',
      agentId: 'agent-x',
    });

    const ctx2 = new ManagerContext(file);
    const turns = await ctx2.memoryEngine.getSessionTurns('rt-A');
    expect(turns).toHaveLength(1);

    const t = turns[0];
    // The fields most at risk for silent drop in JSONL serialization
    // (the bug the field-list helper was added to prevent).
    expect(t.sessionId).toBe('rt-A');
    expect(t.agentId).toBe('agent-x');
    expect(t.memoryType).toBeDefined();
    expect(t.visibility).toBeDefined();
    expect(typeof t.accessCount).toBe('number');
    expect(typeof t.confidence).toBe('number');
    expect(typeof t.confirmationCount).toBe('number');
    expect(t.contentHash).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe('MemoryEngine integration — SQLite roundtrip', () => {
  let file: string;
  const prevStorageType = process.env.MEMORY_STORAGE_TYPE;
  /** Contexts that afterEach closes before it removes the database files. */
  let contexts: ManagerContext[] = [];
  const open = (dbPath: string): ManagerContext => {
    const ctx = new ManagerContext(dbPath);
    contexts.push(ctx);
    return ctx;
  };

  beforeEach(() => {
    file = path.join(os.tmpdir(), `memengine-sqlite-int-${Date.now()}-${Math.random()}.db`);
    process.env.MEMORY_STORAGE_TYPE = 'sqlite';
  });
  afterEach(async () => {
    // Windows does not delete a SQLite file that a connection holds open.
    for (const ctx of contexts) await ctx.closeAsync();
    contexts = [];
    removeSqliteFiles(file);
    if (prevStorageType === undefined) delete process.env.MEMORY_STORAGE_TYPE;
    else process.env.MEMORY_STORAGE_TYPE = prevStorageType;
  });

  it('contentHash populates the indexed column on SQLite', async () => {
    const ctx1 = open(file);
    await ctx1.memoryEngine.addTurn('sqlite content', {
      sessionId: 's-A',
      role: 'user',
    });

    const ctx2 = open(file);
    const turns = await ctx2.memoryEngine.getSessionTurns('s-A');
    expect(turns).toHaveLength(1);
    expect(turns[0].contentHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it('dedup via index hits across SQLite reopen', async () => {
    const ctx1 = open(file);
    const first = await ctx1.memoryEngine.addTurn('persist dedup sqlite', {
      sessionId: 's-A',
      role: 'user',
    });

    const ctx2 = open(file);
    const second = await ctx2.memoryEngine.addTurn('persist dedup sqlite', {
      sessionId: 's-A',
      role: 'user',
    });
    expect(second.duplicateDetected).toBe(true);
    expect(second.duplicateTier).toBe('exact');
    expect(second.duplicateOf).toBe(first.entity.name);
  });

  it('uses the contentHash index without loading the full graph on an exact hit', async () => {
    const ctx = open(file);
    await ctx.memoryEngine.addTurn('indexed exact hit', {
      sessionId: 's-A',
      role: 'user',
    });

    const sqlite = ctx.storage as unknown as SQLiteStorage;
    const hashLookup = vi.spyOn(sqlite, 'getEntitiesByContentHash');
    const sessionLookup = vi.spyOn(sqlite, 'getSessionEntities');
    const graphLoad = vi.spyOn(sqlite, 'loadGraph');

    const duplicate = await ctx.memoryEngine.checkDuplicate('indexed exact hit', 's-A');

    expect(duplicate.tier).toBe('exact');
    expect(hashLookup).toHaveBeenCalledTimes(1);
    expect(await ctx.memoryEngine.getSessionTurns('s-A')).toHaveLength(1);
    expect(sessionLookup).toHaveBeenCalledTimes(1);
    expect(graphLoad).not.toHaveBeenCalled();
    sqlite.close();
  });

  it('handles SQLite migration idempotently across multiple opens', async () => {
    const ctx1 = open(file);
    await ctx1.memoryEngine.addTurn('warm-up', { sessionId: 's-A', role: 'user' });

    // Re-opening the same DB must not re-run destructive migrations or throw.
    expect(() => open(file)).not.toThrow();
    expect(() => open(file)).not.toThrow();
  });

  it('AgentEntity-extension fields survive close/reopen via agentMetadata blob', async () => {
    const ctx1 = open(file);
    await ctx1.memoryEngine.addTurn('round-trip me sqlite', {
      sessionId: 'rt-S',
      role: 'assistant',
      agentId: 'agent-y',
    });

    const ctx2 = open(file);
    const turns = await ctx2.memoryEngine.getSessionTurns('rt-S');
    expect(turns).toHaveLength(1);

    const t = turns[0];
    expect(t.sessionId).toBe('rt-S');
    expect(t.agentId).toBe('agent-y');
    expect(t.memoryType).toBeDefined();
    expect(t.visibility).toBeDefined();
    expect(typeof t.accessCount).toBe('number');
    expect(typeof t.confidence).toBe('number');
    expect(typeof t.confirmationCount).toBe('number');
    expect(t.contentHash).toMatch(/^[0-9a-f]{64}$/);
  });
});
