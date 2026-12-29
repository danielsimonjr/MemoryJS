/**
 * Deterministic search & indexing benchmark across all search modes.
 *
 * Run:
 *   node --import tsx benchmarks/opt-search-bench.ts
 *   NODE_ENV=production node --import tsx benchmarks/opt-search-bench.ts
 *
 * Reports warm medians over 9 runs (after warmup) for every mode.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';

import { GraphStorage } from '../src/core/GraphStorage.js';
import { BasicSearch } from '../src/search/BasicSearch.js';
import { BooleanSearch } from '../src/search/BooleanSearch.js';
import { BM25Search } from '../src/search/BM25Search.js';
import { RankedSearch } from '../src/search/RankedSearch.js';
import { FuzzySearch } from '../src/search/FuzzySearch.js';
import { NGramIndex } from '../src/search/NGramIndex.js';
import { HybridSearchManager } from '../src/search/HybridSearchManager.js';
import { HybridScorer } from '../src/search/HybridScorer.js';
import { SymbolicSearch } from '../src/search/SymbolicSearch.js';
import { ProximitySearch } from '../src/search/ProximitySearch.js';
import { clearAllSearchCaches } from '../src/utils/searchCache.js';
import type { Entity, Relation, KnowledgeGraph } from '../src/types/index.js';

const ENTITY_COUNT = 2000;
const WARMUP_RUNS = 2;
const MEASURED_RUNS = 9;

function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function round(n: number): number {
  return Number(n.toFixed(3));
}

async function benchAsync(
  name: string,
  fn: () => Promise<number>,
  runs = MEASURED_RUNS,
): Promise<{ name: string; medianMs: number; minMs: number; maxMs: number; checksum: number }> {
  let checksum = 0;
  for (let i = 0; i < WARMUP_RUNS; i++) checksum += await fn();
  const samples: number[] = [];
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    checksum += await fn();
    samples.push(performance.now() - t0);
  }
  return {
    name,
    medianMs: round(median(samples)),
    minMs: round(Math.min(...samples)),
    maxMs: round(Math.max(...samples)),
    checksum,
  };
}

function benchSync(
  name: string,
  fn: () => number,
  runs = MEASURED_RUNS,
): { name: string; medianMs: number; minMs: number; maxMs: number; checksum: number } {
  let checksum = 0;
  for (let i = 0; i < WARMUP_RUNS; i++) checksum += fn();
  const samples: number[] = [];
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    checksum += fn();
    samples.push(performance.now() - t0);
  }
  return {
    name,
    medianMs: round(median(samples)),
    minMs: round(Math.min(...samples)),
    maxMs: round(Math.max(...samples)),
    checksum,
  };
}

function buildDataset(count: number): KnowledgeGraph {
  const domains = [
    'architecture', 'database', 'distributed', 'machine', 'learning',
    'compiler', 'runtime', 'security', 'telemetry', 'pipeline',
  ];
  const verbs = [
    'optimizes', 'schedules', 'validates', 'indexes', 'monitors',
    'caches', 'transforms', 'aggregates', 'streams', 'replicates',
  ];
  const entities: Entity[] = [];
  const relations: Relation[] = [];
  const baseTime = Date.UTC(2025, 0, 1);

  for (let i = 0; i < count; i++) {
    const d1 = domains[i % domains.length];
    const d2 = domains[(i * 3 + 1) % domains.length];
    const v = verbs[i % verbs.length];
    const ts = new Date(baseTime + i * 3600_000).toISOString();
    entities.push({
      name: `entity-${i}`,
      entityType: `topic-${i % 10}`,
      observations: [
        `observation 0 for entity-${i} about ${d1} system`,
        `observation 1 ${v} ${d2} workload at scale`,
        `observation 2 references module-${i % 50} and service-${i % 25}`,
      ],
      tags: [d1, d2, `tier-${i % 4}`],
      importance: (i % 10) + 1,
      createdAt: ts,
      lastModified: ts,
    });
    if (i > 0) {
      relations.push({
        from: `entity-${i}`,
        to: `entity-${i - 1}`,
        relationType: 'depends_on',
        createdAt: ts,
        lastModified: ts,
      });
    }
    if (i >= 10 && i % 5 === 0) {
      relations.push({
        from: `entity-${i}`,
        to: `entity-${i - 10}`,
        relationType: 'relates_to',
        createdAt: ts,
        lastModified: ts,
      });
    }
  }
  return { entities, relations };
}

async function main(): Promise<void> {
  const dir = mkdtempSync(join(tmpdir(), 'memoryjs-opt-search-'));
  const filePath = join(dir, 'memory.jsonl');
  const storage = new GraphStorage(filePath);
  const dataset = buildDataset(ENTITY_COUNT);
  await storage.saveGraph(dataset);
  await storage.loadGraph();

  const basicSearch = new BasicSearch(storage, true);
  const basicNoCache = new BasicSearch(storage, false);
  const booleanSearch = new BooleanSearch(storage);
  const bm25 = new BM25Search(storage);
  const rankedFallback = new RankedSearch(storage);
  const rankedIndexed = new RankedSearch(storage, dir);
  await rankedIndexed.buildIndex();
  const fuzzy = new FuzzySearch(storage, { useWorkerPool: false });
  const symbolic = new SymbolicSearch();
  const proximity = new ProximitySearch();
  const hybrid = new HybridSearchManager(null, rankedIndexed);
  const hybridScorer = new HybridScorer();

  const results: Array<{ name: string; medianMs: number; minMs: number; maxMs: number; checksum: number }> = [];

  // 1. BasicSearch
  results.push(await benchAsync('BasicSearch.searchNodes uncached (selective: entity-1234)', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchNodes('entity-1234');
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.searchNodes uncached (broad: observation, limit 50)', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchNodes('observation');
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.searchNodes uncached (medium: topic-7, limit 50)', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchNodes('topic-7');
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.searchNodes uncached (miss: no-such-term)', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchNodes('no-such-term');
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.searchNodes uncached (filtered: tags+importance)', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchNodes('system', ['architecture', 'database'], 5, 9);
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.searchNodes no-cache (broad: observation)', async () => {
    const r = await basicNoCache.searchNodes('observation');
    return r.entities.length;
  }));
  await basicSearch.searchNodes('observation');
  results.push(await benchAsync('BasicSearch.searchNodes warm cache hit (50 entities)', async () => {
    const r = await basicSearch.searchNodes('observation');
    return r.entities.length;
  }));
  results.push(await benchAsync('BasicSearch.openNodes (5 names)', async () => {
    const r = await basicSearch.openNodes(['entity-10', 'entity-500', 'entity-1000', 'entity-1500', 'entity-1999']);
    return r.entities.length + r.relations.length;
  }));
  results.push(await benchAsync('BasicSearch.openNodes (50 names)', async () => {
    const names = Array.from({ length: 50 }, (_, i) => `entity-${i * 30}`);
    const r = await basicSearch.openNodes(names);
    return r.entities.length + r.relations.length;
  }));
  results.push(await benchAsync('BasicSearch.searchByDateRange uncached', async () => {
    clearAllSearchCaches();
    const r = await basicSearch.searchByDateRange('2025-01-15T00:00:00.000Z', '2025-02-15T00:00:00.000Z', 'topic-3');
    return r.entities.length;
  }));

  // 2. BooleanSearch
  results.push(await benchAsync('BooleanSearch uncached (AND+OR+NOT)', async () => {
    booleanSearch.clearCache();
    const r = await booleanSearch.booleanSearch('(architecture OR database) AND optimizes NOT tier-3');
    return r.entities.length;
  }));
  results.push(await benchAsync('BooleanSearch uncached (field query)', async () => {
    booleanSearch.clearCache();
    const r = await booleanSearch.booleanSearch('type:topic-5 AND observation:module-5');
    return r.entities.length;
  }));
  await booleanSearch.booleanSearch('(architecture OR database) AND optimizes NOT tier-3');
  results.push(await benchAsync('BooleanSearch warm cache hit', async () => {
    const r = await booleanSearch.booleanSearch('(architecture OR database) AND optimizes NOT tier-3');
    return r.entities.length;
  }));

  // 3. BM25Search
  results.push(await benchAsync('BM25Search.buildIndex (2000 entities)', async () => {
    await bm25.buildIndex();
    return bm25.getIndexStats()?.documents ?? 0;
  }));
  results.push(await benchAsync('BM25Search.search (selective: module-17 service-17)', async () => {
    const r = await bm25.search('module-17 service-17', 20);
    return r.length;
  }));
  results.push(await benchAsync('BM25Search.search (broad: observation workload)', async () => {
    const r = await bm25.search('observation workload', 50);
    return r.length;
  }));

  // 4. RankedSearch
  results.push(await benchAsync('RankedSearch (indexed, selective)', async () => {
    const r = await rankedIndexed.searchNodesRanked('architecture optimizes module-10', undefined, undefined, undefined, 20);
    return r.length;
  }));
  results.push(await benchAsync('RankedSearch (fallback warm token cache)', async () => {
    const r = await rankedFallback.searchNodesRanked('architecture optimizes module-10', undefined, undefined, undefined, 20);
    return r.length;
  }));

  // 5. FuzzySearch (single-threaded)
  results.push(await benchAsync('FuzzySearch uncached (threshold 0.8, selective)', async () => {
    fuzzy.clearCache();
    const r = await fuzzy.fuzzySearch('entity-1234', 0.8);
    return r.entities.length;
  }, 5));
  results.push(await benchAsync('FuzzySearch uncached (threshold 0.7, typo)', async () => {
    fuzzy.clearCache();
    const r = await fuzzy.fuzzySearch('archtecture', 0.7);
    return r.entities.length;
  }, 5));

  // 6. NGramIndex
  results.push(benchSync('NGramIndex build (2000 docs)', () => {
    const idx = new NGramIndex(3);
    for (const e of dataset.entities) {
      idx.addDocument(e.name, `${e.name} ${e.entityType} ${e.observations.join(' ')}`);
    }
    return idx.stats().totalDocuments;
  }));
  const builtNgram = new NGramIndex(3);
  for (const e of dataset.entities) {
    builtNgram.addDocument(e.name, `${e.name} ${e.entityType} ${e.observations.join(' ')}`);
  }
  results.push(benchSync('NGramIndex.query (selective)', () => {
    return builtNgram.query('entity-1234 architecture', 0.2).length;
  }));
  results.push(benchSync('NGramIndex.query (broad)', () => {
    return builtNgram.query('observation workload', 0.1).length;
  }));

  // 7. Symbolic, Proximity, Hybrid
  results.push(benchSync('SymbolicSearch.search (2000 entities)', () => {
    return symbolic.search(dataset.entities, {
      tags: ['architecture', 'database'],
      entityTypes: ['topic-0', 'topic-1', 'topic-2'],
      importance: { min: 4, max: 9 },
      dateRange: { start: '2025-01-10T00:00:00.000Z', end: '2025-03-01T00:00:00.000Z' },
    }).length;
  }));
  results.push(benchSync('ProximitySearch.search (2000 entities)', () => {
    return proximity.search(dataset.entities, {
      type: 'proximity',
      terms: ['observation', 'architecture'],
      distance: 6,
    }).length;
  }));
  const loadedGraph = await storage.loadGraph();
  results.push(await benchAsync('HybridSearchManager.search (lexical+symbolic)', async () => {
    const r = await hybrid.search(loadedGraph, 'architecture optimizes', {
      semanticWeight: 0,
      lexicalWeight: 0.6,
      symbolicWeight: 0.4,
      symbolic: { tags: ['architecture'], importance: { min: 5 } },
      limit: 20,
    });
    return r.length;
  }));
  const entityMap = new Map(dataset.entities.map(e => [e.name, e]));
  const lexInput = dataset.entities.slice(0, 200).map((e, i) => ({ entityName: e.name, score: 200 - i }));
  const symInput = dataset.entities.slice(0, 200).map((e, i) => ({ entityName: e.name, score: (i % 5 + 1) / 5 }));
  results.push(benchSync('HybridScorer.combine (200 results)', () => {
    return hybridScorer.combine([], lexInput, symInput, entityMap).length;
  }));

  console.log(JSON.stringify({
    env: process.env.NODE_ENV ?? 'default',
    node: process.version,
    entities: ENTITY_COUNT,
    results,
  }, null, 2));

  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
