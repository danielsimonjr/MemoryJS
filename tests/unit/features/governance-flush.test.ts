import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';

// A governed write sends its audit without waiting; flushAudits waits until every append has settled.
describe('ManagerContext.flushAudits', () => {
  it('settles after every pending audit append, so the audit folder can go away next', async () => {
    const saved = process.env.MEMORY_GOVERNANCE_ENABLED;
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'memoryjs-flush-'));
    try {
      const ctx = new ManagerContext(path.join(dir, 'm.jsonl'));
      await ctx.entityManager.createEntities(Array.from({ length: 20 }, (_, i) => ({ name: `e${i}`, entityType: 'note', observations: [] })));
      await ctx.flushAudits();
      const lines = fs.readFileSync(path.join(dir, 'm-audit.jsonl'), 'utf8').trim().split('\n');
      expect(lines).toHaveLength(20);
      // A context that never built its governance manager has nothing to wait for.
      await expect(new ManagerContext(path.join(dir, 'other.jsonl')).flushAudits()).resolves.toBeUndefined();
      await ctx.closeAsync();
    } finally {
      if (saved === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
      else process.env.MEMORY_GOVERNANCE_ENABLED = saved;
      fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
    }
  });
});
