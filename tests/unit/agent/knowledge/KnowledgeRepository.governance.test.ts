/**
 * The knowledge writes of `KnowledgeRepository.applyRevision` obey the governance hooks that the repository gets, and
 * `ctx.knowledgeRepository` gets the hooks of the context.
 */
import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { InstructionSetManager } from '../../../../src/agent/knowledge/InstructionSetManager.js';
import { KnowledgeRepository } from '../../../../src/agent/knowledge/KnowledgeRepository.js';
import { ManagerContext } from '../../../../src/core/ManagerContext.js';
import type { GovernanceAuditEvent } from '../../../../src/core/EntityManager.js';
import { withBothBackends } from '../../../helpers/tempStorage.js';
import { fakeFailures, fakeSkills, makeRevision, skillInput } from './knowledgeFixtures.js';

const noSkills = { canCreate: (e: { entityType: string }) => e.entityType !== 'skill' };

withBothBackends('KnowledgeRepository governance', (backend) => {
  it('a skill.add that canCreate refuses is rejected, writes nothing and audits nothing', async () => {
    const storage = backend.create();
    const sets = new InstructionSetManager(storage);
    const events: GovernanceAuditEvent[] = [];
    const repo = new KnowledgeRepository({
      storage, instructionSets: sets, skills: fakeSkills([]), failures: fakeFailures([]),
      governanceHooks: { ...noSkills, audit: (event) => { events.push(event); } },
    });
    await repo.snapshot();
    const before = (await storage.loadGraph()).entities.map((e) => e.name);
    const result = await repo.applyRevision(makeRevision('r', 'K-0', [{ op: 'skill.add', skill: skillInput('fresh') }]), {
      expectedSnapshotId: 'K-0',
    });
    expect(result.status).toBe('rejected');
    expect((result as { reason: string }).reason).toContain('Governance policy blocked creation');
    expect((await storage.loadGraph()).entities.map((e) => e.name)).toEqual(before);
    expect(events.filter((e) => e.operation === 'create' && e.entityName !== 'K-0')).toEqual([]);
  });
});

describe('ctx.knowledgeRepository with governance enabled', () => {
  let tmpDir: string;
  let saved: string | undefined;
  beforeAll(() => { tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-knowledge-gov-')); });
  afterAll(() => { fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 }); });
  beforeEach(() => { saved = process.env.MEMORY_GOVERNANCE_ENABLED; });
  afterEach(() => {
    if (saved === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
    else process.env.MEMORY_GOVERNANCE_ENABLED = saved;
  });

  it('applies the policy of the context to the writes of applyRevision', async () => {
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
    const ctx = new ManagerContext(path.join(tmpDir, 'k.jsonl'));
    ctx.governanceManager.setPolicy(noSkills);
    const repo = ctx.knowledgeRepository;
    await repo.snapshot();
    const result = await repo.applyRevision(makeRevision('r', 'K-0', [{ op: 'skill.add', skill: skillInput('fresh') }]), {
      expectedSnapshotId: 'K-0',
    });
    expect(result.status).toBe('rejected');
    expect((await ctx.storage.loadGraph()).entities.some((e) => e.entityType === 'skill')).toBe(false);
    await ctx.closeAsync();
  });
});
