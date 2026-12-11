/**
 * Agent manager reads on a fresh context.
 *
 * A first context writes the records through the real writers and closes. A second context opens the
 * same file and calls one public method before anything else. The method must see the stored records.
 */
import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

/**
 * `segments` is JSONL with `MEMORY_STORAGE_SEGMENT_COUNT=2`, where a sync read cannot load the file.
 * `mmap` is JSONL with `MEMORY_USE_MMAP=true` and a 1 byte threshold, so a small file loads by mmap,
 * which is async, and a sync read cannot load it either.
 */
type Backend = 'jsonl' | 'sqlite' | 'segments' | 'mmap';
const BACKENDS: readonly Backend[] = ['jsonl', 'sqlite', 'segments', 'mmap'];

/** A fresh storage path for `backend`. */
function pathFor(backend: Backend): string {
  return backend === 'sqlite' ? makeTempSqlitePath() : makeTempJsonlPath();
}

const open: ManagerContext[] = [];

afterEach(async () => {
  for (const ctx of open.splice(0)) await ctx.closeAsync();
  cleanupTempDirs();
});

/** Open a context of `backend` over `path`. */
function openContext(backend: Backend, path: string): ManagerContext {
  const ctx = new ManagerContext({ storagePath: path, storageType: backend === 'sqlite' ? 'sqlite' : 'jsonl' });
  open.push(ctx);
  return ctx;
}

/** Run `setup` on one context, close it, and return a fresh context over the same file. */
async function reopen<T>(
  backend: Backend,
  setup: (ctx: ManagerContext) => Promise<T>,
): Promise<{ ctx: ManagerContext; data: T }> {
  const path = pathFor(backend);
  const first = openContext(backend, path);
  const data = await setup(first);
  first.close();
  open.splice(open.indexOf(first), 1);
  return { ctx: openContext(backend, path), data };
}

const failureInput = {
  context: 'Building the authentication module',
  attempted: 'Used bcrypt.hash with default salt rounds',
  failure_mode: 'Login attempts timed out under load',
  root_cause: 'The default salt rounds exceed the request budget',
  applicability_hint: 'Setting up password hashing',
};

for (const backend of BACKENDS) {
  describe(`agent managers on a fresh context [${backend}]`, () => {
    const ENV_KEYS = ['MEMORY_STORAGE_SEGMENT_COUNT', 'MEMORY_USE_MMAP', 'MEMORY_MMAP_THRESHOLD_BYTES'] as const;
    const saved = new Map<string, string | undefined>(ENV_KEYS.map((key) => [key, process.env[key]]));
    beforeEach(() => {
      for (const key of ENV_KEYS) delete process.env[key];
      if (backend === 'segments') process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2';
      if (backend === 'mmap') {
        process.env.MEMORY_USE_MMAP = 'true';
        process.env.MEMORY_MMAP_THRESHOLD_BYTES = '1';
      }
    });
    afterEach(async () => {
      for (const [key, value] of saved) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    });

    it('the lane reads the stored file the way its name says', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.entityManager.createEntities([{ name: 'probe', entityType: 'note', observations: ['x'] }]);
      });
      const sync = (): unknown => ctx.storage.getEntityByName('probe');
      if (backend === 'segments' || backend === 'mmap') {
        expect(sync).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
      } else {
        expect((sync() as { name: string } | undefined)?.name).toBe('probe');
      }
      await ctx.storage.ensureLoaded();
      expect((sync() as { name: string } | undefined)?.name).toBe('probe');
    });

    it('SessionManager.startSession refuses a stored session id', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.agentMemory().sessionManager.startSession({ sessionId: 's1' });
      });
      await expect(ctx.agentMemory().sessionManager.startSession({ sessionId: 's1' })).rejects.toThrow(/s1/);
    });

    it('SessionManager.endSession ends a stored session', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.agentMemory().sessionManager.startSession({ sessionId: 's1' });
      });
      await expect(ctx.agentMemory().sessionManager.endSession('s1')).resolves.toBeDefined();
    });

    it('SessionManager.linkSessions links stored sessions', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        const sm = c.agentMemory().sessionManager;
        await sm.startSession({ sessionId: 's1' });
        await sm.startSession({ sessionId: 's2' });
      });
      await expect(ctx.agentMemory().sessionManager.linkSessions(['s1', 's2'])).resolves.toBeUndefined();
    });

    it('SessionCheckpointManager.listCheckpoints finds a stored session', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.agentMemory().sessionManager.startSession({ sessionId: 's1' });
      });
      await expect(ctx.agentMemory().checkpointManager.listCheckpoints('s1')).resolves.toEqual([]);
    });

    it('DecisionManager.accept finds a stored decision', async () => {
      const { ctx, data } = await reopen(backend, async (c) => {
        const rec = await c.decisionManager.propose({
          context: 'Choosing a hash', decision: 'Use argon2id', alternatives: ['bcrypt'], consequences: [],
        });
        return rec.id;
      });
      expect(await ctx.decisionManager.accept(data)).toBe('accepted');
    });

    it('PlanManager.findPlan finds a stored plan', async () => {
      const { ctx, data } = await reopen(backend, async (c) => (await c.plan.createPlan('Ship it')).id);
      expect((await ctx.plan.findPlan(data))?.id).toBe(data);
    });

    it('EpisodicMemoryManager.addCausalLink and getCausalChain see stored episodes', async () => {
      const { ctx, data } = await reopen(backend, async (c) => {
        const em = c.agentMemory().episodicMemory;
        const a = await em.createEpisode('cause');
        const b = await em.createEpisode('effect');
        return [a.name, b.name] as const;
      });
      const em = ctx.agentMemory().episodicMemory;
      await expect(em.addCausalLink(data[0], data[1])).resolves.toBeUndefined();
      expect((await em.getCausalChain(data[0], 'causes')).map((e) => e.name)).toContain(data[1]);
    });

    it('EpisodicMemoryManager.getCausalChain reads a stored causal link', async () => {
      const { ctx, data } = await reopen(backend, async (c) => {
        const em = c.agentMemory().episodicMemory;
        const a = await em.createEpisode('cause');
        const b = await em.createEpisode('effect');
        await em.addCausalLink(a.name, b.name);
        return [a.name, b.name] as const;
      });
      const chain = await ctx.agentMemory().episodicMemory.getCausalChain(data[0], 'causes');
      expect(chain.map((e) => e.name)).toContain(data[1]);
    });

    it('FailureManager.record accepts a stored blamed entity', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.entityManager.createEntities([{ name: 'widget', entityType: 'component', observations: [] }]);
      });
      const rec = await ctx.failureManager.record({ ...failureInput, blamedComponent: { kind: 'entity', id: 'widget' } });
      expect(rec.blamedComponent).toEqual({ kind: 'entity', id: 'widget' });
    });

    it('FailureManager.markResolved finds a stored failure', async () => {
      const { ctx, data } = await reopen(backend, async (c) => (await c.failureManager.record(failureInput)).id);
      expect(await ctx.failureManager.markResolved(data)).not.toBe('not-found');
    });

    it('DecayEngine.reinforceMemory finds a stored memory', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.agentMemory().multiAgentManager.createAgentMemory('default', { name: 'm1', observations: ['x'] });
      });
      await expect(ctx.agentMemory().decayEngine.reinforceMemory('m1')).resolves.toBeUndefined();
    });

    it('MultiAgentMemoryManager.setMemoryVisibility finds a stored memory', async () => {
      const { ctx } = await reopen(backend, async (c) => {
        await c.agentMemory().multiAgentManager.createAgentMemory('default', { name: 'm1', observations: ['x'] });
      });
      const updated = await ctx.agentMemory().multiAgentManager.setMemoryVisibility('m1', 'default', 'public');
      expect(updated?.visibility).toBe('public');
    });

    it('ProspectiveMemoryManager.cancel finds a stored intention', async () => {
      const { ctx, data } = await reopen(backend, async (c) =>
        (await c.prospectiveMemory.scheduleAt('remind', new Date(Date.now() + 3_600_000))).name);
      expect(await ctx.prospectiveMemory.cancel(data)).toBe('cancelled');
    });

    it('AccessTracker.recordAccess persists the count of a stored memory', async () => {
      const path = pathFor(backend);
      const first = openContext(backend, path);
      await first.agentMemory().multiAgentManager.createAgentMemory('default', { name: 'm1', observations: ['x'] });
      first.close();
      open.splice(open.indexOf(first), 1);
      const second = openContext(backend, path);
      await second.agentMemory().accessTracker.recordAccess('m1');
      second.close();
      open.splice(open.indexOf(second), 1);
      const third = openContext(backend, path);
      await third.storage.ensureLoaded();
      expect((third.storage.getEntityByName('m1') as { accessCount?: number }).accessCount).toBe(1);
    });
  });
}
