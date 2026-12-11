/**
 * WorkThreadManager claim, then complete, on a fresh context over a stored thread, on each backend.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const saved = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
const open: ManagerContext[] = [];
afterEach(async () => {
  for (const ctx of open.splice(0)) await ctx.closeAsync();
  if (saved === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
  else process.env.MEMORY_STORAGE_SEGMENT_COUNT = saved;
  cleanupTempDirs();
});

for (const backend of ['jsonl', 'sqlite', 'segments'] as const) {
  describe(`WorkThreadManager on a fresh context [${backend}]`, () => {
    it('claim, then complete, finish a stored thread', async () => {
      if (backend === 'segments') process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2';
      const path = backend === 'sqlite' ? makeTempSqlitePath() : makeTempJsonlPath();
      const storageType = backend === 'sqlite' ? 'sqlite' : 'jsonl';
      const first = new ManagerContext({ storagePath: path, storageType });
      const thread = await first.agentMemory().workThreadManager.create('task');
      await first.closeAsync();
      const ctx = new ManagerContext({ storagePath: path, storageType });
      open.push(ctx);
      const manager = ctx.agentMemory().workThreadManager;
      expect((await manager.claim(thread.id, 'agent_1')).status).toBe('active');
      expect((await manager.complete(thread.id)).status).toBe('done');
    });
  });
}
