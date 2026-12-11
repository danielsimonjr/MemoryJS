/**
 * The lifetime contract of `ManagerContext.close()` and `closeAsync()`, on both backends.
 *
 * I1: after `await ctx.closeAsync()` no write of the context touches a file or a folder.
 * I2: a write requested before the close completes or reports its failure.
 * I3: a write call after the close touches no disk and rejects with `ContextClosedError`.
 * I4: the close is idempotent and never rejects; `close()` without await stops the folder creation at once.
 */

import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { existsSync, readdirSync, rmSync } from 'fs';
import { dirname, join } from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { ContextClosedError } from '../../../src/utils/errors.js';
import { logger } from '../../../src/utils/logger.js';
import { makeTempDir, cleanupTempDirs } from '../../helpers/tempStorage.js';

const BACKENDS = [
  { name: 'jsonl', file: 'memory.jsonl', type: 'jsonl' as const },
  { name: 'sqlite', file: 'memory.db', type: 'sqlite' as const },
];

const savedLedger = process.env.MEMORY_TRANSITION_LEDGER;
beforeEach(() => {
  process.env.MEMORY_TRANSITION_LEDGER = 'true';
});
afterEach(() => {
  if (savedLedger === undefined) delete process.env.MEMORY_TRANSITION_LEDGER;
  else process.env.MEMORY_TRANSITION_LEDGER = savedLedger;
  vi.restoreAllMocks();
  cleanupTempDirs();
});

/** Let every queued microtask and I/O callback run. */
async function settle(rounds = 5): Promise<void> {
  for (let i = 0; i < rounds; i++) await new Promise<void>((resolve) => setTimeout(resolve, 10));
}

describe.each(BACKENDS)('ManagerContext lifetime [$name]', ({ file, type }) => {
  function open(): { ctx: ManagerContext; dir: string } {
    const dir = makeTempDir(`memoryjs-life-${type}-`);
    const ctx = new ManagerContext({ storagePath: join(dir, file), storageType: type });
    void ctx.transitionLedger;
    return { ctx, dir };
  }

  // The ledger line is written after the removal on purpose, so the late-write probe would report it.
  it.skipIf(process.env.MEMORYJS_LATE_WRITE_PROBE)(
    'close() without await, then removal of the folder: the in-flight ledger append makes no folder (A, I1, F)',
    async () => {
      const { ctx, dir } = open();
      const ledger = ctx.transitionLedger! as unknown as { writeLine(line: string): Promise<void> };
      const write = ledger.writeLine.bind(ledger);
      let release!: () => void;
      const held = new Promise<void>((resolve) => (release = resolve));
      ledger.writeLine = async (line) => {
        await held;
        return write(line);
      };
      await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: ['x'] }]);
      ctx.close();
      rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
      release();
      await ctx.closeAsync();
      await settle();
      expect(existsSync(dir)).toBe(false);
      // F: the line that failed is not in memory either.
      expect(ctx.transitionLedger!.size).toBe(0);
    },
  );

  it('closeAsync(): a fire-and-forget agent write requested before the close is on disk (I2, C)', async () => {
    const { ctx, dir } = open();
    ctx.agentMemory().registerAgent('agent_b', { name: 'B', type: 'llm' } as never);
    await ctx.closeAsync();
    const again = new ManagerContext({ storagePath: join(dir, file), storageType: type });
    expect((await again.entityManager.getEntity('agent:agent_b'))?.name).toBe('agent:agent_b');
    await again.closeAsync();
  });

  it('a write call that reached the storage before closeAsync() is on disk (I2)', async () => {
    const { ctx, dir } = open();
    await ctx.storage.ensureLoaded();
    const appended = ctx.storage.appendEntity({ name: 'b', entityType: 't', observations: ['y'] });
    await ctx.closeAsync();
    await appended;
    const again = new ManagerContext({ storagePath: join(dir, file), storageType: type });
    expect((await again.entityManager.getEntity('b'))?.name).toBe('b');
    await again.closeAsync();
  });

  it('close() without await releases the SQLite handles at once; a later write rejects and opens nothing (C, I3)', async () => {
    const { ctx, dir } = open();
    await ctx.entityManager.createEntities([{ name: 'c', entityType: 't', observations: [] }]);
    await ctx.flushAudits();
    ctx.close();
    if (type === 'sqlite') expect((ctx.storage as unknown as { db: unknown }).db).toBeNull();
    // The handles are free: the folder goes on Windows too.
    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true });
    await expect(
      ctx.entityManager.createEntities([{ name: 'late', entityType: 't', observations: [] }]),
    ).rejects.toBeInstanceOf(ContextClosedError);
    await settle();
    expect(existsSync(dir)).toBe(false);
  });

  it('a JSONL write call after the close rejects and touches no disk; the ledger refuses an append (I3)', async () => {
    const { ctx, dir } = open();
    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
    await expect(
      ctx.transitionLedger!.append({ entityId: 'z', entityType: 'entity', field: 'name', oldValue: null, newValue: 'z' } as never),
    ).rejects.toBeInstanceOf(ContextClosedError);
    if (type === 'jsonl') {
      await expect(
        ctx.entityManager.createEntities([{ name: 'late', entityType: 't', observations: [] }]),
      ).rejects.toBeInstanceOf(ContextClosedError);
    }
    await settle();
    expect(existsSync(dir)).toBe(false);
  });

  it.runIf(type === 'sqlite')(
    'close() without await during an agent write: the handles are free at once, the write fails and is logged (C, I2)',
    async () => {
      const { ctx, dir } = open();
      await ctx.storage.ensureLoaded();
      const error = vi.spyOn(logger, 'error').mockImplementation(() => undefined);
      ctx.agentMemory().registerAgent('agent_c', { name: 'C', type: 'llm' } as never);
      ctx.close();
      expect((ctx.storage as unknown as { db: unknown }).db).toBeNull();
      // Windows refuses to remove a folder that holds an open database file.
      rmSync(dir, { recursive: true, force: true });
      await ctx.closeAsync();
      await settle();
      expect(existsSync(dir)).toBe(false);
      // The write met a closed database: it reports the failure, whatever its error class.
      expect(error).toHaveBeenCalledWith('[AgentMemoryManager.registerAgent] failed:', expect.any(Error));
    },
  );

  it('the ref index and the tag aliases refuse a write after the close and make no folder (B, I3)', async () => {
    const { ctx, dir } = open();
    const refIndex = ctx.refIndex;
    const tags = ctx.tagManager;
    await ctx.closeAsync();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
    await expect(refIndex.register('r', 'a')).rejects.toBeInstanceOf(ContextClosedError);
    await expect(tags.addTagAlias('x', 'y')).rejects.toBeInstanceOf(ContextClosedError);
    await settle();
    expect(existsSync(dir)).toBe(false);
  });

  it('closeAsync() returns one promise for every call, never rejects, and close() after it is a no-op (I4)', async () => {
    const { ctx } = open();
    const first = ctx.closeAsync();
    expect(ctx.closeAsync()).toBe(first);
    expect(() => ctx.close()).not.toThrow();
    await expect(first).resolves.toBeUndefined();
  });

  it('a double close of a context that never wrote creates no file (I1, I4)', async () => {
    const { ctx, dir } = open();
    ctx.close();
    await ctx.closeAsync();
    await settle();
    expect(readdirSync(dir)).toEqual([]);
    expect(existsSync(dirname(join(dir, file)))).toBe(true);
  });
});

describe('ManagerContext lifetime: background writers (D)', () => {
  const keys = ['MEMORY_AUTO_DECAY', 'MEMORY_CONSOLIDATION_SCHEDULER_ENABLED'] as const;
  const saved = keys.map((k) => process.env[k]);
  afterEach(() => {
    keys.forEach((k, i) => {
      if (saved[i] === undefined) delete process.env[k];
      else process.env[k] = saved[i];
    });
  });

  it('close() stops the decay and consolidation schedulers and the dream engines', async () => {
    process.env.MEMORY_AUTO_DECAY = 'true';
    process.env.MEMORY_CONSOLIDATION_SCHEDULER_ENABLED = 'true';
    const dir = makeTempDir('memoryjs-life-bg-');
    const ctx = new ManagerContext(join(dir, 'memory.jsonl'));
    const decay = ctx.decayScheduler!;
    const consolidation = ctx.consolidationScheduler!;
    const dream = ctx.dreamEngine();
    decay.start();
    consolidation.start();
    dream.start();
    ctx.close();
    expect(decay.isRunning()).toBe(false);
    expect(consolidation.isRunning()).toBe(false);
    expect(dream.isRunning()).toBe(false);
    await ctx.closeAsync();
  });

  it('a scheduled tick that rejects is caught: no unhandled rejection', async () => {
    const { beginUnrefInterval, stopUnrefInterval } = await import('../../../src/utils/unrefInterval.js');
    const unhandled: unknown[] = [];
    const onUnhandled = (reason: unknown): void => void unhandled.push(reason);
    process.on('unhandledRejection', onUnhandled);
    const state = { running: false };
    try {
      beginUnrefInterval(state, 5, () => Promise.reject(new Error('tick failed')));
      await settle(3);
    } finally {
      stopUnrefInterval(state);
      process.off('unhandledRejection', onUnhandled);
    }
    expect(unhandled).toEqual([]);
  });
});
