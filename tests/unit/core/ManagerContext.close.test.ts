/**
 * `ManagerContext.close()` releases the storage handle at once and then waits for the background
 * writes that sidecar files still have pending. After it resolves, no write of the context starts.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { ProceduralGraphManager } from '../../../src/agent/procedural/graph/ProceduralGraphManager.js';
import { AccessTracker } from '../../../src/agent/AccessTracker.js';
import { JsonlColumnStore } from '../../../src/core/columns/JsonlColumnStore.js';
import { logger } from '../../../src/utils/logger.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  cleanupTempDirs();
});

function openContext(): { ctx: ManagerContext; dir: string } {
  const dir = makeTempDir('memoryjs-ctxclose-');
  return { ctx: new ManagerContext({ storagePath: join(dir, 'memory.jsonl'), storageType: 'jsonl' }), dir };
}

describe('ManagerContext.close', () => {
  it('waits for the governance audit append that a write started', async () => {
    vi.stubEnv('MEMORY_GOVERNANCE_ENABLED', 'true');
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);

    await ctx.closeAsync();

    const lines = readFileSync(join(dir, 'memory-audit.jsonl'), 'utf-8').trim().split('\n');
    expect(lines).toHaveLength(1);
    expect(JSON.parse(lines[0]!)).toMatchObject({ entityName: 'Alice', operation: 'create' });
  });

  it('waits for the ledger append that a write started', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const { ctx, dir } = openContext();
    expect(ctx.transitionLedger).not.toBeNull();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);

    await ctx.closeAsync();

    expect(readFileSync(join(dir, 'memory.ledger.jsonl'), 'utf-8').trim().split('\n')).toHaveLength(1);
  });

  it('starts no ledger write after it resolves: a removed folder stays removed', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const { ctx, dir } = openContext();
    const ledger = ctx.transitionLedger!;

    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true });
    ctx.storage.events!.emitEntityCreated({ name: 'Late', entityType: 'person', observations: [] });
    await ledger.flush();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(existsSync(dir)).toBe(false);
    await expect(ledger.append({ entityId: 'Late', field: 'entity', from: null, to: null })).rejects.toThrow(/closed/);
  });

  it('is idempotent', async () => {
    const { ctx } = openContext();
    await ctx.closeAsync();
    await expect(ctx.closeAsync()).resolves.toBeUndefined();
  });

  it('waits for the agent memory write that registerAgent started', async () => {
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    ctx.agentMemory().registerAgent('agent_close', { name: 'Closer', type: 'llm', trustLevel: 0.5, capabilities: ['read'] });

    await ctx.closeAsync();
    expect(readFileSync(join(dir, 'memory.jsonl'), 'utf-8')).toContain('agent_close');
    rmSync(dir, { recursive: true, force: true });
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(existsSync(dir)).toBe(false);
  });

  it('waits for an agent memory write that reaches the storage after close() was called', async () => {
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    vi.spyOn(AccessTracker.prototype, 'recordAccess').mockImplementation(async () => {
      await new Promise((resolve) => setTimeout(resolve, 40));
      await ctx.storage.appendEntity({ name: 'SlowWrite', entityType: 'person', observations: [] });
    });
    ctx.agentMemory().recordAccess('Alice', {} as never);

    await ctx.closeAsync();

    expect(readFileSync(join(dir, 'memory.jsonl'), 'utf-8')).toContain('SlowWrite');
  });

  it('waits for the column-store mirror write that an observation write started', async () => {
    vi.stubEnv('MEMORY_OBSERVATIONS_COLUMNAR', 'true');
    const { ctx } = openContext();
    let mirrored = false;
    const put = JsonlColumnStore.prototype.put;
    vi.spyOn(JsonlColumnStore.prototype, 'put').mockImplementation(async function (this: JsonlColumnStore<unknown>, ...args: [string, unknown]) {
      await new Promise((resolve) => setTimeout(resolve, 40));
      await put.apply(this, args);
      mirrored = true;
    });
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: ['a fact'] }]);

    await ctx.closeAsync();

    expect(mirrored).toBe(true);
  });

  it('waits for the agent memory writes of a manager that agentMemory(config) replaced', async () => {
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    ctx.agentMemory().registerAgent('agent_old', { name: 'Old', type: 'llm', trustLevel: 0.5, capabilities: ['read'] });
    ctx.agentMemory({});

    await ctx.closeAsync();

    expect(readFileSync(join(dir, 'memory.jsonl'), 'utf-8')).toContain('agent_old');
  });

  it('settles a storage write that was already started before the folder goes away', async () => {
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    const started = ctx.entityManager.createEntities([{ name: 'Bob', entityType: 'person', observations: [] }]);

    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true });
    await started.catch(() => undefined);
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(existsSync(dir)).toBe(false);
  });

  it('refuses a write after it resolves and makes no folder, on the JSONL storage', async () => {
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true });

    await expect(ctx.entityManager.createEntities([{ name: 'Late', entityType: 'person', observations: [] }])).rejects.toThrow(/closed/);
    await expect(ctx.relationManager.createRelations([{ from: 'Alice', to: 'Late', relationType: 'knows' }])).rejects.toThrow();
    await expect(ctx.observationManager.addObservations([{ entityName: 'Alice', contents: ['late'] }])).rejects.toThrow();

    expect(existsSync(dir)).toBe(false);
  });

  it('makes no audit file after it resolves, with governance on', async () => {
    vi.stubEnv('MEMORY_GOVERNANCE_ENABLED', 'true');
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);
    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true });

    await ctx.entityManager.createEntities([{ name: 'Late', entityType: 'person', observations: [] }]).catch(() => undefined);
    await ctx.flushAudits();

    expect(existsSync(dir)).toBe(false);
  });

  it('waits for the disposal of an owned procedural graph', async () => {
    const { ctx } = openContext();
    let disposed = false;
    vi.spyOn(ProceduralGraphManager.prototype, 'dispose').mockImplementation(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
      disposed = true;
    });
    await ctx.createProceduralGraph({ backing: { type: 'memory' } });

    await ctx.closeAsync();

    expect(disposed).toBe(true);
  });

  it('reports a ledger append that fails through the logger and does not reject', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const { ctx, dir } = openContext();
    ctx.transitionLedger!.append = () => Promise.reject(new Error('disk full'));
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);

    await expect(ctx.closeAsync()).resolves.toBeUndefined();

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('TransitionLedger append failed'), expect.objectContaining({ error: 'disk full' }));
    expect(existsSync(dir)).toBe(true);
  });
});
