/**
 * Focused deterministic benchmark for GraphTraversal, HierarchyManager,
 * CompressionManager, ABACPolicy, IOManager, and ContextWindowManager.
 *
 * Run: node --import tsx benchmarks/opt-graph-features-bench.ts
 * Each case reports the median of 7 warmed samples (deterministic PRNG).
 */
import { performance } from 'node:perf_hooks';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStorage } from '../src/core/GraphStorage.js';
import { GraphTraversal } from '../src/core/GraphTraversal.js';
import { HierarchyManager } from '../src/core/HierarchyManager.js';
import { CompressionManager } from '../src/features/CompressionManager.js';
import { IOManager } from '../src/features/IOManager.js';
import { ABACPolicy, type ABACRule, type ABACContext } from '../src/security/ABACPolicy.js';
import { ContextWindowManager } from '../src/agent/ContextWindowManager.js';
import { SalienceEngine } from '../src/agent/SalienceEngine.js';
import { DecayEngine } from '../src/agent/DecayEngine.js';
import { AccessTracker } from '../src/agent/AccessTracker.js';
import type { Entity, Relation, KnowledgeGraph } from '../src/types/index.js';

// Deterministic xorshift32 PRNG
function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0x100000000;
  };
}

let checksum = 0;

function measureSync(name: string, warmup: number, rounds: number, iterations: number, fn: () => number): void {
  for (let i = 0; i < warmup; i++) checksum += fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) checksum += fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  const medianMs = samples[Math.floor(samples.length / 2)];
  console.log(JSON.stringify({ name, iterations, medianMs: Number(medianMs.toFixed(3)), minMs: Number(samples[0].toFixed(3)) }));
}

async function measureAsync(name: string, warmup: number, rounds: number, iterations: number, fn: () => Promise<number>): Promise<void> {
  for (let i = 0; i < warmup; i++) checksum += await fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) checksum += await fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  const medianMs = samples[Math.floor(samples.length / 2)];
  console.log(JSON.stringify({ name, iterations, medianMs: Number(medianMs.toFixed(3)), minMs: Number(samples[0].toFixed(3)) }));
}

// ==================== Synthetic Graph Fixtures ====================

function buildGraph(nodeCount: number, avgDegree: number, seed: number): KnowledgeGraph {
  const rng = makeRng(seed);
  const entityTypes = ['service', 'module', 'person', 'concept', 'document'];
  const relationTypes = ['depends_on', 'calls', 'owns', 'references', 'relates_to'];

  const entities: Entity[] = [];
  for (let i = 0; i < nodeCount; i++) {
    const type = entityTypes[i % entityTypes.length];
    const parentId = i > 0 ? `node_${Math.floor((i - 1) / 4)}` : undefined;
    entities.push({
      name: `node_${i}`,
      entityType: type,
      observations: [
        `Observation alpha for ${type} node_${i} handling subsystem ${i % 17}`,
        `Metric latency=${(i * 13) % 100}ms status=active`,
      ],
      tags: [`tier-${i % 4}`, `team-${i % 8}`],
      importance: (i % 10) + 1,
      parentId,
      createdAt: '2026-01-01T00:00:00.000Z',
      lastModified: '2026-01-02T00:00:00.000Z',
    });
  }

  const relations: Relation[] = [];
  const edgeSet = new Set<string>();
  const targetEdges = Math.floor((nodeCount * avgDegree) / 2);

  // Backbone tree-like links across clusters (3 disconnected components for component tests)
  const compSize = Math.floor(nodeCount / 3);
  for (let c = 0; c < 3; c++) {
    const base = c * compSize;
    const end = c === 2 ? nodeCount : (c + 1) * compSize;
    for (let i = base + 1; i < end; i++) {
      const parent = base + Math.floor(rng() * (i - base));
      const rt = relationTypes[i % relationTypes.length];
      const key = `${parent}|${i}|${rt}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        relations.push({ from: `node_${parent}`, to: `node_${i}`, relationType: rt });
      }
    }
  }

  // Random edges within components
  let attempts = 0;
  while (relations.length < targetEdges && attempts < targetEdges * 5) {
    attempts++;
    const c = Math.floor(rng() * 3);
    const base = c * compSize;
    const end = c === 2 ? nodeCount : (c + 1) * compSize;
    const u = base + Math.floor(rng() * (end - base));
    const v = base + Math.floor(rng() * (end - base));
    if (u === v) continue;
    const rt = relationTypes[Math.floor(rng() * relationTypes.length)];
    const key = `${u}|${v}|${rt}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      relations.push({ from: `node_${u}`, to: `node_${v}`, relationType: rt });
    }
  }

  return { entities, relations };
}

function buildDuplicateGraph(nodeCount: number, seed: number): KnowledgeGraph {
  const rng = makeRng(seed);
  const prefixes = ['auth', 'billing', 'cache', 'deploy', 'engine', 'filter', 'graph', 'index'];
  const types = ['service', 'module', 'config'];
  const entities: Entity[] = [];
  for (let i = 0; i < nodeCount; i++) {
    const p = prefixes[i % prefixes.length];
    const t = types[i % types.length];
    const isNearDup = i % 20 === 19;
    const baseIdx = isNearDup ? i - 1 : i;
    const name = isNearDup
      ? `${p}_${t}_component_${baseIdx}_v2`
      : `${p}_${t}_component_${baseIdx}_handler`;
    entities.push({
      name,
      entityType: t,
      observations: [
        `Handles ${p} workflow step ${baseIdx % 30}`,
        `Configured for region-${Math.floor(rng() * 10)}`,
        `Owner team-${baseIdx % 12}`,
      ],
      tags: [`cat-${p}`, `env-${baseIdx % 3}`],
      importance: (i % 10) + 1,
    });
  }
  return { entities, relations: [] };
}

async function main(): Promise<void> {
  const tempDir = mkdtempSync(join(tmpdir(), 'opt-graph-features-bench-'));
  try {
    // 1. GraphTraversal benchmarks
    const graph500 = buildGraph(500, 6, 42);
    const storage500 = new GraphStorage(join(tempDir, 'g500.jsonl'));
    await storage500.saveGraph(graph500);
    await storage500.loadGraph();
    const traversal500 = new GraphTraversal(storage500);

    const graph200 = buildGraph(200, 6, 1337);
    const storage200 = new GraphStorage(join(tempDir, 'g200.jsonl'));
    await storage200.saveGraph(graph200);
    await storage200.loadGraph();
    const traversal200 = new GraphTraversal(storage200);

    measureSync('GraphTraversal.bfs (500 nodes, unfiltered)', 3, 7, 10, () =>
      traversal500.bfs('node_0').nodes.length);

    measureSync('GraphTraversal.bfs (500 nodes, filtered entityTypes+relationTypes)', 3, 7, 10, () =>
      traversal500.bfs('node_0', {
        entityTypes: ['service', 'module', 'concept'],
        relationTypes: ['depends_on', 'calls', 'references'],
      }).nodes.length);

    await measureAsync('GraphTraversal.findShortestPath (500 nodes)', 3, 7, 20, async () =>
      (await traversal500.findShortestPath('node_0', 'node_150'))?.length ?? 0);

    await measureAsync('GraphTraversal.findConnectedComponents (500 nodes)', 3, 7, 10, async () =>
      (await traversal500.findConnectedComponents()).count);

    await measureAsync('GraphTraversal.calculatePageRank (500 nodes)', 2, 7, 5, async () =>
      (await traversal500.calculatePageRank()).topEntities.length);

    await measureAsync('GraphTraversal.calculateBetweennessCentrality (200 nodes, exact)', 1, 7, 1, async () =>
      (await traversal200.calculateBetweennessCentrality({ chunkSize: 1000 })).topEntities.length);

    await measureAsync('GraphTraversal.findCommunities (500 nodes)', 2, 7, 3, async () =>
      (await traversal500.findCommunities()).communities.size);

    // 2. HierarchyManager benchmarks
    const hierarchy500 = new HierarchyManager(storage500);
    await measureAsync('HierarchyManager.getAncestors (500 nodes, leaf)', 3, 7, 20, async () =>
      (await hierarchy500.getAncestors('node_499')).length);

    await measureAsync('HierarchyManager.getDescendants (500 nodes, root)', 3, 7, 20, async () =>
      (await hierarchy500.getDescendants('node_0')).length);

    await measureAsync('HierarchyManager.getSubtree (500 nodes, root)', 3, 7, 10, async () =>
      (await hierarchy500.getSubtree('node_0')).entities.length);

    // 3. CompressionManager benchmarks
    const dupGraph = buildDuplicateGraph(600, 99);
    const storageDup = new GraphStorage(join(tempDir, 'dup600.jsonl'));
    await storageDup.saveGraph(dupGraph);
    await storageDup.loadGraph();
    const compression = new CompressionManager(storageDup);

    await measureAsync('CompressionManager.findDuplicates (600 entities, t=0.8)', 2, 7, 1, async () =>
      (await compression.findDuplicates(0.8)).length);

    // 4. ABACPolicy benchmarks
    const abacRules100: ABACRule[] = Array.from({ length: 100 }, (_, i) => ({
      id: `rule-${i}`,
      action: 'read',
      effect: i === 99 ? 'deny' : 'permit',
      conditions: Array.from({ length: 4 }, (_, j) => ({
        attribute: `subject.attr${j}`,
        op: 'eq',
        value: j,
      })),
    }));
    const policy100 = new ABACPolicy(abacRules100);
    const abacCtx100: ABACContext = {
      subject: Object.fromEntries(Array.from({ length: 100 }, (_, i) => [`attr${i}`, i])),
      resource: { classification: 'internal', tags: ['eng', 'core'] },
      action: 'read',
    };
    measureSync('ABACPolicy.evaluate (100 rules, 4 conds, 100 attrs)', 50, 7, 200, () =>
      policy100.evaluate(abacCtx100) === 'deny' ? 1 : 0);

    const abacRulesMixed: ABACRule[] = Array.from({ length: 100 }, (_, i) => ({
      id: `mixed-${i}`,
      action: i % 5 === 0 ? '*' : ['read', 'write', 'delete', 'admin'][i % 4],
      effect: i % 7 === 0 ? 'deny' : 'permit',
      priority: i % 10,
      conditions: [
        { attribute: 'subject.org.team.role', op: 'in', value: ['admin', 'editor', 'lead', 'ops'] },
        { attribute: 'resource.classification', op: 'neq', value: 'topsecret' },
        { attribute: 'environment.hour', op: 'gte', value: 8 },
      ],
    }));
    const policyMixed = new ABACPolicy(abacRulesMixed);
    const abacCtxMixed: ABACContext = {
      subject: {
        org: { team: { role: 'editor', name: 'platform', tier: 2 }, id: 'acme' },
        ...Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`meta${i}`, `val-${i}`])),
      },
      resource: { classification: 'internal', owner: 'alice', tags: ['a', 'b', 'c'] },
      action: 'write',
      environment: { hour: 14, ip: '10.0.0.1' },
    };
    measureSync('ABACPolicy.evaluate (100 mixed rules, nested + in)', 50, 7, 200, () =>
      policyMixed.evaluate(abacCtxMixed) === 'deny' ? 1 : 0);

    // Worst-case full scan: all 100 rules fail on their last condition -> 'not-applicable'
    const abacRulesNoMatch: ABACRule[] = Array.from({ length: 100 }, (_, i) => ({
      id: `nomatch-${i}`,
      action: 'read',
      effect: 'permit',
      conditions: [
        { attribute: 'subject.attr0', op: 'eq', value: 0 },
        { attribute: 'subject.attr1', op: 'eq', value: 1 },
        { attribute: 'subject.attr2', op: 'eq', value: 2 },
        { attribute: 'subject.attr3', op: 'eq', value: 999999 + i },
      ],
    }));
    const policyNoMatch = new ABACPolicy(abacRulesNoMatch);
    measureSync('ABACPolicy.evaluate (100 rules full scan, no match, 100 attrs)', 50, 7, 200, () =>
      policyNoMatch.evaluate(abacCtx100) === 'not-applicable' ? 1 : 0);

    // 5. IOManager export/import benchmarks
    const io500 = new IOManager(storage500);
    let exportedCsv = '';
    let exportedGraphMl = '';
    let exportedJson = '';
    measureSync('IOManager.exportGraph json (500 nodes)', 2, 7, 5, () => {
      exportedJson = io500.exportGraph(graph500, 'json');
      return exportedJson.length;
    });
    measureSync('IOManager.exportGraph csv (500 nodes)', 2, 7, 5, () => {
      exportedCsv = io500.exportGraph(graph500, 'csv');
      return exportedCsv.length;
    });
    measureSync('IOManager.exportGraph graphml (500 nodes)', 2, 7, 5, () => {
      exportedGraphMl = io500.exportGraph(graph500, 'graphml');
      return exportedGraphMl.length;
    });

    const storageImport = new GraphStorage(join(tempDir, 'import-target.jsonl'));
    await storageImport.saveGraph({ entities: [], relations: [] });
    const ioImport = new IOManager(storageImport);
    await measureAsync('IOManager.importGraph json dryRun (500 nodes)', 2, 7, 3, async () =>
      (await ioImport.importGraph('json', exportedJson, 'skip', true)).entitiesAdded);
    await measureAsync('IOManager.importGraph csv dryRun (500 nodes)', 2, 7, 3, async () =>
      (await ioImport.importGraph('csv', exportedCsv, 'skip', true)).entitiesAdded);
    await measureAsync('IOManager.importGraph graphml dryRun (500 nodes)', 2, 7, 3, async () =>
      (await ioImport.importGraph('graphml', exportedGraphMl, 'skip', true)).entitiesAdded);

    // 6. ContextWindowManager.compressForContext benchmark
    const accessTracker = new AccessTracker(storage500);
    const decayEngine = new DecayEngine(storage500);
    const salienceEngine = new SalienceEngine(storage500, accessTracker, decayEngine);
    const cwm = new ContextWindowManager(storage500, salienceEngine);

    const sampleContext = Array.from({ length: 80 }, (_, i) =>
      `[service] authentication_gateway_${i % 8}: handles request routing for /api/v2/auth/tokens with latency=${i}ms; depends on database_connection_pool and session_cache_cluster`
    ).join('\n');

    measureSync('ContextWindowManager.compressForContext (medium, ~13KB)', 2, 7, 3, () =>
      cwm.compressForContext(sampleContext, { level: 'medium' }).compressed.length);

    measureSync('ContextWindowManager.compressForContext (aggressive, ~13KB)', 2, 7, 3, () =>
      cwm.compressForContext(sampleContext, { level: 'aggressive' }).compressed.length);

    console.log(JSON.stringify({ node: process.version, checksum }));
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

await main();
