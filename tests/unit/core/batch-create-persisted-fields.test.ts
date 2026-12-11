import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';
import { OPTIONAL_PERSISTED_ENTITY_FIELDS } from '../../../src/core/persistedEntityFields.js';
import { CreateEntitySchema } from '../../../src/utils/schemas.js';
import type { Entity } from '../../../src/types/index.js';

// The create schema accepts every field that the storage backends persist, so a create in `ctx.batch()`, in a
// transaction or through `createEntities` can write each stored field that a reader of the graph can see.
describe('the create schema and the persisted entity fields', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));

  // An agent, session and artifact entity with a value of the stored type for each extension field.
  const stored = {
    memoryType: 'episodic', sessionId: 's-1', conversationId: 'c-1', taskId: 't-1',
    expiresAt: '2026-01-02T03:04:05.000Z', isWorkingMemory: true, promotedAt: '2026-01-02T03:04:05.000Z',
    promotedFrom: 's-0', markedForPromotion: false, lastAccessedAt: '2026-01-02T03:04:05.000Z',
    accessPattern: 'frequent', decayRate: 0.1, startedAt: '2026-01-02T03:04:05.000Z',
    endedAt: '2026-01-02T03:04:06.000Z', status: 'completed', goalDescription: 'g', taskType: 'k', userIntent: 'u',
    memoryCount: 3, consolidatedCount: 1, previousSessionId: 's-0', relatedSessionIds: ['s-2'],
    outcome: 'success', failureCauses: ['x'], artifactType: 'code', toolName: 'tool', shortId: 'a1',
    decisionRecord: { id: 'd' }, exclusionRule: { id: 'x' }, projectContextRecord: { id: 'p' },
    toolAffordanceRecord: { id: 'ta' }, prospectiveRecord: { id: 'pr' }, failureRecord: { id: 'f' },
  };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-fields-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  it.each(OPTIONAL_PERSISTED_ENTITY_FIELDS.map(field => [field]))('the create schema lists the persisted field %s', field => {
    expect(Object.keys(CreateEntitySchema.shape)).toContain(field);
  });

  it('ctx.batch creates an entity with every stored extension field and keeps the values', async () => {
    const ctx = fresh();
    const result = await ctx.batch(b => {
      b.createEntity({ name: 'agent-memory', entityType: 'memory', observations: ['o'], ...stored } as unknown as Omit<Entity, 'createdAt' | 'lastModified'>);
    });
    expect(result.error).toBeUndefined();
    expect(result.success).toBe(true);
    const saved = (await ctx.storage.loadGraph()).entities.find(e => e.name === 'agent-memory');
    expect(saved).toMatchObject(stored);
  });

  it('a transaction creates an entity with every stored extension field', async () => {
    const ctx = fresh();
    const tm = new TransactionManager(ctx.storage);
    tm.begin();
    tm.createEntity({ name: 'agent-memory', entityType: 'memory', observations: ['o'], ...stored } as unknown as Omit<Entity, 'createdAt' | 'lastModified'>);
    const result = await tm.commit();
    expect(result.error).toBeUndefined();
    expect(result.success).toBe(true);
  });

  it('createEntities creates an entity with every stored extension field', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([{ name: 'agent-memory', entityType: 'memory', observations: ['o'], ...stored } as unknown as Entity]);
    expect((await ctx.storage.loadGraph()).entities[0]).toMatchObject(stored);
  });

  it('a graph that the real agent managers write exports to JSON and imports back without an error', async () => {
    const source = fresh();
    const agent = source.agentMemory();
    const session = await agent.startSession({ goalDescription: 'g' });
    const memory = await agent.addWorkingMemory({ sessionId: session.name, content: 'a fact to keep', importance: 8, taskId: 't-1' });
    await agent.promoteMemory(memory.name, 'semantic');
    await source.artifactManager.createArtifact({ content: 'out', toolName: 'tool', artifactType: 'code', sessionId: session.name });
    await agent.endSession(session.name);
    const graph = await source.storage.loadGraph();
    const target = fresh();
    const result = await target.ioManager.importGraph('json', source.ioManager.exportGraph(graph, 'json'));
    expect(result.errors).toEqual([]);
    expect(result.entitiesAdded).toBe(graph.entities.length);
  });

  it('the create schema refuses a stored field of the wrong type', () => {
    expect(CreateEntitySchema.safeParse({ name: 'n', entityType: 't', observations: [], sessionId: 5 }).success).toBe(false);
    expect(CreateEntitySchema.safeParse({ name: 'n', entityType: 't', observations: [], relatedSessionIds: 's' }).success).toBe(false);
  });
});
