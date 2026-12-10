/**
 * Segment mode (`MEMORY_STORAGE_SEGMENT_COUNT=2`), where a sync index read cannot load the file.
 *
 * Public async entry points load first and see the stored records on a fresh context. Public sync
 * readers throw StorageNotLoadedError on a cold context and work after `await storage.ensureLoaded()`.
 */
import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

const saved = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
const open: ManagerContext[] = [];
beforeEach(() => { process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2'; });
afterEach(() => {
  for (const ctx of open.splice(0)) ctx.close();
  if (saved === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
  else process.env.MEMORY_STORAGE_SEGMENT_COUNT = saved;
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

describe('async entry points on a fresh context in segment mode', () => {
  for (const [name, call] of CASES) {
    it(`${name} sees the stored record`, async () => {
      await call(ctxAt(await seeded()));
    });
  }
});

describe('sync readers on a cold context in segment mode', () => {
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
