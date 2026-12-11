/**
 * Storages whose sync index read cannot load the file: segment mode (`MEMORY_STORAGE_SEGMENT_COUNT=2`)
 * and mmap mode (`MEMORY_USE_MMAP=true` with a threshold below the file size).
 *
 * Public async entry points load first and see the stored records on a fresh context. Public sync
 * readers throw StorageNotLoadedError on a cold context and work after `await storage.ensureLoaded()`.
 */
import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

const ENV_KEYS = ['MEMORY_STORAGE_SEGMENT_COUNT', 'MEMORY_USE_MMAP', 'MEMORY_MMAP_THRESHOLD_BYTES'] as const;
type EnvKey = (typeof ENV_KEYS)[number];

/** The env of each lane. A key that a lane omits is unset for that lane. */
const LANES: Record<string, Partial<Record<EnvKey, string>>> = {
  'segment mode': { MEMORY_STORAGE_SEGMENT_COUNT: '2' },
  'mmap mode': { MEMORY_USE_MMAP: 'true', MEMORY_MMAP_THRESHOLD_BYTES: '1' },
};

const saved = new Map<EnvKey, string | undefined>(ENV_KEYS.map((key) => [key, process.env[key]]));
const open: ManagerContext[] = [];
afterEach(async () => {
  for (const ctx of open.splice(0)) await ctx.closeAsync();
  for (const [key, value] of saved) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  cleanupTempDirs();
});

function ctxAt(path: string): ManagerContext {
  const ctx = new ManagerContext({ storagePath: path, storageType: 'jsonl' });
  open.push(ctx);
  return ctx;
}

/** A path whose storage holds the agent memory `m1` with one observation. */
async function seeded(): Promise<string> {
  const path = makeTempJsonlPath();
  const first = ctxAt(path);
  await first.agentMemory().multiAgentManager.createAgentMemory('default', {
    name: 'm1', observations: ['likes tea'], memoryType: 'working', confidence: 0.99, confirmationCount: 9,
  });
  first.close();
  open.splice(open.indexOf(first), 1);
  return path;
}

const CASES: ReadonlyArray<[string, (ctx: ManagerContext) => Promise<unknown>]> = [
  ['EntityManager.setImportance', async (ctx) => expect((await ctx.entityManager.setImportance('m1', 7)).importance).toBe(7)],
  ['EntityManager.getVersionChain', async (ctx) => expect((await ctx.entityManager.getVersionChain('m1')).length).toBeGreaterThan(0)],
  ['ObservationManager.getObservationsFor', async (ctx) => expect(await ctx.observationManager.getObservationsFor('m1')).toEqual(['likes tea'])],
  ['FreshnessManager.refreshEntity', async (ctx) => expect((await ctx.freshnessManager.refreshEntity('m1', ctx.storage)).name).toBe('m1')],
  ['ContextWindowManager.retrieveMustInclude', async (ctx) =>
    expect((await ctx.agentMemory().contextWindowManager.retrieveMustInclude(['m1'], 1000)).entities.map((e) => e.name)).toEqual(['m1'])],
  ['ConsolidationPipeline.promoteMemories', async (ctx) =>
    expect((await ctx.agentMemory().consolidationPipeline.promoteMemories(['m1'], 'episodic')).errors).toEqual([])],
];

/** Set the env of one lane before each test of the enclosing describe. */
function applyLane(env: Partial<Record<EnvKey, string>>): void {
  beforeEach(() => {
    for (const key of ENV_KEYS) {
      const value = env[key];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
}

for (const [lane, env] of Object.entries(LANES)) {
  describe(`async entry points on a fresh context in ${lane}`, () => {
    applyLane(env);
    for (const [name, call] of CASES) {
      it(`${name} sees the stored record`, async () => {
        await call(ctxAt(await seeded()));
      });
    }
  });

  describe(`sync readers on a cold context in ${lane}`, () => {
    applyLane(env);
    it('DecisionManager.get throws StorageNotLoadedError, and works after ensureLoaded', async () => {
      const path = makeTempJsonlPath();
      const first = ctxAt(path);
      const rec = await first.decisionManager.propose({ context: 'c', decision: 'd', alternatives: [], consequences: [] });
      first.close();
      open.splice(open.indexOf(first), 1);
      const ctx = ctxAt(path);
      expect(() => ctx.decisionManager.get(rec.id)).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
      await ctx.storage.ensureLoaded();
      expect(ctx.decisionManager.get(rec.id)?.id).toBe(rec.id);
    });
  });
}
