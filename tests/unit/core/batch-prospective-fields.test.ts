import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';

// An update in a batch or a transaction does not change the state machine of a prospective intention,
// as `EntityManager.updateEntity` does not: ProspectiveMemoryManager is its only writer.
describe('batch and transaction updates keep the prospective fields', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const future = (): Date => new Date(Date.now() + 3_600_000);
  const revive = { lifecycle: { status: 'pending', fireCount: 0 }, trigger: { kind: 'time', at: future().toISOString() },
    action: { kind: 'invoke', procedureId: 'p' }, maxFireCount: 9, cancelOnEvent: { text: 'go' }, importance: 8 };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-pros-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('ctx.batch cannot revive a cancelled intention', async () => {
    const ctx = fresh();
    const made = await ctx.prospectiveMemory.scheduleAt('x', future(), { maxFireCount: 2 });
    await ctx.prospectiveMemory.cancel(made.name);
    const before = (await ctx.storage.loadGraph()).entities[0] as unknown as Record<string, unknown>;
    await ctx.batch(b => { b.updateEntity(made.name, revive as never); });
    const after = (await ctx.storage.loadGraph()).entities[0] as unknown as Record<string, unknown>;
    expect(await ctx.prospectiveMemory.getPending()).toHaveLength(0);
    for (const key of ['lifecycle', 'trigger', 'action', 'maxFireCount', 'cancelOnEvent']) expect(after[key]).toEqual(before[key]);
    expect(after.importance).toBe(8);
  });

  it('a TransactionManager update cannot revive a cancelled intention', async () => {
    const ctx = fresh();
    const made = await ctx.prospectiveMemory.scheduleAt('x', future());
    await ctx.prospectiveMemory.cancel(made.name);
    const tm = new TransactionManager(ctx.storage);
    tm.begin();
    tm.updateEntity(made.name, revive as never);
    await tm.commit();
    expect(await ctx.prospectiveMemory.getPending()).toHaveLength(0);
  });
});
