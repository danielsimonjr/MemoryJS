import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { withGovernanceActor } from '../../../src/core/governedStorage.js';
import type { GovernanceWriteContext } from '../../../src/features/GovernanceManager.js';
import type { Entity } from '../../../src/types/index.js';

type Owned = Entity & { agentId?: string; visibility?: string; allowedRoles?: string[] };

// An import is a write: the policy decides each created and changed entity, with the importer as the actor.
describe('importGraph asks the policy with the importer as the actor', () => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const savedFlag = process.env.MEMORY_GOVERNANCE_ENABLED;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memoryjs-import-gov-'));
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
  });
  afterEach(() => undefined);
  afterAll(async () => {
    if (savedFlag === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
    else process.env.MEMORY_GOVERNANCE_ENABLED = savedFlag;
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  const owner = (ctx?: GovernanceWriteContext) => ctx?.actor?.id;
  async function setup() {
    const ctx = new ManagerContext({ storagePath: path.join(tmpDir, `m-${counter++}.jsonl`), storageType: 'jsonl' });
    contexts.push(ctx);
    const actors: Array<string | undefined> = [];
    ctx.governanceManager.setPolicy({
      // Only the owner changes an owned entity; a new entity may claim only the importer as its owner.
      canUpdate: (e, _u, c) => { actors.push(owner(c)); return !(e as Owned).agentId || (e as Owned).agentId === owner(c); },
      canCreate: (e, c) => { actors.push(owner(c)); return !(e as Owned).agentId || (e as Owned).agentId === owner(c); },
    });
    void ctx.entityManager;
    await ctx.storage.saveGraph({
      entities: [{ name: 'theirs', entityType: 'memory', observations: ['x'], agentId: 'owner', visibility: 'private', allowedRoles: ['a'] } as Owned],
      relations: [],
    });
    return { ctx, actors };
  }
  const file = (entity: Partial<Owned>): string => JSON.stringify({
    entities: [{ entityType: 'memory', observations: ['x'], ...entity }], relations: [],
  });
  const theirs = (ctx: ManagerContext) => ctx.storage.getEntityByName('theirs') as Owned;

  for (const strategy of ['merge', 'replace', 'skip', 'fail'] as const) {
    it(`${strategy}: an intruder cannot set or clear the access control of an owned entity`, async () => {
      const { ctx, actors } = await setup();
      const opened = file({ name: 'theirs', agentId: 'intruder', visibility: 'public', allowedRoles: [] });
      const outcome = await withGovernanceActor('intruder', () => ctx.ioManager.importGraph('json', opened, strategy))
        .then(() => 'imported', (e: Error) => e.name);
      expect(theirs(ctx).agentId).toBe('owner');
      expect(theirs(ctx).visibility).toBe('private');
      expect(theirs(ctx).allowedRoles).toEqual(['a']);
      if (strategy === 'merge' || strategy === 'replace') {
        expect(outcome).toBe('GovernanceError');
        expect(actors).toContain('intruder');
      }
    });
  }

  it('a file cannot give a new entity another owner or a system owner', async () => {
    const { ctx } = await setup();
    for (const claimed of ['owner', 'system:DecayEngine']) {
      await expect(withGovernanceActor('intruder', () =>
        ctx.ioManager.importGraph('json', file({ name: `claimed-${claimed}`, agentId: claimed })))).rejects.toThrow(/denied|governance/i);
      expect(ctx.storage.getEntityByName(`claimed-${claimed}`)).toBeUndefined();
    }
  });

  it('the owner can import a change of an owned entity', async () => {
    const { ctx, actors } = await setup();
    await withGovernanceActor('owner', () =>
      ctx.ioManager.importGraph('json', file({ name: 'theirs', agentId: 'owner', visibility: 'team' }), 'replace'));
    expect(theirs(ctx).visibility).toBe('team');
    expect(actors).toContain('owner');
  });

  it('an importer that names itself as a system writer is refused', async () => {
    const { ctx } = await setup();
    await expect(withGovernanceActor('system:ConsolidationPipeline', () =>
      ctx.ioManager.importGraph('json', file({ name: 'fresh' })))).rejects.toThrow(/reserved/);
    expect(ctx.storage.getEntityByName('fresh')).toBeUndefined();
  });

  it('a dry run writes nothing', async () => {
    const { ctx } = await setup();
    const result = await withGovernanceActor('intruder', () =>
      ctx.ioManager.importGraph('json', file({ name: 'theirs', visibility: 'public' }), 'replace', true));
    expect(theirs(ctx).visibility).toBe('private');
    // The dry run counts as the real run would: the policy denies the update, so nothing counts as updated.
    expect(result.entitiesUpdated).toBe(0);
    expect(result.errors.join(' ')).toMatch(/theirs.*denies the update/);
  });
});
