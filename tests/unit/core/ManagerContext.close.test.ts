/**
 * `ManagerContext.close()` releases the storage handle at once and then waits for the background
 * writes that sidecar files still have pending. After it resolves, no write of the context starts.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => {
  vi.unstubAllEnvs();
  cleanupTempDirs();
});

function openContext(): { ctx: ManagerContext; dir: string } {
  const dir = makeTempDir('memoryjs-ctxclose-');
  return { ctx: new ManagerContext({ storagePath: join(dir, 'memory.jsonl'), storageType: 'jsonl' }), dir };
}

describe('ManagerContext.close', () => {
  it('waits for the governance audit append that a write started', async () => {
    vi.stubEnv('MEMORY_GOVERNANCE_ENABLED', 'true');
    const { ctx, dir } = openContext();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);

    await ctx.close();

    const lines = readFileSync(join(dir, 'memory-audit.jsonl'), 'utf-8').trim().split('\n');
    expect(lines).toHaveLength(1);
    expect(JSON.parse(lines[0]!)).toMatchObject({ entityName: 'Alice', operation: 'create' });
  });

  it('waits for the ledger append that a write started', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const { ctx, dir } = openContext();
    expect(ctx.transitionLedger).not.toBeNull();
    await ctx.entityManager.createEntities([{ name: 'Alice', entityType: 'person', observations: [] }]);

    await ctx.close();

    expect(readFileSync(join(dir, 'memory.ledger.jsonl'), 'utf-8').trim().split('\n')).toHaveLength(1);
  });

  it('starts no ledger write after it resolves: a removed folder stays removed', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const { ctx, dir } = openContext();
    const ledger = ctx.transitionLedger!;

    await ctx.close();
    rmSync(dir, { recursive: true, force: true });
    ctx.storage.events!.emitEntityCreated({ name: 'Late', entityType: 'person', observations: [] });
    await ledger.flush();
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(existsSync(dir)).toBe(false);
    await expect(ledger.append({ entityId: 'Late', field: 'entity', from: null, to: null })).rejects.toThrow(/closed/);
  });

  it('is idempotent', async () => {
    const { ctx } = openContext();
    await ctx.close();
    await expect(ctx.close()).resolves.toBeUndefined();
  });
});
