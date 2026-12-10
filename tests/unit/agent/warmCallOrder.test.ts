/**
 * On a storage that has loaded, a manager call adds no microtask turn for the load: its first
 * storage write starts in the same synchronous run as the call.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

describe('warm call order on a real GraphStorage', () => {
  it('recordAccess counts the access before the first await', async () => {
    const ctx = new ManagerContext({ storagePath: makeTempJsonlPath(), storageType: 'jsonl' });
    const agent = ctx.agentMemory();
    await agent.multiAgentManager.createAgentMemory('default', { name: 'm1', observations: ['x'] });
    const pending = agent.accessTracker.recordAccess('m1');
    expect(agent.accessTracker.getAccessStats('m1').totalAccesses).toBe(1);
    await pending;
  });

  it('startSession starts its storage write in the same synchronous run as the call', async () => {
    const ctx = new ManagerContext({ storagePath: makeTempJsonlPath(), storageType: 'jsonl' });
    await ctx.storage.ensureLoaded();
    const spy = vi.spyOn(ctx.storage, 'appendEntity');
    const pending = ctx.agentMemory().sessionManager.startSession({ sessionId: 's1' });
    expect(spy).toHaveBeenCalledTimes(1);
    await pending;
  });
});
