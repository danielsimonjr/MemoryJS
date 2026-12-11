/**
 * The lifetime rule of `ManagerContext.closeAsync()`, on both backends: after the promise resolves, nothing that
 * the context itself started in the background is still pending. A call that the caller makes after the close
 * is the caller's call; the differential test against the published package covers it.
 */

import { describe, it, expect, afterEach, vi } from 'vitest';
import { existsSync, readdirSync, rmSync } from 'fs';
import { dirname, join } from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { AccessTracker } from '../../../src/agent/AccessTracker.js';
import { TransitionLedger } from '../../../src/core/TransitionLedger.js';
import { AuditLog } from '../../../src/features/AuditLog.js';
import { JsonlColumnStore } from '../../../src/core/columns/JsonlColumnStore.js';
import { logger } from '../../../src/utils/logger.js';
import { makeTempDir, cleanupTempDirs } from '../../helpers/tempStorage.js';

const BACKENDS = [
  { name: 'jsonl', file: 'memory.jsonl', type: 'jsonl' as const },
  { name: 'sqlite', file: 'memory.db', type: 'sqlite' as const },
];

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  cleanupTempDirs();
});

/** Let queued callbacks and file I/O run, in real time. */
async function settle(rounds = 5): Promise<void> {
  for (let i = 0; i < rounds; i++) await new Promise<void>((resolve) => setTimeout(resolve, 10));
}

const never = (): Promise<never> => new Promise<never>(() => undefined);

describe.each(BACKENDS)('ManagerContext lifetime [$name]', ({ file, type }) => {
  function open(): { ctx: ManagerContext; dir: string } {
    const dir = makeTempDir(`memoryjs-life-${type}-`);
    return { ctx: new ManagerContext({ storagePath: join(dir, file), storageType: type }), dir };
  }

  it('after closeAsync() no background writer of the context writes: the removed folder stays removed', async () => {
    for (const [k, v] of Object.entries({
      MEMORY_TRANSITION_LEDGER: 'true',
      MEMORY_GOVERNANCE_ENABLED: 'true',
      MEMORY_OBSERVATIONS_COLUMNAR: 'true',
      MEMORY_AUTO_LINK: 'true',
      MEMORY_AUTO_DECAY: 'true',
      MEMORY_DECAY_INTERVAL_MS: '5',
      MEMORY_CONSOLIDATION_INTERVAL_MS: '5',
      MEMORY_CONSOLIDATION_SCHEDULER_ENABLED: 'true',
    })) vi.stubEnv(k, v);
    const unhandled: unknown[] = [];
    const onUnhandled = (reason: unknown): void => void unhandled.push(reason);
    process.on('unhandledRejection', onUnhandled);
    try {
      const { ctx, dir } = open();
      void ctx.transitionLedger;
      void ctx.autoLinker;
      void ctx.observerPipeline;
      await ctx.entityManager.createEntities([
        { name: 'Alice', entityType: 'person', observations: ['knows Bob'] },
        { name: 'Bob', entityType: 'person', observations: [] },
      ]);
      await ctx.observationManager.addObservations([{ entityName: 'Alice', contents: ['met Bob'] }]);
      ctx.agentMemory().registerAgent('agent_a', { name: 'A', type: 'llm' } as never);
      ctx.agentMemory().recordAccess('Alice', {} as never);
      // Short intervals, so cycles are in flight when the close starts.
      ctx.decayScheduler!.start();
      ctx.consolidationScheduler!.start();
      ctx.dreamEngine({ intervalMs: 5 }).start();
      ctx.agentMemory().startDreaming?.();
      await settle(2);

      await ctx.closeAsync();
      rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
      await settle(10);

      expect(existsSync(dir)).toBe(false);
    } finally {
      process.off('unhandledRejection', onUnhandled);
    }
    expect(unhandled).toEqual([]);
  });

  it.runIf(type === 'sqlite')('a column-store resync that a full save queued ends before the storage closes', async () => {
    vi.stubEnv('MEMORY_OBSERVATIONS_COLUMNAR', 'true');
    const { ctx, dir } = open();
    void ctx.observationManager;
    await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: ['x'] }]);
    await ctx.storage.saveGraph(await ctx.storage.loadGraph());
    await ctx.closeAsync();
    // The resync reads the storage: a read after the close would open the database again.
    expect((ctx.storage as unknown as { db: unknown }).db).toBeNull();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
    expect(existsSync(dir)).toBe(false);
  });

  it('waits for a dream cycle that is in flight when the close starts', async () => {
    const { ctx } = open();
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    const { DreamEngine } = await import('../../../src/agent/DreamEngine.js');
    vi.spyOn(DreamEngine.prototype, 'runDreamCycle').mockImplementation(() => held as never);
    ctx.dreamEngine({ intervalMs: 5 }).start();
    await settle(2);
    let resolved = false;
    const closing = ctx.closeAsync().then(() => (resolved = true));
    await settle(2);
    expect(resolved).toBe(false);
    release();
    await closing;
    expect(resolved).toBe(true);
  });

  it.runIf(type === 'jsonl')('waits for the ledger append that a storage write starts when it ends during the close', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const { ctx, dir } = open();
    const ledger = ctx.transitionLedger!;
    const append = TransitionLedger.prototype.append;
    vi.spyOn(TransitionLedger.prototype, 'append').mockImplementation(async function (this: TransitionLedger, ...args) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      return append.apply(this, args);
    });
    await ctx.storage.ensureLoaded();
    const write = ctx.entityManager.createEntities([{ name: 'late', entityType: 't', observations: [] }]);
    await ctx.closeAsync();
    // The append started when the write ended, after the first drain of the ledger.
    expect(ledger.size).toBe(1);
    expect(existsSync(join(dir, 'memory.ledger.jsonl'))).toBe(true);
    await write;
  });

  it('closeAsync(): a fire-and-forget agent write requested before the close is on disk', async () => {
    const { ctx, dir } = open();
    ctx.agentMemory().registerAgent('agent_b', { name: 'B', type: 'llm' } as never);
    await ctx.closeAsync();
    const again = new ManagerContext({ storagePath: join(dir, file), storageType: type });
    expect((await again.entityManager.getEntity('agent:agent_b'))?.name).toBe('agent:agent_b');
    await again.closeAsync();
  });

  it('a write call that reached the storage before closeAsync() is on disk', async () => {
    const { ctx, dir } = open();
    await ctx.storage.ensureLoaded();
    const appended = ctx.storage.appendEntity({ name: 'b', entityType: 't', observations: ['y'] });
    await ctx.closeAsync();
    await appended;
    const again = new ManagerContext({ storagePath: join(dir, file), storageType: type });
    expect((await again.entityManager.getEntity('b'))?.name).toBe('b');
    await again.closeAsync();
  });

  it('closeAsync() returns one promise for every call, never rejects, and close() after it does not throw', async () => {
    const { ctx } = open();
    const first = ctx.closeAsync();
    expect(ctx.closeAsync()).toBe(first);
    expect(() => ctx.close()).not.toThrow();
    await expect(first).resolves.toBeUndefined();
  });

  it('a double close of a context that never wrote creates no file', async () => {
    const { ctx, dir } = open();
    ctx.close();
    await ctx.closeAsync();
    await settle();
    expect(readdirSync(dir)).toEqual([]);
    expect(existsSync(dirname(join(dir, file)))).toBe(true);
  });

  describe('time bound', () => {
    /** Start a close with a 1 000 ms bound on fake timers; return the names that the warning lists. */
    async function closeAtBound(ctx: ManagerContext): Promise<string[]> {
      const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      let resolved = false;
      const closing = ctx.closeAsync({ timeoutMs: 1000 }).then(() => (resolved = true));
      await vi.advanceTimersByTimeAsync(999);
      expect(resolved).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      await closing;
      const call = warn.mock.calls.find(([msg]) => String(msg).includes('time bound'));
      expect(call).toBeDefined();
      return (call![1] as { pending: string[] }).pending;
    }

    it('a never-settling ledger line', async () => {
      vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
      const { ctx } = open();
      vi.spyOn(TransitionLedger.prototype, 'append').mockImplementation(never);
      void ctx.transitionLedger;
      await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: [] }]);
      expect(await closeAtBound(ctx)).toEqual(['transition ledger appends', 'storage close']);
    });

    it('a never-settling agent memory write', async () => {
      const { ctx } = open();
      vi.spyOn(AccessTracker.prototype, 'recordAccess').mockImplementation(never);
      ctx.agentMemory().recordAccess('a', {} as never);
      expect(await closeAtBound(ctx)).toContain('agent memory writes');
    });

    it('a never-settling governance audit append', async () => {
      vi.stubEnv('MEMORY_GOVERNANCE_ENABLED', 'true');
      const { ctx } = open();
      vi.spyOn(AuditLog.prototype, 'append').mockImplementation(never);
      await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: [] }]);
      expect(await closeAtBound(ctx)).toEqual(['governance audit appends', 'storage close']);
    });

    it('a never-settling column-store mirror write', async () => {
      vi.stubEnv('MEMORY_OBSERVATIONS_COLUMNAR', 'true');
      const { ctx } = open();
      vi.spyOn(JsonlColumnStore.prototype, 'put').mockImplementation(never);
      await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: ['x'] }]);
      expect(await closeAtBound(ctx)).toEqual(['observation column-store mirror writes', 'storage close']);
    });

    it.runIf(type === 'jsonl')('a held JSONL write lock', async () => {
      const { ctx } = open();
      await ctx.storage.ensureLoaded();
      const mutex = (ctx.storage as unknown as { mutex: { runExclusive(fn: () => Promise<unknown>): Promise<unknown> } }).mutex;
      void mutex.runExclusive(never);
      const pending = await closeAtBound(ctx);
      expect(pending).toContain('storage writes');
    });

    it('MEMORY_CLOSE_TIMEOUT_MS sets the default bound', async () => {
      vi.stubEnv('MEMORY_CLOSE_TIMEOUT_MS', '200');
      const { ctx } = open();
      vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
      vi.spyOn(AccessTracker.prototype, 'recordAccess').mockImplementation(never);
      ctx.agentMemory().recordAccess('a', {} as never);
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      let resolved = false;
      const closing = ctx.closeAsync().then(() => (resolved = true));
      await vi.advanceTimersByTimeAsync(199);
      expect(resolved).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      await closing;
      expect(resolved).toBe(true);
    });
  });
});

describe('ManagerContext lifetime: background timers', () => {
  function startAll() {
    vi.stubEnv('MEMORY_AUTO_DECAY', 'true');
    vi.stubEnv('MEMORY_CONSOLIDATION_SCHEDULER_ENABLED', 'true');
    const dir = makeTempDir('memoryjs-life-bg-');
    const ctx = new ManagerContext(join(dir, 'memory.jsonl'));
    const timers = [ctx.decayScheduler!, ctx.consolidationScheduler!, ctx.dreamEngine()];
    for (const t of timers) t.start();
    const old = ctx.agentMemory();
    old.startDreaming({ intervalMs: 60_000 });
    // A replacement keeps the running timers of the replaced manager reachable for closeAsync().
    ctx.agentMemory({} as never);
    return { ctx, all: [...timers, { isRunning: () => old.hasBackgroundWork() }] };
  }

  it('close() stops no timer, as in 6.0.0', async () => {
    const { ctx, all } = startAll();
    ctx.close();
    expect(all.map((t) => t.isRunning())).toEqual([true, true, true, true]);
    await ctx.closeAsync();
    expect(all.map((t) => t.isRunning())).toEqual([false, false, false, false]);
  });

  it('closeAsync() stops the schedulers and dream engines that run, and releases the replaced managers', async () => {
    const { ctx, all } = startAll();
    const retired = (ctx as unknown as { memoryFacade: { retiredManagers: Set<unknown> } }).memoryFacade.retiredManagers;
    // A replaced manager that stays busy after the stop: only the end of the drain releases it.
    const busy = { stop: () => undefined, whenIdle: () => Promise.resolve(), hasBackgroundWork: () => true };
    retired.add(busy);
    await ctx.closeAsync();
    expect(all.map((t) => t.isRunning())).toEqual([false, false, false, false]);
    expect(retired.size).toBe(0);
  });

  it('the first cycle of start() with a throwing onError is logged, not lost', async () => {
    const { DecayScheduler } = await import('../../../src/agent/DecayScheduler.js');
    const { ConsolidationScheduler } = await import('../../../src/agent/ConsolidationScheduler.js');
    const error = vi.spyOn(logger, 'error').mockImplementation(() => undefined);
    const onError = (): never => {
      throw new Error('onError failed');
    };
    const decay = new DecayScheduler({} as never, { decayIntervalMs: 60_000, onError });
    const consolidation = new ConsolidationScheduler({} as never, {} as never, { consolidationIntervalMs: 60_000, onError } as never);
    decay.start();
    consolidation.start();
    decay.stop();
    consolidation.stop();
    await Promise.all([decay.whenIdle(), consolidation.whenIdle(), consolidation['initialCyclePromise']?.catch(() => undefined)]);
    const failures = error.mock.calls.filter(([msg, e]) => String(msg).includes('tick failed') && (e as Error).message === 'onError failed');
    expect(failures).toHaveLength(2);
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
