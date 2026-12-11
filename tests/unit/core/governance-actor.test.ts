import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { GovernanceWriteContext } from '../../../src/features/GovernanceManager.js';
import { asSystemWriter, withGovernanceActor } from '../../../src/core/governedStorage.js';
import { ValidationError } from '../../../src/utils/errors.js';
import type { Entity } from '../../../src/types/index.js';

// The caller actor of a governed write: carried per async call, never taken for a system writer.
describe('governed write gate: caller actor integrity', () => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
    contexts.push(ctx);
    return ctx;
  };
  const entity = (name: string): Entity => ({ name, entityType: 'note', observations: [] });
  const tick = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-agent-gov-actor-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.closeAsync();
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

  /** A context whose policy allows everything and records the actor id of each create, by entity name. */
  function recording(): { ctx: ManagerContext; seen: Map<string, string | undefined> } {
    const ctx = fresh();
    const seen = new Map<string, string | undefined>();
    ctx.governanceManager.setPolicy({ canCreate: (e, c) => { seen.set(e.name, c?.actor?.id); return true; } });
    return { ctx, seen };
  }

  it('a governed write refuses a caller identity with the system-writer prefix', async () => {
    const ctx = fresh();
    const seen: GovernanceWriteContext[] = [];
    ctx.governanceManager.setPolicy({ canCreate: (_e, c) => { seen.push(c ?? {}); return true; } });
    await expect(ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'spoofed', { agentId: 'system:DecayEngine' }))
      .rejects.toBeInstanceOf(ValidationError);
    expect(seen).toEqual([]);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('without governance a caller id with the system-writer prefix is accepted as before', async () => {
    delete process.env.MEMORY_GOVERNANCE_ENABLED;
    const ctx = fresh();
    await ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'plain', { agentId: 'system:legacy' });
    expect((await ctx.storage.loadGraph()).entities).toHaveLength(1);
  });

  it('two interleaved calls each pass their own actor', async () => {
    const { ctx, seen } = recording();
    const storage = ctx.governedStorage;
    await Promise.all([
      withGovernanceActor('agent-a', async () => { await tick(20); await storage.appendEntity(entity('from-a')); }),
      withGovernanceActor('agent-b', async () => { await tick(5); await storage.appendEntity(entity('from-b')); }),
    ]);
    expect(seen.get('from-a')).toBe('agent-a');
    expect(seen.get('from-b')).toBe('agent-b');
  });

  it('a rejected call leaves no actor behind, and a nested call uses the inner actor', async () => {
    const { ctx, seen } = recording();
    const storage = ctx.governedStorage;
    await expect(withGovernanceActor('agent-a', async () => { await tick(1); throw new Error('boom'); })).rejects.toThrow('boom');
    await storage.appendEntity(entity('after'));
    expect(seen.get('after')).toBeUndefined();
    await withGovernanceActor('outer', () => withGovernanceActor('inner', () => storage.appendEntity(entity('nested'))));
    expect(seen.get('nested')).toBe('inner');
  });

  it('a system writer inside a caller scope writes as the system writer', async () => {
    const { ctx, seen } = recording();
    const system = asSystemWriter(ctx.governedStorage, 'DecayEngine');
    await withGovernanceActor('agent-a', () => system.appendEntity(entity('maintenance')));
    expect(seen.get('maintenance')).toBe('system:DecayEngine');
  });
});
