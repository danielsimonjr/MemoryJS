import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { GovernanceWriteContext } from '../../../src/features/GovernanceManager.js';
import { withGovernanceActor } from '../../../src/core/governedStorage.js';
import { ValidationError } from '../../../src/utils/errors.js';

// A caller identity cannot imitate a system writer: a policy that trusts the system-writer prefix stays safe.
describe('governed write gate: caller actor integrity', () => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-agent-gov-actor-'));
  });
  afterAll(() => {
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

  it('withGovernanceActor refuses a caller identity with the system-writer prefix', async () => {
    await expect(withGovernanceActor('system:DecayEngine', async () => 1)).rejects.toBeInstanceOf(ValidationError);
  });

  it('a caller cannot pass as a system writer through a manager option', async () => {
    const ctx = fresh();
    const seen: GovernanceWriteContext[] = [];
    ctx.governanceManager.setPolicy({ canCreate: (_e, c) => { seen.push(c ?? {}); return true; } });
    await expect(ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'spoofed', { agentId: 'system:DecayEngine' }))
      .rejects.toBeInstanceOf(ValidationError);
    expect(seen.some(c => c.actor?.id.startsWith('system:'))).toBe(false);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });
});
