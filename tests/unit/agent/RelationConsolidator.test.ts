/**
 * RelationConsolidator — R3 unit tests (real GraphStorage backend).
 *
 * Covers:
 * - tier-1 spelling-variant detection + canonical merge (graph asserted)
 * - tier-1 canonical rewrite when the graph-wide spelling is absent on the pair
 * - bidirectional inverse-duplicate handling
 * - tier-2 semantic dedup with a deterministic fake embedding provider
 *   (merge semantics + threshold boundary)
 * - tier-3 LLM validation with mixed verdicts → report-only (graph untouched)
 * - no-provider tiers skip silently
 * - apply:false never mutates
 * - circuit breakers (maxGroups, maxLlmBatch)
 * - RelationConsolidationStage registration + StageResult shape
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';
import { ConsolidationPipeline } from '../../../src/agent/ConsolidationPipeline.js';
import {
  RelationConsolidator,
  RelationConsolidationStage,
  normalizeRelationType,
  relationKey,
  type RelationEmbeddingProvider,
} from '../../../src/agent/RelationConsolidator.js';
import type { Relation } from '../../../src/types/types.js';
import type { LLMProvider } from '../../../src/search/LLMQueryPlanner.js';
import type { WorkingMemoryManager } from '../../../src/agent/WorkingMemoryManager.js';
import type { DecayEngine } from '../../../src/agent/DecayEngine.js';
import type { ConsolidateOptions } from '../../../src/types/agent-memory.js';

const emptyOptions: ConsolidateOptions = {} as ConsolidateOptions;

describe('RelationConsolidator (R3)', () => {
  let testDir: string;
  let storage: GraphStorage;
  let entityManager: EntityManager;
  let relationManager: RelationManager;

  beforeEach(async () => {
    testDir = join(tmpdir(), `relcons-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    storage = new GraphStorage(join(testDir, 'memory.jsonl'));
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

  async function seedEntities(names: string[]): Promise<void> {
    await entityManager.createEntities(
      names.map((name) => ({ name, entityType: 'test', observations: [] }))
    );
  }

  async function allRelations(): Promise<Relation[]> {
    const graph = await storage.loadGraph();
    return graph.relations;
  }

  it('stores thresholds.semantic and defaults it to 0.9', () => {
    const ops = { getAllRelations: async () => [] };
    const custom = new RelationConsolidator(ops, undefined, { thresholds: { semantic: 0.5 } });
    const missing = new RelationConsolidator(ops);
    expect((custom as unknown as { semanticThreshold: number }).semanticThreshold).toBe(0.5);
    expect((missing as unknown as { semanticThreshold: number }).semanticThreshold).toBe(0.9);
  });

  // ==================== helpers under test ====================

  it('normalizeRelationType collapses case/hyphen/underscore/camelCase variants', () => {
    expect(normalizeRelationType('works_at')).toBe('works_at');
    expect(normalizeRelationType('works-at')).toBe('works_at');
    expect(normalizeRelationType('WorksAt')).toBe('works_at');
    expect(normalizeRelationType('Works At')).toBe('works_at');
    expect(normalizeRelationType('WORKS_AT')).toBe('works_at');
  });

  // ==================== Tier 1 — spelling variants ====================

  it('detects tier-1 spelling variants and merges onto the canonical (most-used) spelling', async () => {
    await seedEntities(['Alice', 'Acme', 'Carol']);
    await relationManager.createRelations([
      { from: 'Alice', to: 'Acme', relationType: 'works_at' },
      {
        from: 'Alice',
        to: 'Acme',
        relationType: 'works-at',
        properties: { confirmationCount: 2 },
      },
      {
        from: 'Alice',
        to: 'Acme',
        relationType: 'WorksAt',
        properties: { confirmationCount: 3 },
      },
      // Second graph-wide usage makes 'works_at' the most-used spelling.
      { from: 'Carol', to: 'Acme', relationType: 'works_at' },
    ]);

    const consolidator = new RelationConsolidator(relationManager, entityManager);
    const report = await consolidator.analyze();

    expect(report.relationsScanned).toBe(4);
    expect(report.exactDuplicates).toHaveLength(1);
    const group = report.exactDuplicates[0];
    expect(group.canonicalType).toBe('works_at');
    expect(group.normalizedType).toBe('works_at');
    expect(group.members).toHaveLength(3);
    expect(group.merged.relationType).toBe('works_at');
    expect(group.merged.properties?.confirmationCount).toBe(5);

    const result = await consolidator.consolidate({ apply: true });
    expect(result.applied).toBe(true);
    expect(result.relationsDeleted).toBe(3);
    expect(result.relationsCreated).toBe(1);

    // Graph asserted: exactly one Alice->Acme relation left, canonical spelling,
    // summed confirmationCount; the unrelated Carol->Acme relation is untouched.
    const after = await allRelations();
    const alice = after.filter((r) => r.from === 'Alice' && r.to === 'Acme');
    expect(alice).toHaveLength(1);
    expect(alice[0].relationType).toBe('works_at');
    expect(alice[0].properties?.confirmationCount).toBe(5);
    expect(
      after.some((r) => r.from === 'Carol' && r.to === 'Acme' && r.relationType === 'works_at')
    ).toBe(true);
    expect(after).toHaveLength(2);
  });

  it('rewrites to the graph-wide canonical spelling even when absent on the pair', async () => {
    await seedEntities(['Bob', 'Initech', 'Dana', 'Eve']);
    await relationManager.createRelations([
      // The pair only has non-canonical spellings…
      { from: 'Bob', to: 'Initech', relationType: 'works-at' },
      { from: 'Bob', to: 'Initech', relationType: 'WorksAt' },
      // …while 'works_at' dominates graph-wide (2 usages elsewhere).
      { from: 'Dana', to: 'Initech', relationType: 'works_at' },
      { from: 'Eve', to: 'Initech', relationType: 'works_at' },
    ]);

    const consolidator = new RelationConsolidator(relationManager, entityManager);
    const result = await consolidator.consolidate({ apply: true });

    expect(result.exactDuplicates).toHaveLength(1);
    expect(result.exactDuplicates[0].canonicalType).toBe('works_at');

    const bob = (await allRelations()).filter((r) => r.from === 'Bob');
    expect(bob).toHaveLength(1);
    expect(bob[0].relationType).toBe('works_at');
  });

  // ==================== Tier 1 — bidirectional inverse duplicates ====================

  it('flags and merges inverse duplicates when a relation is marked bidirectional', async () => {
    await seedEntities(['Ann', 'Ben']);
    await relationManager.createRelations([
      {
        from: 'Ann',
        to: 'Ben',
        relationType: 'married_to',
        properties: { bidirectional: true, confirmationCount: 1 },
      },
      {
        from: 'Ben',
        to: 'Ann',
        relationType: 'married_to',
        properties: { confirmationCount: 2 },
      },
    ]);

    const consolidator = new RelationConsolidator(relationManager, entityManager);
    const report = await consolidator.analyze();

    expect(report.inverseDuplicates).toHaveLength(1);
    const pair = report.inverseDuplicates[0];
    // The bidirectional-marked side survives.
    expect(pair.kept.from).toBe('Ann');
    expect(pair.dropped.from).toBe('Ben');
    expect(pair.merged.properties?.confirmationCount).toBe(3);

    const result = await consolidator.consolidate({ apply: true });
    expect(result.relationsCreated).toBe(1);

    const after = await allRelations();
    expect(after).toHaveLength(1);
    expect(after[0].from).toBe('Ann');
    expect(after[0].to).toBe('Ben');
    expect(after[0].properties?.bidirectional).toBe(true);
    expect(after[0].properties?.confirmationCount).toBe(3);
  });

  it('keeps the older relation when both directions are marked bidirectional', async () => {
    await seedEntities(['Cy', 'Di']);
    await relationManager.createRelations([
      {
        from: 'Di',
        to: 'Cy',
        relationType: 'partners_with',
        createdAt: '2024-01-01T00:00:00.000Z',
        properties: { bidirectional: true },
      },
      {
        from: 'Cy',
        to: 'Di',
        relationType: 'partners_with',
        createdAt: '2025-06-01T00:00:00.000Z',
        properties: { bidirectional: true },
      },
    ]);

    const consolidator = new RelationConsolidator(relationManager, entityManager);
    const report = await consolidator.analyze();
    expect(report.inverseDuplicates).toHaveLength(1);
    expect(report.inverseDuplicates[0].kept.from).toBe('Di');
    expect(report.inverseDuplicates[0].dropped.from).toBe('Cy');
  });

  // ==================== Tier 2 — semantic (embedding-gated) ====================

  /**
   * Deterministic fake: vectors chosen so cos(works_at, employed_by) is
   * exactly 24/25 = 0.96 (perfect-square norms → no fp noise) and both are
   * orthogonal to 'founded'.
   */
  function fakeEmbedding(): RelationEmbeddingProvider {
    return {
      async embed(text: string): Promise<number[]> {
        if (text.includes('works_at')) return [4, 3];
        if (text.includes('employed_by')) return [3, 4];
        if (text.includes('founded')) return [0, 0.001];
        return [1, 1];
      },
    };
  }

  async function seedSemanticPair(): Promise<void> {
    await seedEntities(['Fay', 'Globex']);
    await relationManager.createRelations([
      { from: 'Fay', to: 'Globex', relationType: 'works_at', confidence: 0.5 },
      {
        from: 'Fay',
        to: 'Globex',
        relationType: 'employed_by',
        confidence: 0.9,
        properties: { confirmationCount: 4 },
      },
      { from: 'Fay', to: 'Globex', relationType: 'founded', confidence: 0.99 },
    ]);
  }

  it('merges same-pair semantic duplicates, keeping the higher-confidence relation', async () => {
    await seedSemanticPair();
    const consolidator = new RelationConsolidator(relationManager, entityManager, {
      embedding: fakeEmbedding(),
      thresholds: { semantic: 0.95 },
    });

    const report = await consolidator.analyze();
    expect(report.semanticTierSkipped).toBe(false);
    expect(report.semanticDuplicates).toHaveLength(1);
    const group = report.semanticDuplicates[0];
    expect(group.kept.relationType).toBe('employed_by'); // confidence 0.9 > 0.5
    expect(group.dropped.map((r) => r.relationType)).toEqual(['works_at']);
    expect(group.similarity).toBeCloseTo(0.96, 10);
    expect(group.merged.properties?.confirmationCount).toBe(4);
    expect(group.merged.confidence).toBe(0.9);

    const result = await consolidator.consolidate({ apply: true });
    expect(result.relationsDeleted).toBe(2);
    expect(result.relationsCreated).toBe(1);

    const after = await allRelations();
    const types = after.map((r) => r.relationType).sort();
    expect(types).toEqual(['employed_by', 'founded']); // 'founded' dissimilar → untouched
  });

  it('respects the semantic threshold boundary (inclusive >=)', async () => {
    await seedSemanticPair();

    // sim (0.96) exactly at threshold → flagged (>= is inclusive).
    const atBoundary = new RelationConsolidator(relationManager, entityManager, {
      embedding: fakeEmbedding(),
      thresholds: { semantic: 0.96 },
    });
    expect((await atBoundary.analyze()).semanticDuplicates).toHaveLength(1);

    // Just above the pair's similarity → not flagged.
    const aboveBoundary = new RelationConsolidator(relationManager, entityManager, {
      embedding: fakeEmbedding(),
      thresholds: { semantic: 0.9601 },
    });
    expect((await aboveBoundary.analyze()).semanticDuplicates).toHaveLength(0);
  });

  it('compares vectors over the shorter length, and a zero vector never matches', async () => {
    await seedSemanticPair();
    const shortVectors = {
      async embed(text: string): Promise<number[]> {
        if (text.includes('works_at')) return [1, 0, 0];
        if (text.includes('employed_by')) return [1, 0];
        return [0, 1];
      },
    };
    const merged = await new RelationConsolidator(relationManager, entityManager, {
      embedding: shortVectors,
      thresholds: { semantic: 0.95 },
    }).analyze();
    expect(merged.semanticDuplicates).toHaveLength(1);

    const zeroVectors = {
      async embed(text: string): Promise<number[]> {
        if (text.includes('works_at')) return [4, 3];
        if (text.includes('employed_by')) return [0, 0];
        return [0, 1];
      },
    };
    const none = await new RelationConsolidator(relationManager, entityManager, {
      embedding: zeroVectors,
      thresholds: { semantic: 0.95 },
    }).analyze();
    expect(none.semanticDuplicates).toHaveLength(0);
  });

  // ==================== Tier 2 - exact similarity values of the cosine step ====================

  async function seedTwoRelations(): Promise<void> {
    await seedEntities(['Fay', 'Globex']);
    await relationManager.createRelations([
      { from: 'Fay', to: 'Globex', relationType: 'works_at', confidence: 0.5 },
      { from: 'Fay', to: 'Globex', relationType: 'employed_by', confidence: 0.9 },
    ]);
  }

  /** Runs tier 2 over `works_at` -> `works` and `employed_by` -> `employed`; returns the reported similarity. */
  async function similarityOf(
    works: number[],
    employed: number[],
    semantic: number,
  ): Promise<number | undefined> {
    await seedTwoRelations();
    const report = await new RelationConsolidator(relationManager, entityManager, {
      embedding: {
        async embed(text: string): Promise<number[]> {
          return text.includes('works_at') ? works : employed;
        },
      },
      thresholds: { semantic },
    }).analyze();
    return report.semanticDuplicates[0]?.similarity;
  }

  it('reports the similarity when works_at holds the longer vector', async () => {
    expect(await similarityOf([1, 2, 3], [3, 5], 0.99)).toBe(0.9970544855015815);
  });

  it('reports the similarity when employed_by holds the longer vector', async () => {
    expect(await similarityOf([3, 5], [1, 2, 3], 0.99)).toBe(0.9970544855015815);
  });

  it('matches a zero vector on employed_by at threshold 0 with similarity 0', async () => {
    expect(await similarityOf([4, 3], [0, 0], 0)).toBe(0);
  });

  it('matches a zero vector on works_at at threshold 0 with similarity 0', async () => {
    expect(await similarityOf([0, 0], [4, 3], 0)).toBe(0);
  });

  it('does not clamp a raw similarity above 1', async () => {
    // The raw cosine of this vector with itself is 1.0000000000000002.
    const v = [1.987643243273554, 1.0383844385102319, 1.0193700799808698, -0.48190593695356787];
    expect(await similarityOf(v, v, 0.95)).toBe(1.0000000000000002);
  });

  it('divides by the product of the two square roots', async () => {
    // sqrt(2) * sqrt(50) gives 0.7999999999999998; sqrt(2 * 50) would give 0.8.
    expect(await similarityOf([1, 1], [1, 7], 0.79)).toBe(0.7999999999999998);
  });

  it.each([
    ['the longer vector on works_at', [1, 2, 3], [4, 5], [
      'employed.length', 'works.length',
      'employed.0', 'works.0', 'employed.0', 'employed.0', 'works.0', 'works.0',
      'employed.1', 'works.1', 'employed.1', 'employed.1', 'works.1', 'works.1',
    ]],
    ['the longer vector on employed_by', [1, 2], [3, 4, 5], [
      'employed.length', 'works.length',
      'employed.0', 'works.0', 'employed.0', 'employed.0', 'works.0', 'works.0',
      'employed.1', 'works.1', 'employed.1', 'employed.1', 'works.1', 'works.1',
    ]],
  ])('reads the vectors in the recorded order with %s: both lengths first, then each element', async (_label, works, employed, expected) => {
    await seedTwoRelations();
    const trace: string[] = [];
    const tagged = (values: number[], tag: string): number[] =>
      new Proxy(values, {
        get(target, key) {
          if (typeof key === 'string' && key !== 'then') trace.push(`${tag}.${key}`);
          return (target as unknown as Record<string, unknown>)[key] as number;
        },
      });
    const report = await new RelationConsolidator(relationManager, entityManager, {
      embedding: {
        async embed(text: string): Promise<number[]> {
          return text.includes('works_at') ? tagged(works, 'works') : tagged(employed, 'employed');
        },
      },
      thresholds: { semantic: 0.9 },
    }).analyze();
    expect(report.semanticDuplicates).toHaveLength(1);
    expect(trace).toEqual(expected);
  });

  it('skips tier 2 silently when no embedding provider is configured', async () => {
    await seedSemanticPair();
    const consolidator = new RelationConsolidator(relationManager, entityManager);
    const report = await consolidator.analyze();
    expect(report.semanticTierSkipped).toBe(true);
    expect(report.semanticDuplicates).toHaveLength(0);
    expect(report.errors).toEqual([]);
  });

  // ==================== Tier 3 — LLM neighborhood validation ====================

  async function seedChain(): Promise<void> {
    await seedEntities(['A', 'B', 'C', 'D']);
    await relationManager.createRelations([
      { from: 'A', to: 'B', relationType: 'r1' },
      { from: 'B', to: 'C', relationType: 'r2' },
      { from: 'C', to: 'D', relationType: 'r3' },
    ]);
  }

  it('returns mixed LLM verdicts as report-only feedback; graph never mutated by tier 3', async () => {
    await seedChain();
    const newRelations: Relation[] = [
      { from: 'A', to: 'B', relationType: 'collaborates_with' },
      { from: 'B', to: 'A', relationType: 'reports_to' },
    ];
    const prompts: string[] = [];
    const llm: LLMProvider = {
      async complete(prompt: string): Promise<string> {
        prompts.push(prompt);
        return [
          'Here are my verdicts:',
          '```json',
          JSON.stringify([
            { relationKey: relationKey(newRelations[0]), verdict: 'ok', reason: 'consistent' },
            {
              relationKey: relationKey(newRelations[1]),
              verdict: 'wrong',
              reason: 'contradicts r1',
              suggestedFix: 'A -[manages]-> B',
            },
            { relationKey: 'bogus|x|y', verdict: 'nonsense', reason: 'invalid verdict' },
            'not-an-object',
          ]),
          '```',
        ].join('\n');
      },
    };

    const consolidator = new RelationConsolidator(relationManager, entityManager, { llm });
    const before = await allRelations();
    const result = await consolidator.consolidate({ apply: true, newRelations });

    expect(result.llmTierSkipped).toBe(false);
    expect(result.feedback).toBeDefined();
    expect(result.feedback!.batchSize).toBe(2);
    expect(result.feedback!.truncated).toBe(false);
    // Tolerant parse: invalid verdict value and non-object entries filtered.
    expect(result.feedback!.verdicts).toHaveLength(2);
    expect(result.feedback!.verdicts[0].verdict).toBe('ok');
    expect(result.feedback!.verdicts[1].verdict).toBe('wrong');
    expect(result.feedback!.verdicts[1].suggestedFix).toBe('A -[manages]-> B');

    // 2-hop neighborhood reaches C -[r3]-> D from endpoints {A, B}.
    expect(prompts).toHaveLength(1);
    expect(prompts[0]).toContain('C -[r3]-> D');

    // Tier 3 never mutates — no tier-1/2 findings here, so even apply:true
    // leaves the graph byte-identical.
    expect(result.relationsDeleted).toBe(0);
    expect(result.relationsCreated).toBe(0);
    expect(await allRelations()).toEqual(before);
  });

  it('skips tier 3 silently when no LLM provider or no newRelations', async () => {
    await seedChain();
    const noLlm = new RelationConsolidator(relationManager, entityManager);
    const r1 = await noLlm.analyze({
      newRelations: [{ from: 'A', to: 'B', relationType: 'x' }],
    });
    expect(r1.llmTierSkipped).toBe(true);
    expect(r1.feedback).toBeUndefined();

    const llm: LLMProvider = { complete: vi.fn(async () => '[]') };
    const withLlm = new RelationConsolidator(relationManager, entityManager, { llm });
    const r2 = await withLlm.analyze(); // no newRelations
    expect(r2.llmTierSkipped).toBe(true);
    expect(llm.complete).not.toHaveBeenCalled();
  });

  it('records an error (not a throw) when the LLM call fails', async () => {
    await seedChain();
    const llm: LLMProvider = {
      complete: vi.fn(async () => {
        throw new Error('provider down');
      }),
    };
    const consolidator = new RelationConsolidator(relationManager, entityManager, { llm });
    const report = await consolidator.analyze({
      newRelations: [{ from: 'A', to: 'B', relationType: 'x' }],
    });
    expect(report.feedback).toBeUndefined();
    expect(report.errors.some((e) => e.includes('LLM validation failed'))).toBe(true);
  });

  // ==================== apply:false never mutates ====================

  it('analyze() and consolidate() without apply never mutate the graph', async () => {
    await seedEntities(['Gia', 'Hooli']);
    await relationManager.createRelations([
      { from: 'Gia', to: 'Hooli', relationType: 'works_at' },
      { from: 'Gia', to: 'Hooli', relationType: 'works-at' },
    ]);
    const consolidator = new RelationConsolidator(relationManager, entityManager, {
      embedding: fakeEmbedding(),
    });

    const before = await allRelations();
    const report = await consolidator.analyze();
    expect(report.exactDuplicates).toHaveLength(1);

    const dryRun = await consolidator.consolidate(); // apply defaults to false
    expect(dryRun.applied).toBe(false);
    expect(dryRun.relationsDeleted).toBe(0);
    expect(dryRun.relationsCreated).toBe(0);
    expect(await allRelations()).toEqual(before);
  });

  // ==================== Circuit breakers ====================

  it('maxGroups truncates the (from, to) group scan', async () => {
    await seedEntities(['a1', 'a2', 'b1', 'b2', 'c1', 'c2']);
    await relationManager.createRelations([
      { from: 'a1', to: 'a2', relationType: 'linked_to' },
      { from: 'a1', to: 'a2', relationType: 'linked-to' },
      { from: 'b1', to: 'b2', relationType: 'linked_to' },
      { from: 'b1', to: 'b2', relationType: 'linked-to' },
      { from: 'c1', to: 'c2', relationType: 'linked_to' },
      { from: 'c1', to: 'c2', relationType: 'linked-to' },
    ]);

    const consolidator = new RelationConsolidator(relationManager, entityManager, {
      maxGroups: 2,
    });
    const report = await consolidator.analyze();
    expect(report.groupsScanned).toBe(2);
    expect(report.groupsTruncated).toBe(true);
    expect(report.exactDuplicates).toHaveLength(2);
  });

  it('maxLlmBatch clips the batch sent to the LLM tier', async () => {
    await seedChain();
    const newRelations: Relation[] = [
      { from: 'A', to: 'B', relationType: 'n1' },
      { from: 'B', to: 'C', relationType: 'n2' },
      { from: 'C', to: 'D', relationType: 'n3' },
    ];
    const prompts: string[] = [];
    const llm: LLMProvider = {
      async complete(prompt: string): Promise<string> {
        prompts.push(prompt);
        return '[]';
      },
    };
    const consolidator = new RelationConsolidator(relationManager, entityManager, {
      llm,
      maxLlmBatch: 2,
    });
    const report = await consolidator.analyze({ newRelations });
    expect(report.feedback!.batchSize).toBe(2);
    expect(report.feedback!.truncated).toBe(true);
    expect(prompts[0]).toContain(relationKey(newRelations[0]));
    expect(prompts[0]).toContain(relationKey(newRelations[1]));
    expect(prompts[0]).not.toContain(relationKey(newRelations[2]));
  });

  // ==================== No entity source ====================

  it('skips the tier-1/2 scan with an [info] diagnostic when no entity source is given', async () => {
    const consolidator = new RelationConsolidator(relationManager);
    const report = await consolidator.analyze();
    expect(report.relationsScanned).toBe(0);
    expect(report.exactDuplicates).toHaveLength(0);
    expect(report.errors.some((e) => e.startsWith('[info]'))).toBe(true);
  });

  // ==================== Apply failures never lose a group ====================

  describe('apply failures', () => {
    /** Wrap the real manager; `failCreate(n)` decides whether the n-th create (1-based) throws. */
    function flaky(
      opts: {
        failCreate?: (n: number) => boolean;
        failDelete?: (n: number) => boolean;
        /** Return [] without creating, as `createRelations` does for an existing key. */
        skipCreate?: (n: number) => boolean;
      },
      manager: RelationManager = relationManager,
    ) {
      let creates = 0;
      let deletes = 0;
      return {
        getRelations: (name: string) => manager.getRelations(name),
        createRelations: async (rels: Relation[]) => {
          creates += 1;
          if (opts.failCreate?.(creates)) throw new Error('create boom');
          if (opts.skipCreate?.(creates)) return [];
          return manager.createRelations(rels);
        },
        deleteRelations: async (rels: Relation[]) => {
          deletes += 1;
          if (opts.failDelete?.(deletes)) throw new Error('delete boom');
          return manager.deleteRelations(rels);
        },
      };
    }

    async function seedNewSurvivorGroup(): Promise<void> {
      await seedEntities(['Bob', 'Initech', 'Dana', 'Eve']);
      await relationManager.createRelations([
        { from: 'Bob', to: 'Initech', relationType: 'works-at', properties: { confirmationCount: 2 } },
        { from: 'Bob', to: 'Initech', relationType: 'WorksAt', properties: { confirmationCount: 3 } },
        { from: 'Dana', to: 'Initech', relationType: 'works_at' },
        { from: 'Eve', to: 'Initech', relationType: 'works_at' },
      ]);
    }

    async function seedSameKeySurvivorGroup(): Promise<void> {
      await seedEntities(['Alice', 'Acme', 'Carol']);
      await relationManager.createRelations([
        { from: 'Alice', to: 'Acme', relationType: 'works_at', properties: { confirmationCount: 1 } },
        { from: 'Alice', to: 'Acme', relationType: 'works-at', properties: { confirmationCount: 2 } },
        { from: 'Carol', to: 'Acme', relationType: 'works_at' },
      ]);
    }

    const keys = (rels: Relation[]): string[] => rels.map(relationKey).sort();

    it('keeps every member when the survivor create fails (new survivor key)', async () => {
      await seedNewSurvivorGroup();
      const before = keys(await allRelations());
      const consolidator = new RelationConsolidator(
        flaky({ failCreate: () => true }),
        entityManager
      );

      const result = await consolidator.consolidate({ apply: true });

      expect(result.errors).toContain(
        'RelationConsolidator: merge failed for Bob|works_at|Initech: create boom'
      );
      expect(result.relationsDeleted).toBe(0);
      expect(result.relationsCreated).toBe(0);
      expect(keys(await allRelations())).toEqual(before);
    });

    it('keeps every member when the survivor create fails (survivor key equals a member)', async () => {
      await seedSameKeySurvivorGroup();
      const before = await allRelations();
      const consolidator = new RelationConsolidator(
        flaky({ failCreate: (n) => n === 1 }),
        entityManager
      );

      const result = await consolidator.consolidate({ apply: true });

      expect(result.errors).toContain(
        'RelationConsolidator: merge failed for Alice|works_at|Acme: create boom'
      );
      expect(result.relationsDeleted).toBe(0);
      expect(result.relationsCreated).toBe(0);
      const after = await allRelations();
      expect(keys(after)).toEqual(keys(before));
      const survivor = after.find((r) => relationKey(r) === 'Alice|works_at|Acme');
      expect(survivor?.properties?.confirmationCount).toBe(1);
    });

    it('restores a replaced member with all its fields, metadata and lastModified included', async () => {
      await seedEntities(['Alice', 'Acme', 'Carol']);
      await relationManager.createRelations([
        { from: 'Carol', to: 'Acme', relationType: 'works_at' },
        {
          from: 'Alice',
          to: 'Acme',
          relationType: 'works_at',
          lastModified: '2020-01-01T00:00:00.000Z',
          metadata: { source: 'hr', note: 'kept' },
          properties: { confirmationCount: 1 },
        },
        { from: 'Alice', to: 'Acme', relationType: 'works-at' },
      ]);
      const original = (await allRelations()).find((r) => relationKey(r) === 'Alice|works_at|Acme');
      expect(original?.metadata).toEqual({ source: 'hr', note: 'kept' });
      expect(original?.lastModified).toBe('2020-01-01T00:00:00.000Z');
      const consolidator = new RelationConsolidator(flaky({ failCreate: (n) => n === 1 }), entityManager);

      await consolidator.consolidate({ apply: true });

      const restored = (await allRelations()).find((r) => relationKey(r) === 'Alice|works_at|Acme');
      expect(restored).toEqual(original);
    });

    it('does not count or delete after a create that returned nothing (new survivor key)', async () => {
      await seedNewSurvivorGroup();
      const before = keys(await allRelations());
      const consolidator = new RelationConsolidator(flaky({ skipCreate: () => true }), entityManager);

      const result = await consolidator.consolidate({ apply: true });

      expect(result.errors.some((e) => e.includes('Bob|works_at|Initech') && e.includes('not created'))).toBe(true);
      expect(result.relationsCreated).toBe(0);
      expect(result.relationsDeleted).toBe(0);
      expect(keys(await allRelations())).toEqual(before);
    });

    it('reports a replaced member that the restore did not bring back', async () => {
      await seedSameKeySurvivorGroup();
      const consolidator = new RelationConsolidator(flaky({ skipCreate: () => true }), entityManager);

      const result = await consolidator.consolidate({ apply: true });

      expect(result.relationsCreated).toBe(0);
      expect(result.errors.some((e) => e.includes('restore') && e.includes('Alice|works_at|Acme'))).toBe(true);
      expect(result.relationsDeleted).toBe(1);
      expect(keys(await allRelations())).toContain('Alice|works-at|Acme');
    });

    it('names the lost relation when the restore also fails', async () => {
      await seedSameKeySurvivorGroup();
      const consolidator = new RelationConsolidator(
        flaky({ failCreate: () => true }),
        entityManager
      );

      const result = await consolidator.consolidate({ apply: true });

      expect(
        result.errors.some(
          (e) => e.includes('restore failed') && e.includes('Alice|works_at|Acme')
        )
      ).toBe(true);
      // The redundant member was never touched.
      expect(keys(await allRelations())).toContain('Alice|works-at|Acme');
    });

    it('keeps the redundant members when their delete fails after the survivor exists', async () => {
      await seedNewSurvivorGroup();
      const consolidator = new RelationConsolidator(
        flaky({ failDelete: () => true }),
        entityManager
      );

      const result = await consolidator.consolidate({ apply: true });

      expect(result.errors.some((e) => e.includes('delete boom'))).toBe(true);
      expect(result.relationsCreated).toBe(1);
      expect(result.relationsDeleted).toBe(0);
      const after = keys(await allRelations());
      expect(after).toContain('Bob|works_at|Initech');
      expect(after).toContain('Bob|works-at|Initech');
      expect(after).toContain('Bob|WorksAt|Initech');
    });

    // The writers add the on-disk `type: 'relation'` key to a relation, and a loaded relation keeps it.
    // `CreateRelationSchema` is strict, so a restore that copies a loaded relation as it is fails.
    describe.each([
      ['single file', undefined],
      ['4 segments', '4'],
    ])('a relation loaded from a file that a new storage reopened (%s)', (_label, segments) => {
      let savedSegments: string | undefined;
      let file: string;

      beforeEach(() => {
        savedSegments = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
        if (segments === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
        else process.env.MEMORY_STORAGE_SEGMENT_COUNT = segments;
        file = join(testDir, 'reopened.jsonl');
      });

      afterEach(() => {
        if (savedSegments === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
        else process.env.MEMORY_STORAGE_SEGMENT_COUNT = savedSegments;
      });

      const open = () => {
        const opened = new GraphStorage(file);
        return { storage: opened, entities: new EntityManager(opened), relations: new RelationManager(opened) };
      };

      /** The declared `Relation` fields, each present only when defined. */
      const declared = (r: Relation): Relation => {
        const out: Relation = { from: r.from, to: r.to, relationType: r.relationType };
        for (const key of ['createdAt', 'lastModified', 'weight', 'confidence', 'properties', 'metadata'] as const) {
          if (r[key] !== undefined) (out as unknown as Record<string, unknown>)[key] = r[key];
        }
        return out;
      };

      /** Write the group with the real writers, then open the file again with a new storage. */
      async function writeThenReopen() {
        const writer = open();
        await writer.entities.createEntities(
          ['Alice', 'Acme', 'Carol'].map((name) => ({ name, entityType: 'test', observations: [] })),
        );
        await writer.relations.createRelations([
          { from: 'Carol', to: 'Acme', relationType: 'works_at' },
          {
            from: 'Alice',
            to: 'Acme',
            relationType: 'works_at',
            createdAt: '2019-05-05T00:00:00.000Z',
            lastModified: '2020-01-01T00:00:00.000Z',
            weight: 0.4,
            confidence: 0.9,
            properties: { confirmationCount: 1, validFrom: '2019-01-01' },
            metadata: { source: 'hr', note: 'kept' },
          },
          { from: 'Alice', to: 'Acme', relationType: 'works-at' },
        ]);
        const reader = open();
        const original = (await reader.storage.loadGraph()).relations.find((r) => relationKey(r) === 'Alice|works_at|Acme');
        expect(original).toBeDefined();
        // The single-file loader keeps the on-disk key; the segment loader drops it. Both must restore.
        if (segments === undefined) expect(original).toHaveProperty('type', 'relation');
        return { reader, original: original! };
      }

      async function reloadedRestored() {
        const third = new GraphStorage(file);
        return (await third.loadGraph()).relations.find((r) => relationKey(r) === 'Alice|works_at|Acme');
      }

      it('is restored with every declared field when the survivor create fails', async () => {
        const { reader, original } = await writeThenReopen();
        const consolidator = new RelationConsolidator(flaky({ failCreate: (n) => n === 1 }, reader.relations), reader.entities);

        const result = await consolidator.consolidate({ apply: true });

        expect(result.errors.filter((e) => e.includes('restore'))).toEqual([]);
        const restored = await reloadedRestored();
        expect(restored).toBeDefined();
        expect(declared(restored!)).toEqual(declared(original));
      });

      it('is restored with every declared field when the survivor create returns nothing', async () => {
        const { reader, original } = await writeThenReopen();
        const consolidator = new RelationConsolidator(flaky({ skipCreate: (n) => n === 1 }, reader.relations), reader.entities);

        const result = await consolidator.consolidate({ apply: true });

        expect(result.errors.some((e) => e.includes('not created'))).toBe(true);
        expect(result.errors.filter((e) => e.includes('restore'))).toEqual([]);
        const restored = await reloadedRestored();
        expect(restored).toBeDefined();
        expect(declared(restored!)).toEqual(declared(original));
      });
    });

    it('clamps a legacy out-of-range weight and confidence on restore, so the restore does not fail', async () => {
      const file = join(testDir, 'legacy.jsonl');
      const writer = new GraphStorage(file);
      const writerEntities = new EntityManager(writer);
      await writerEntities.createEntities(['Alice', 'Acme', 'Carol'].map((name) => ({ name, entityType: 'test', observations: [] })));
      await new RelationManager(writer).createRelations([
        { from: 'Carol', to: 'Acme', relationType: 'works_at' },
        { from: 'Alice', to: 'Acme', relationType: 'works_at', weight: 0.4, confidence: 0.9 },
        { from: 'Alice', to: 'Acme', relationType: 'works-at' },
      ]);
      const text = await fs.readFile(file, 'utf8');
      expect(text).toContain('"weight":0.4');
      await fs.writeFile(file, text.replace('"weight":0.4', '"weight":1.5').replace('"confidence":0.9', '"confidence":-2'));

      const reader = new GraphStorage(file);
      const consolidator = new RelationConsolidator(
        flaky({ failCreate: (n) => n === 1 }, new RelationManager(reader)),
        new EntityManager(reader),
      );
      const result = await consolidator.consolidate({ apply: true });

      expect(result.errors.filter((e) => e.includes('restore'))).toEqual([]);
      const restored = (await new GraphStorage(file).loadGraph()).relations.find((r) => relationKey(r) === 'Alice|works_at|Acme');
      expect(restored?.weight).toBe(1);
      expect(restored?.confidence).toBe(0);
    });
  });

  // ==================== RelationConsolidationStage ====================

  describe('RelationConsolidationStage', () => {
    it('exposes the expected stage name and registers on ConsolidationPipeline', async () => {
      const consolidator = new RelationConsolidator(relationManager, entityManager);
      const stage = new RelationConsolidationStage(consolidator);
      expect(stage.name).toBe('relation-consolidation');

      const workingMemory = {
        getSessionMemories: vi.fn(async () => []),
      } as unknown as WorkingMemoryManager;
      const decayEngine = {
        reinforceMemory: vi.fn(async () => ({})),
      } as unknown as DecayEngine;
      const pipeline = new ConsolidationPipeline(storage, workingMemory, decayEngine);
      pipeline.registerStage(stage);
      expect(pipeline.getStages().map((s) => s.name)).toContain('relation-consolidation');
    });

    it('report-only by default: emits [info] entries, transformed 0, graph untouched', async () => {
      await seedEntities(['Ida', 'Jax']);
      await relationManager.createRelations([
        { from: 'Ida', to: 'Jax', relationType: 'mentors' },
        { from: 'Ida', to: 'Jax', relationType: 'Mentors' },
      ]);
      const consolidator = new RelationConsolidator(relationManager, entityManager);
      const stage = new RelationConsolidationStage(consolidator);

      const before = await allRelations();
      const result = await stage.process([], emptyOptions);

      // StageResult shape
      expect(result).toEqual({
        processed: expect.any(Number),
        transformed: 0,
        errors: expect.any(Array),
      });
      expect(result.processed).toBe(2);
      const infoLines = result.errors.filter((e) =>
        e.startsWith('[info] RelationConsolidationStage')
      );
      expect(infoLines).toHaveLength(1);
      expect(infoLines[0]).toContain('tier=exact');
      expect(infoLines[0]).not.toContain('applied');
      expect(await allRelations()).toEqual(before);
    });

    it('apply:true applies tier-1/2 merges and reports transformed count', async () => {
      await seedEntities(['Kim', 'Lex']);
      await relationManager.createRelations([
        { from: 'Kim', to: 'Lex', relationType: 'advises' },
        { from: 'Kim', to: 'Lex', relationType: 'Advises' },
      ]);
      const consolidator = new RelationConsolidator(relationManager, entityManager);
      const stage = new RelationConsolidationStage(consolidator, { apply: true });

      const result = await stage.process([], emptyOptions);
      expect(result.transformed).toBe(1);
      expect(
        result.errors.some((e) => e.startsWith('[info]') && e.includes('applied'))
      ).toBe(true);

      const after = await allRelations();
      expect(after).toHaveLength(1);
    });
  });
});
