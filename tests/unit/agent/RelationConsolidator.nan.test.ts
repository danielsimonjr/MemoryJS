/**
 * RelationConsolidator.consolidate: a non-finite weight or confidence in a merged group
 * must not make the merged relation fail to persist after its members were deleted.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';
import {
  RelationConsolidator,
  type RelationConsolidatorRelationOps,
} from '../../../src/agent/RelationConsolidator.js';
import type { Relation } from '../../../src/types/types.js';

describe('RelationConsolidator non-finite weight and confidence', () => {
  let testDir: string;
  let storage: GraphStorage;
  let entityManager: EntityManager;
  let relationManager: RelationManager;

  beforeEach(async () => {
    testDir = join(tmpdir(), `relcons-nan-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    storage = new GraphStorage(join(testDir, 'memory.jsonl'));
    entityManager = new EntityManager(storage);
    relationManager = new RelationManager(storage);
    await entityManager.createEntities(
      ['Alice', 'Acme'].map((name) => ({ name, entityType: 'test', observations: [] }))
    );
    await relationManager.createRelations([
      { from: 'Alice', to: 'Acme', relationType: 'works_at' },
      { from: 'Alice', to: 'Acme', relationType: 'works-at' },
    ]);
  });

  afterEach(async () => {
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch {
      /* best-effort cleanup */
    }
  });

  /** Real manager for writes; reads report a corrupt weight and confidence on every relation. */
  function opsWithBadReads(weight: number, confidence: number): RelationConsolidatorRelationOps {
    return {
      getRelations: async (name) =>
        (await relationManager.getRelations(name)).map((r): Relation => ({ ...r, weight, confidence })),
      createRelations: (relations) => relationManager.createRelations(relations),
      deleteRelations: (relations) => relationManager.deleteRelations(relations),
    };
  }

  async function aliceRelations(): Promise<Relation[]> {
    const graph = await storage.loadGraph();
    return graph.relations.filter((r) => r.from === 'Alice' && r.to === 'Acme');
  }

  it('persists the merged relation with a finite weight and confidence when the inputs are NaN', async () => {
    const consolidator = new RelationConsolidator(opsWithBadReads(Number.NaN, Number.NaN), entityManager);

    const result = await consolidator.consolidate({ apply: true });

    expect(result.errors).toEqual([]);
    expect(result.relationsCreated).toBe(1);
    const after = await aliceRelations();
    expect(after).toHaveLength(1);
    expect(Number.isFinite(after[0].weight)).toBe(true);
    expect(Number.isFinite(after[0].confidence)).toBe(true);
  });

  it('maps an infinite weight to 0 and keeps a finite overshoot at the bound', async () => {
    const consolidator = new RelationConsolidator(
      opsWithBadReads(Number.POSITIVE_INFINITY, 7),
      entityManager
    );

    const result = await consolidator.consolidate({ apply: true });

    expect(result.errors).toEqual([]);
    const after = await aliceRelations();
    expect(after).toHaveLength(1);
    expect(after[0].weight).toBe(0);
    expect(after[0].confidence).toBe(1);
  });
});
