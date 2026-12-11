import { describe, it, expect, vi, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import type { Entity } from '../../../src/types/index.js';
import { RefConflictError } from '../../../src/utils/errors.js';

// Attacks on the governed write gate: atomic multi-write methods, and caller identities that imitate a system writer.
describe('governed write gate: atomicity and actor integrity', () => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-agent-gov-review-'));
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

  const agentEntity = (name: string, observations: string[]): Entity => ({
    name, entityType: 'memory', observations, memoryType: 'working', accessCount: 0, confidence: 0.5, confirmationCount: 0, visibility: 'private',
  } as unknown as Entity);

  it('ConsolidationPipeline.mergeMemories: a denial on a relation endpoint leaves every source entity in place', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([
      agentEntity('a', ['fact one']),
      agentEntity('b', ['fact two']),
      { name: 'third', entityType: 'note', observations: [] } as Entity,
    ]);
    await ctx.relationManager.createRelations([{ from: 'b', to: 'third', relationType: 'mentions' }]);
    ctx.governanceManager.setPolicy({ canUpdate: (e) => e.name !== 'third' });

    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations'))
      .rejects.toBeInstanceOf(GovernanceError);

    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name).sort()).toEqual(['a', 'b', 'third']);
    expect(graph.entities.find(e => e.name === 'a')?.observations).toEqual(['fact one']);
    expect(graph.entities.find(e => e.name === 'b')?.observations).toEqual(['fact two']);
    expect(graph.relations).toHaveLength(1);
  });

  it('ConsolidationPipeline.mergeMemories: a deny-delete policy leaves the survivor unchanged', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([agentEntity('a', ['fact one']), agentEntity('b', ['fact two'])]);
    ctx.governanceManager.setPolicy({ canDelete: () => false });
    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations'))
      .rejects.toBeInstanceOf(GovernanceError);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.find(e => e.name === 'a')?.observations).toEqual(['fact one']);
    expect(graph.entities.map(e => e.name).sort()).toEqual(['a', 'b']);
  });

  it('ArtifactManager.createArtifact: a ref collision under a deny-delete policy retries and leaves no orphan entity', async () => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy({ canDelete: () => false });
    const manager = ctx.artifactManager;
    const register = ctx.entityManager.registerRef.bind(ctx.entityManager);
    let calls = 0;
    vi.spyOn(ctx.entityManager, 'registerRef').mockImplementation(async (ref, name, description) => {
      if (calls++ === 0) throw new RefConflictError(ref);
      return register(ref, name, description);
    });
    const artifact = await manager.createArtifact({ content: 'x = 1', toolName: 'tool', artifactType: 'code' } as never);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name)).toEqual([artifact.name]);
  });

  it('ArtifactManager.createArtifact: a deny-create policy leaves no ref behind', async () => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy({ canCreate: () => false });
    await expect(ctx.artifactManager.createArtifact({ content: 'x', toolName: 'tool', artifactType: 'code' } as never))
      .rejects.toBeInstanceOf(GovernanceError);
    expect(await ctx.refIndex.listRefs()).toEqual([]);
  });
});
