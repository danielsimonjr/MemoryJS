import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity } from '../../../src/types/index.js';

// The VisibilityResolver access limits (`allowedRoles`, `visibleFrom`, `visibleUntil`) survive a reload on both
// backends, so a restricted memory does not become visible after a restart. `freshnessScore` is computed on read and
// an update does not store it.
describe.each(['jsonl', 'sqlite'] as const)('visibility access limits persist (%s)', (storageType) => {
  let tmpDir: string;
  let counter = 0;
  const file = (): string => path.join(tmpDir, `v-${counter++}.${storageType === 'sqlite' ? 'db' : 'jsonl'}`);
  const open = (p: string): ManagerContext => new ManagerContext({ storagePath: p, storageType });

  beforeAll(() => { tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-visibility-')); });
  afterAll(() => { fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 }); });

  const limits = { allowedRoles: ['reviewer'], visibleFrom: '2026-01-01T00:00:00.000Z', visibleUntil: '2026-12-31T00:00:00.000Z' };

  it('keeps the limits of a created entity after a reload', async () => {
    const p = file();
    const ctx = open(p);
    await ctx.storage.appendEntity({ name: 'm', entityType: 'memory', observations: [], ...limits } as Entity);
    await ctx.storage.close?.();
    const second = open(p);
    const reloaded = (await second.storage.loadGraph()).entities[0] as unknown as Record<string, unknown>;
    await second.storage.close?.();
    expect(reloaded).toMatchObject(limits);
  });

  it('keeps limits set by updateEntity after a reload, and does not store freshnessScore', async () => {
    const p = file();
    const ctx = open(p);
    await ctx.entityManager.createEntities([{ name: 'm', entityType: 'memory', observations: [] } as Entity]);
    await ctx.entityManager.updateEntity('m', { ...limits, freshnessScore: 0.5 } as Partial<Entity>);
    await ctx.storage.close?.();
    const second = open(p);
    const reloaded = (await second.storage.loadGraph()).entities[0] as unknown as Record<string, unknown>;
    await second.storage.close?.();
    expect(reloaded).toMatchObject(limits);
    expect(reloaded.freshnessScore).toBeUndefined();
  });
});
