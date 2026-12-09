/**
 * ProcedureManager.refineProcedure: a non-finite rate never reaches the stored successRate.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';
import { ProcedureManager } from '../../../src/agent/procedural/index.js';

describe('ProcedureManager non-finite success rate', () => {
  let testDir: string;
  let entityManager: EntityManager;
  let relationManager: RelationManager;

  beforeEach(async () => {
    testDir = join(tmpdir(), `proc-nan-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    const storage = new GraphStorage(join(testDir, 'memory.jsonl'));
    entityManager = new EntityManager(storage);
    relationManager = new RelationManager(storage);
  });

  afterEach(async () => {
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch {
      /* best-effort cleanup */
    }
  });

  const steps = [{ order: 1, action: 'a', parameters: {} }];

  it('maps a NaN stored rate to a finite rate after feedback', async () => {
    const manager = new ProcedureManager(entityManager, relationManager);
    const proc = await manager.addProcedure({ steps, successRate: Number.NaN, executionCount: 3 });

    const refined = await manager.refineProcedure(proc.id, { succeeded: true });

    expect(Number.isFinite(refined.successRate)).toBe(true);
    const reloaded = await manager.getProcedure(proc.id);
    expect(Number.isFinite(reloaded?.successRate)).toBe(true);
  });

  it('maps a NaN successRateAlpha to a finite rate after feedback', async () => {
    const manager = new ProcedureManager(entityManager, relationManager, { successRateAlpha: Number.NaN });
    const proc = await manager.addProcedure({ steps });

    const refined = await manager.refineProcedure(proc.id, { succeeded: true });

    expect(Number.isFinite(refined.successRate)).toBe(true);
  });

  it('maps an infinite computed rate to 0', async () => {
    const manager = new ProcedureManager(entityManager, relationManager, { successRateAlpha: Number.POSITIVE_INFINITY });
    const proc = await manager.addProcedure({ steps, successRate: 0.5, executionCount: 2 });

    const refined = await manager.refineProcedure(proc.id, { succeeded: true });

    expect(refined.successRate).toBe(0);
  });

  it('still clamps a finite overshoot to the bounds', async () => {
    const manager = new ProcedureManager(entityManager, relationManager, { successRateAlpha: 5 });
    const proc = await manager.addProcedure({ steps, successRate: 0.5, executionCount: 2 });

    const up = await manager.refineProcedure(proc.id, { succeeded: true });
    expect(up.successRate).toBe(1);
  });
});
