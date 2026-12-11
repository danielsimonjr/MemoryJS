import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager, BatchTransaction } from '../../../src/core/TransactionManager.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import { ValidationError } from '../../../src/utils/errors.js';
import type { Entity } from '../../../src/types/index.js';

// A create in `ctx.batch()` or in a transaction obeys the checks that `EntityManager.createEntities` applies besides
// the schema: the reserved `profile-` and `diary-` names, and the governance policy `canCreate`.
describe('batch and transaction creates: reserved names and governance', () => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
    contexts.push(ctx);
    return ctx;
  };
  const entity = (name: string, entityType: string): Omit<Entity, 'createdAt' | 'lastModified'> => ({ name, entityType, observations: [] });

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-gov-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.closeAsync();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  describe('the reserved profile- and diary- names', () => {
    const reserved: Array<[string, string, string]> = [
      ['a profile- name with another type', 'profile-x', 'reserved for the profile system'],
      ['a diary- name with another type', 'diary-x', 'reserved for the diary system'],
    ];

    it.each(reserved)('createEntities refuses %s (the reference)', async (_label, name) => {
      const error = await fresh().entityManager.createEntities([entity(name, 'note') as Entity]).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(ValidationError);
    });

    it.each(reserved)('ctx.batch refuses %s and stores nothing', async (_label, name, reason) => {
      const ctx = fresh();
      const result = await ctx.batch(b => { b.createEntity(entity(name, 'note')); });
      expect(result.success).toBe(false);
      expect(result.failedOperationIndex).toBe(0);
      expect(result.error).toContain(reason);
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it.each(reserved)('a transaction refuses %s and stores nothing', async (_label, name, reason) => {
      const ctx = fresh();
      const tm = new TransactionManager(ctx.storage);
      tm.begin();
      tm.createEntity(entity(name, 'note'));
      const result = await tm.commit();
      expect(result.success).toBe(false);
      expect(result.error).toContain(reason);
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it('ctx.batch creates a profile- and a diary- entity of the matching type', async () => {
      const ctx = fresh();
      const result = await ctx.batch(b => {
        b.createEntity(entity('profile-x', 'profile'));
        b.createEntity(entity('diary-x', 'diary'));
        b.createEntity(entity('profile', 'note'));
      });
      expect(result.success).toBe(true);
      expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual(['profile-x', 'diary-x', 'profile']);
    });
  });

  describe('the governance policy canCreate', () => {
    let saved: string | undefined;
    beforeEach(() => {
      saved = process.env.MEMORY_GOVERNANCE_ENABLED;
    });
    afterEach(() => {
      if (saved === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
      else process.env.MEMORY_GOVERNANCE_ENABLED = saved;
    });

    const governed = (): ManagerContext => {
      process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
      const ctx = fresh();
      ctx.governanceManager.setPolicy({ canCreate: e => e.entityType !== 'restricted' });
      return ctx;
    };

    it('createEntities refuses a restricted entity (the reference)', async () => {
      const ctx = governed();
      await expect(ctx.entityManager.createEntities([entity('r', 'restricted') as Entity])).rejects.toThrow(GovernanceError);
    });

    it('ctx.batch refuses a restricted entity, and the denial fails the whole batch', async () => {
      const ctx = governed();
      const result = await ctx.batch(b => {
        b.createEntity(entity('ok', 'doc'));
        b.createEntity(entity('r', 'restricted'));
      });
      expect(result.success).toBe(false);
      expect(result.failedOperationIndex).toBe(1);
      expect(result.error).toContain('Governance policy blocked creation of entity "r"');
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it('ctx.batch creates an entity that the policy allows', async () => {
      const ctx = governed();
      const result = await ctx.batch(b => { b.createEntity(entity('ok', 'doc')); });
      expect(result.success).toBe(true);
      expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual(['ok']);
    });

    it('ctx.batch checks no policy while governance is off', async () => {
      delete process.env.MEMORY_GOVERNANCE_ENABLED;
      const ctx = fresh();
      ctx.governanceManager.setPolicy({ canCreate: () => false });
      const result = await ctx.batch(b => { b.createEntity(entity('r', 'restricted')); });
      expect(result.success).toBe(true);
    });

    it('a transaction and a BatchTransaction check the hooks that setGovernanceHooks gives them', async () => {
      const hooks = { canCreate: (e: Entity) => e.entityType !== 'restricted' };
      const ctx = fresh();
      const tm = new TransactionManager(ctx.storage);
      tm.setGovernanceHooks(hooks);
      tm.begin();
      tm.createEntity(entity('r', 'restricted'));
      const committed = await tm.commit();
      expect(committed.success).toBe(false);
      expect(committed.error).toContain('Governance policy blocked creation of entity "r"');

      const batch = new BatchTransaction(ctx.storage);
      batch.setGovernanceHooks(hooks);
      batch.createEntity(entity('r', 'restricted'));
      const executed = await batch.execute();
      expect(executed.success).toBe(false);
      expect(executed.error).toContain('Governance policy blocked creation of entity "r"');
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it('a BatchTransaction without hooks checks no policy, as an EntityManager without hooks does', async () => {
      const batch = new GraphStorage(path.join(tmpDir, `plain-${counter++}.jsonl`)).transaction();
      batch.createEntity(entity('r', 'restricted'));
      expect((await batch.execute()).success).toBe(true);
    });
  });
});
