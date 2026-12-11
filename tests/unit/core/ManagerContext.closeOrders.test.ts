/**
 * `closeAsync()` waits for the writes that were called before it on every backend, closes the storage in every
 * order of `close()` and `closeAsync()`, and keeps the final storage close inside its time bound.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { ManagerContext, closeTimeoutMs } from '../../../src/core/ManagerContext.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { DreamEngine } from '../../../src/agent/DreamEngine.js';
import { beginUnrefInterval, stopUnrefInterval } from '../../../src/utils/unrefInterval.js';
import { MAX_TIMER_MS } from '../../../src/utils/timerLimits.js';
import { logger } from '../../../src/utils/logger.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  cleanupTempDirs();
});

const sqlite = (): { ctx: ManagerContext; db: string } => {
  const dir = makeTempDir('memoryjs-closeorder-');
  const db = join(dir, 'g.db');
  return { ctx: new ManagerContext({ storagePath: db, storageType: 'sqlite' }), db };
};

/** True when the database file can be removed: no handle holds it. */
function removable(db: string): boolean {
  try {
    unlinkSync(db);
    return true;
  } catch {
    return false;
  }
}

describe('closeAsync() and in-flight writes (SQLite)', () => {
  it('waits for 100 un-awaited creates: all resolve and are on disk after a reopen', async () => {
    const { ctx, db } = sqlite();
    await ctx.entityManager.createEntities([{ name: 'seed', entityType: 't', observations: [] }]);
    const writes = Array.from({ length: 100 }, (_, k) =>
      ctx.entityManager.createEntities([{ name: `w${k}`, entityType: 't', observations: ['o'] }]).then(
        () => 'ok',
        (e: Error) => e.message,
      ),
    );
    await ctx.closeAsync();
    expect((await Promise.all(writes)).filter((r) => r === 'ok')).toHaveLength(100);
    const again = new ManagerContext({ storagePath: db, storageType: 'sqlite' });
    expect((await again.storage.loadGraph()).entities).toHaveLength(101);
    await again.closeAsync();
  });

  it('waits for 100 un-awaited direct storage writes that hold no write lock', async () => {
    const { ctx, db } = sqlite();
    await ctx.storage.ensureLoaded();
    const writes = Array.from({ length: 100 }, (_, k) =>
      ctx.storage.appendEntity({ name: `d${k}`, entityType: 't', observations: [] }).then(
        () => 'ok',
        (e: Error) => e.message,
      ),
    );
    // A turn passes, so every write is past its own first await when the close starts.
    await Promise.resolve();
    await ctx.closeAsync();
    expect((await Promise.all(writes)).filter((r) => r === 'ok')).toHaveLength(100);
    const again = new ManagerContext({ storagePath: db, storageType: 'sqlite' });
    expect((await again.storage.loadGraph()).entities).toHaveLength(100);
    await again.closeAsync();
  });

  const orders: Array<[string, (ctx: ManagerContext) => Promise<void>]> = [
    ['close() then closeAsync()', async (ctx) => { ctx.close(); await ctx.closeAsync(); }],
    ['closeAsync() then close()', async (ctx) => { await ctx.closeAsync(); ctx.close(); }],
    ['both in the same tick', async (ctx) => { const p = ctx.closeAsync(); ctx.close(); await p; }],
    ['closeAsync() only', async (ctx) => { await ctx.closeAsync(); }],
  ];
  for (const [label, closeIt] of orders) {
    for (const inFlight of [false, true]) {
      it(`${label}, ${inFlight ? 'one write in flight' : 'no write in flight'}: the database file is free after`, async () => {
        const { ctx, db } = sqlite();
        await ctx.entityManager.createEntities([{ name: 'a', entityType: 't', observations: [] }]);
        const write = inFlight
          ? ctx.entityManager.createEntities([{ name: 'b', entityType: 't', observations: [] }]).catch(() => undefined)
          : Promise.resolve();
        await closeIt(ctx);
        expect(removable(db)).toBe(true);
        await write;
      });
    }
  }
});

describe('closeAsync() time bound', () => {
  it('a storage close that never settles: the close resolves at the bound and names the step', async () => {
    const { ctx } = sqlite();
    await ctx.storage.ensureLoaded();
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    vi.spyOn(SQLiteStorage.prototype, 'close').mockImplementation(() => new Promise<never>(() => undefined) as never);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    let resolved = false;
    const closing = ctx.closeAsync({ timeoutMs: 1000 }).then(() => (resolved = true));
    await vi.advanceTimersByTimeAsync(999);
    expect(resolved).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await closing;
    const call = warn.mock.calls.find(([msg]) => String(msg).includes('time bound'));
    expect((call![1] as { pending: string[] }).pending).toEqual(['storage close']);
    vi.mocked(SQLiteStorage.prototype.close).mockRestore();
    (ctx.storage as SQLiteStorage).close();
  });

  it('an idle close leaves no timer behind', async () => {
    const ctx = new ManagerContext(join(makeTempDir('memoryjs-closeorder-'), 'memory.jsonl'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await ctx.closeAsync({ timeoutMs: 60_000 });
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each([
    [{ option: 5 }, 5],
    [{ option: 0 }, 0],
    [{ option: -1 }, 30_000],
    [{ option: Number.NaN }, 30_000],
    [{ option: Number.POSITIVE_INFINITY }, 30_000],
    [{ option: 2 ** 31 }, MAX_TIMER_MS],
    [{ env: '200' }, 200],
    [{ env: '1e3' }, 30_000],
    [{ env: '-5' }, 30_000],
    [{ env: '12abc' }, 30_000],
    [{ env: '9999999999' }, MAX_TIMER_MS],
    [{ option: 7, env: '200' }, 7],
  ])('bound %o gives %d ms', (input: { option?: number; env?: string }, expected) => {
    if (input.env !== undefined) vi.stubEnv('MEMORY_CLOSE_TIMEOUT_MS', input.env);
    expect(closeTimeoutMs(input.option)).toBe(expected);
  });
});

describe('GraphStorage.close() and updateEntity', () => {
  it('an updateEntity that settled does not hold close()', async () => {
    const dir = makeTempDir('memoryjs-closeorder-');
    const storage = new GraphStorage(join(dir, 'memory.jsonl'));
    await storage.appendEntity({ name: 'A', entityType: 't', observations: [] });
    await storage.updateEntity('A', { importance: 2 });
    const outcome = await Promise.race([
      storage.close().then(() => 'closed'),
      new Promise((resolve) => setTimeout(() => resolve('held'), 500)),
    ]);
    expect(outcome).toBe('closed');
    expect(existsSync(dir)).toBe(true);
  });
});

describe('logged timer failures', () => {
  it('unrefInterval logs a tick that rejects', async () => {
    const error = vi.spyOn(logger, 'error').mockImplementation(() => undefined);
    const state = { running: false };
    beginUnrefInterval(state, 5, () => Promise.reject(new Error('tick failed')));
    await vi.waitFor(() => expect(error).toHaveBeenCalledWith('Scheduled interval tick failed:', expect.any(Error)));
    stopUnrefInterval(state);
  });

  it('DreamEngine logs a scheduled cycle that rejects', async () => {
    const error = vi.spyOn(logger, 'error').mockImplementation(() => undefined);
    vi.spyOn(DreamEngine.prototype, 'runDreamCycle').mockRejectedValue(new Error('cycle failed'));
    const engine = new DreamEngine({} as never, {} as never, { intervalMs: 5 });
    engine.start();
    await vi.waitFor(() =>
      expect(error).toHaveBeenCalledWith('[DreamEngine] Scheduled dream cycle failed:', expect.any(Error)),
    );
    engine.stop();
    await engine.whenIdle();
  });
});
