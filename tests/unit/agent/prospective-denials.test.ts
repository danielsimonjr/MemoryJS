import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';

// A sweep of prospective memory skips an intention that the policy protects, goes on, and reports it.
describe.each(['jsonl', 'sqlite'] as const)('ProspectiveMemoryManager sweeps under a denying policy on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({
      storagePath: path.join(tmpDir, `p-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`), storageType: backend,
    });
    contexts.push(ctx);
    return ctx;
  };
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-prospective-deny-${backend}-`));
  });
  afterAll(async () => {
    // The governance audit appends after the write returns; wait for it before the storage closes and the folder goes.
    for (const ctx of contexts) await ctx.flushAudits();
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });
  beforeEach(() => {
    savedFlag = process.env.MEMORY_GOVERNANCE_ENABLED;
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
  });
  afterEach(() => {
    if (savedFlag === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
    else process.env.MEMORY_GOVERNANCE_ENABLED = savedFlag;
  });

  it('tick fires the allowed intentions, skips the protected one and reports it', async () => {
    const ctx = fresh();
    const pm = ctx.prospectiveMemory;
    const soon = new Date(Date.now() + 60_000);
    const protectedOne = await pm.scheduleAt('protected', soon);
    const free = await pm.scheduleAt('free', soon);
    ctx.governanceManager.setPolicy({ canUpdate: e => e.name !== protectedOne.name });

    const later = new Date(Date.now() + 120_000);
    const fired = await pm.tick(later);
    expect(fired.map(f => f.entity.name)).toEqual([free.name]);
    expect(pm.lastDeniedByPolicy).toEqual([protectedOne.name]);
    // The next tick tries the protected intention once more, and only once.
    await pm.tick(later);
    expect(pm.lastDeniedByPolicy).toEqual([protectedOne.name]);
  });

  it('a sweep with many protected intentions keeps a bounded list and the full count', async () => {
    const ctx = fresh();
    const pm = ctx.prospectiveMemory;
    const one = await pm.scheduleAt('protected', new Date(Date.now() + 60_000));
    await ctx.storage.saveGraph({
      entities: Array.from({ length: 150 }, (_, i) => ({ ...structuredClone(one), name: `${one.name}-${i}` })) as never,
      relations: [],
    });
    ctx.governanceManager.setPolicy({ canUpdate: () => false });
    await pm.tick(new Date(Date.now() + 120_000));
    expect(pm.lastDeniedCount).toBe(150);
    expect(pm.lastDeniedByPolicy).toHaveLength(100);
  });

  it('expireOverdue expires the allowed intentions, skips the protected one and reports it', async () => {
    const ctx = fresh();
    const pm = ctx.prospectiveMemory;
    const protectedOne = await pm.scheduleOnEvent('protected', { text: 'never' } as never);
    await pm.scheduleOnEvent('free', { text: 'never' } as never);
    ctx.governanceManager.setPolicy({ canUpdate: e => e.name !== protectedOne.name });

    // The default expiry is 168 hours after the schedule.
    expect(await pm.expireOverdue(new Date(Date.now() + 200 * 3600_000))).toBe(1);
    expect(pm.lastDeniedByPolicy).toEqual([protectedOne.name]);
  });
});
