import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity } from '../../../src/types/index.js';

// Phases 7 and 8 of the dream cycle skip a denied entity, go on, and report the count as `deniedByPolicy`.
describe.each(['jsonl', 'sqlite'] as const)('DreamEngine phases 7 and 8 under a denying policy on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({
      storagePath: path.join(tmpDir, `d-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`), storageType: backend,
    });
    contexts.push(ctx);
    return ctx;
  };
  const only = (phase: 'patternPromotion' | 'graphHygiene') => ({
    temporalAnchoring: false, freshnessSweep: false, entropyPruning: false, consolidation: false,
    compression: false, entityEnrichment: false, patternPromotion: phase === 'patternPromotion', graphHygiene: phase === 'graphHygiene',
  });

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-dream-deny-${backend}-`));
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

  it('phase 7: a denied pattern entity is skipped and counted; the other patterns are promoted', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([
      { name: 'a', entityType: 'note', observations: [1, 2, 3].map(i => `User${i} prefers dark mode in applications`) },
      { name: 'b', entityType: 'note', observations: [4, 5, 6].map(i => `User${i} prefers dark mode in applications`) },
    ] as Entity[]);
    // The policy refuses the first pattern entity only.
    let creates = 0;
    ctx.governanceManager.setPolicy({ canCreate: e => (e.entityType === 'semantic_pattern' ? creates++ > 0 : true) });

    const result = await ctx.dreamEngine({ phases: only('patternPromotion'), minPatternOccurrences: 3 }).runDreamCycle();
    const phase = result.phases.find(p => p.name === 'patternPromotion')!;
    expect(phase.errors).toEqual([]);
    expect(creates).toBeGreaterThanOrEqual(1);
    expect(phase.metrics.deniedByPolicy).toBe(1);
    expect(phase.metrics.promoted).toBe(creates - 1);
    const stored = (await ctx.storage.loadGraph()).entities.filter(e => e.entityType === 'semantic_pattern');
    expect(stored).toHaveLength(creates - 1);
  });

  it('phase 8: a dangling relation whose endpoint the policy protects is kept and counted; the others are removed', async () => {
    const ctx = fresh();
    await ctx.storage.saveGraph({
      entities: [
        { name: 'kept', entityType: 'note', observations: [] },
        { name: 'free', entityType: 'note', observations: [] },
      ] as Entity[],
      relations: [
        { from: 'kept', to: 'ghost', relationType: 'knows' },
        { from: 'free', to: 'ghost', relationType: 'knows' },
      ],
    });
    ctx.governanceManager.setPolicy({ canUpdate: e => e.name !== 'kept' });

    const result = await ctx.dreamEngine({ phases: only('graphHygiene') }).runDreamCycle();
    const phase = result.phases.find(p => p.name === 'graphHygiene')!;
    expect(phase.errors).toEqual([]);
    expect(phase.metrics).toMatchObject({ danglingRelations: 2, removed: 1, deniedByPolicy: 1 });
    const relations = (await ctx.storage.loadGraph()).relations.map(r => r.from);
    expect(relations).toEqual(['kept']);
  });
});
