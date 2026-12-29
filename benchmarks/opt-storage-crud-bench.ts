/**
 * Focused Storage & CRUD benchmark suite.
 *
 * Run:
 *   node --import tsx benchmarks/opt-storage-crud-bench.ts [filter]
 *
 * Measures warm medians across >= 7 samples for JSONL & SQLite storage I/O,
 * manager CRUD, concurrent observation contention, graph copy helpers, and
 * in-memory index builds. Scratch files live under os.tmpdir() and are removed.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { GraphStorage } from '../src/core/GraphStorage.js';
import { SQLiteStorage } from '../src/core/SQLiteStorage.js';
import { EntityManager } from '../src/core/EntityManager.js';
import { ObservationManager } from '../src/core/ObservationManager.js';
import { RelationManager } from '../src/core/RelationManager.js';
import { BatchTransaction } from '../src/core/TransactionManager.js';
import { borrowGraphView, deepCopyPlain } from '../src/utils/graphCopy.js';
import {
  NameIndex,
  TypeIndex,
  LowercaseCache,
  RelationIndex,
  ObservationIndex,
} from '../src/utils/indexes.js';
import type { Entity, KnowledgeGraph, Relation } from '../src/types/index.js';

const ROUNDS = 7;
const filter = process.argv[2]?.toLowerCase();

const sorted = (xs: number[]): number[] => [...xs].sort((a, b) => a - b);
const median = (xs: number[]): number => {
  const s = sorted(xs);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};
const pct = (xs: number[], p: number): number =>
  sorted(xs)[Math.max(0, Math.ceil((p / 100) * xs.length) - 1)];
const ms = (n: number): number => Number(n.toFixed(3));

function makeEntities(count: number, obsPerEntity = 3): Entity[] {
  const out: Entity[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      name: `entity-${i}`,
      entityType: `topic-${i % 10}`,
      observations: Array.from(
        { length: obsPerEntity },
        (_, k) => `observation ${k} for entity ${i}`,
      ),
    });
  }
  return out;
}

function makeRelations(entityCount: number, relCount: number): Relation[] {
  const out: Relation[] = [];
  for (let i = 0; i < relCount; i++) {
    out.push({
      from: `entity-${i % entityCount}`,
      to: `entity-${(i * 7 + 1) % entityCount}`,
      relationType: `rel-${i % 5}`,
    });
  }
  return out;
}

function makeTempDir(prefix: string): string {
  return mkdtempSync(join(tmpdir(), `memoryjs-opt-${prefix}-`));
}

function removeDir(dir: string): void {
  try {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  } catch {
    // ignore Windows cleanup races
  }
}

async function benchAsync(
  name: string,
  fn: () => Promise<Record<string, number> | void>,
  warmup = 1,
  rounds = ROUNDS,
): Promise<void> {
  if (filter && !name.toLowerCase().includes(filter)) return;
  for (let i = 0; i < warmup; i++) await fn();
  const times: number[] = [];
  const extras: Record<string, number[]> = {};
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    const extra = await fn();
    times.push(performance.now() - t0);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        (extras[k] ??= []).push(v);
      }
    }
  }
  const out: Record<string, unknown> = {
    name,
    rounds,
    medianMs: ms(median(times)),
    minMs: ms(Math.min(...times)),
    maxMs: ms(Math.max(...times)),
  };
  for (const [k, vals] of Object.entries(extras)) {
    out[k] = ms(median(vals));
  }
  console.log(JSON.stringify(out));
}

function benchSync(
  name: string,
  fn: () => number,
  iterations = 10,
  warmup = 2,
  rounds = ROUNDS,
): void {
  if (filter && !name.toLowerCase().includes(filter)) return;
  let sink = 0;
  for (let i = 0; i < warmup; i++) sink += fn();
  const times: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    for (let i = 0; i < iterations; i++) sink += fn();
    times.push((performance.now() - t0) / iterations);
  }
  console.log(
    JSON.stringify({
      name,
      rounds,
      medianMs: ms(median(times)),
      minMs: ms(Math.min(...times)),
      maxMs: ms(Math.max(...times)),
      sink,
    }),
  );
}

const seedEntities2000 = makeEntities(2000, 3);
const seedRelations2000 = makeRelations(2000, 2000);
const nowIso = new Date().toISOString();
const seedGraph2000: KnowledgeGraph = {
  entities: seedEntities2000.map((e, i) => ({
    ...e,
    id: `id-${i}`,
    createdAt: nowIso,
    lastModified: nowIso,
  })),
  relations: seedRelations2000.map((r) => ({
    ...r,
    createdAt: nowIso,
    lastModified: nowIso,
  })),
};

// 1. JSONL write: 2000 entities in batches of 100 (mirrors baseline-bench.mjs write)
await benchAsync('jsonl_create_2000_batches_100', async () => {
  const dir = makeTempDir('jsonl-write');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const em = new EntityManager(storage);
  try {
    for (let i = 0; i < 2000; i += 100) {
      await em.createEntities(seedEntities2000.slice(i, i + 100));
    }
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 2. JSONL lockWait: 100 concurrent addObservations on entity-0 (mirrors baseline-bench.mjs lockWait)
await benchAsync('jsonl_concurrent_addObs_100', async () => {
  const dir = makeTempDir('jsonl-lockwait');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const em = new EntityManager(storage);
  const om = new ObservationManager(storage);
  try {
    await em.createEntities(seedEntities2000.slice(0, 100));
    const t0 = performance.now();
    const waits = await Promise.all(
      Array.from({ length: 100 }, async (_, i) => {
        const s = performance.now();
        await om.addObservations([{ entityName: 'entity-0', contents: [`lock probe ${i}`] }]);
        return performance.now() - s;
      }),
    );
    const wallMs = performance.now() - t0;
    return {
      wallMs,
      p50Ms: pct(waits, 50),
      p99Ms: pct(waits, 99),
      maxWaitMs: Math.max(...waits),
    };
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 3. JSONL concurrent addObservations across 20 distinct entities
await benchAsync('jsonl_concurrent_addObs_multi_100', async () => {
  const dir = makeTempDir('jsonl-lockwait-multi');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const em = new EntityManager(storage);
  const om = new ObservationManager(storage);
  try {
    await em.createEntities(seedEntities2000.slice(0, 100));
    const t0 = performance.now();
    const waits = await Promise.all(
      Array.from({ length: 100 }, async (_, i) => {
        const s = performance.now();
        await om.addObservations([
          { entityName: `entity-${i % 20}`, contents: [`multi probe ${i}`] },
        ]);
        return performance.now() - s;
      }),
    );
    const wallMs = performance.now() - t0;
    return {
      wallMs,
      p50Ms: pct(waits, 50),
      p99Ms: pct(waits, 99),
      maxWaitMs: Math.max(...waits),
    };
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 4. JSONL cold loadGraph (2000 entities + 2000 relations)
{
  const dir = makeTempDir('jsonl-load');
  const filePath = join(dir, 'memory.jsonl');
  const prep = new GraphStorage(filePath);
  await prep.saveGraph(seedGraph2000);
  await prep.close();
  try {
    await benchAsync('jsonl_loadGraph_2000', async () => {
      const storage = new GraphStorage(filePath);
      await storage.loadGraph();
      await storage.close();
    });
  } finally {
    removeDir(dir);
  }
}

// 5. JSONL saveGraph (2000 entities + 2000 relations)
await benchAsync('jsonl_saveGraph_2000', async () => {
  const dir = makeTempDir('jsonl-save');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  try {
    await storage.saveGraph(seedGraph2000);
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 6. JSONL batchUpdate 100 entities on 2000-entity graph
await benchAsync('jsonl_batchUpdate_100_on_2000', async () => {
  const dir = makeTempDir('jsonl-update');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const em = new EntityManager(storage);
  try {
    await storage.saveGraph(seedGraph2000);
    const batch = Array.from({ length: 100 }, (_, i) => ({
      name: `entity-${i}`,
      updates: { importance: (i % 10) + 1 },
    }));
    const t0 = performance.now();
    await em.batchUpdate(batch);
    return { opMs: performance.now() - t0 };
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 7. JSONL createRelations 500 in batches of 100 on 2000-entity graph
await benchAsync('jsonl_createRelations_500', async () => {
  const dir = makeTempDir('jsonl-rels');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const rm = new RelationManager(storage);
  try {
    await storage.saveGraph({ entities: seedGraph2000.entities, relations: [] });
    const t0 = performance.now();
    for (let i = 0; i < 500; i += 100) {
      await rm.createRelations(seedRelations2000.slice(i, i + 100));
    }
    return { opMs: performance.now() - t0 };
  } finally {
    await storage.close();
    removeDir(dir);
  }
});

// 8. SQLite write: 2000 entities in batches of 100
await benchAsync('sqlite_create_2000_batches_100', async () => {
  const dir = makeTempDir('sqlite-write');
  const storage = new SQLiteStorage(join(dir, 'memory.db'));
  const em = new EntityManager(storage);
  try {
    for (let i = 0; i < 2000; i += 100) {
      await em.createEntities(seedEntities2000.slice(i, i + 100));
    }
  } finally {
    storage.close();
    removeDir(dir);
  }
});

// 9. SQLite concurrent addObservations: 100 on entity-0
await benchAsync('sqlite_concurrent_addObs_100', async () => {
  const dir = makeTempDir('sqlite-lockwait');
  const storage = new SQLiteStorage(join(dir, 'memory.db'));
  const em = new EntityManager(storage);
  const om = new ObservationManager(storage);
  try {
    await em.createEntities(seedEntities2000.slice(0, 100));
    const t0 = performance.now();
    const waits = await Promise.all(
      Array.from({ length: 100 }, async (_, i) => {
        const s = performance.now();
        await om.addObservations([{ entityName: 'entity-0', contents: [`lock probe ${i}`] }]);
        return performance.now() - s;
      }),
    );
    const wallMs = performance.now() - t0;
    return {
      wallMs,
      p50Ms: pct(waits, 50),
      p99Ms: pct(waits, 99),
      maxWaitMs: Math.max(...waits),
    };
  } finally {
    storage.close();
    removeDir(dir);
  }
});

// 10. SQLite cold loadGraph (2000 entities + 2000 relations)
{
  const dir = makeTempDir('sqlite-load');
  const filePath = join(dir, 'memory.db');
  const prep = new SQLiteStorage(filePath);
  await prep.saveGraph(seedGraph2000);
  prep.close();
  try {
    await benchAsync('sqlite_loadGraph_2000', async () => {
      const storage = new SQLiteStorage(filePath);
      await storage.loadGraph();
      storage.close();
    });
  } finally {
    removeDir(dir);
  }
}

// 11. graphCopy: deepCopyPlain on 2000 entities + 2000 relations
benchSync('graphCopy_deepCopyPlain_2000', () => {
  const c = deepCopyPlain(seedGraph2000);
  return c.entities.length + c.relations.length;
});

// 12. graphCopy: borrowGraphView (non-prod guarded) on 2000 entities + 2000 relations
benchSync('graphCopy_borrowGraphView_2000', () => {
  const c = borrowGraphView(seedGraph2000);
  return c.entities.length + c.relations.length;
});

// 13. indexes: full index build on 2000 entities + 2000 relations
benchSync('indexes_build_2000', () => {
  const ni = new NameIndex();
  const ti = new TypeIndex();
  const lc = new LowercaseCache();
  const ri = new RelationIndex();
  const oi = new ObservationIndex();
  ni.build(seedGraph2000.entities);
  ti.build(seedGraph2000.entities);
  lc.build(seedGraph2000.entities);
  ri.build(seedGraph2000.relations);
  for (const e of seedGraph2000.entities) oi.add(e.name, e.observations);
  return ni.size + lc.size + ri.size + oi.getStats().wordCount;
});

// 14. BatchTransaction: 500 mixed ops on 2000-entity + 2000-relation graph (CPU apply, save stubbed)
{
  const dir = makeTempDir('batch-tx');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  await storage.saveGraph(seedGraph2000);
  (storage as unknown as { saveGraph: () => Promise<void> }).saveGraph = async () => undefined;
  try {
    await benchAsync('batchTransaction_500_mixed_ops', async () => {
      const bt = new BatchTransaction(storage);
      for (let i = 0; i < 150; i++) {
        bt.updateEntity(`entity-${1850 + i}`, { importance: (i % 10) + 1 });
      }
      for (let i = 0; i < 100; i++) {
        bt.createEntity({ name: `new-${i}`, entityType: 'topic-0', observations: [`obs ${i}`] });
      }
      for (let i = 0; i < 100; i++) {
        bt.createRelation({ from: `new-${i}`, to: `entity-${1900 + i}`, relationType: 'links' });
      }
      for (let i = 0; i < 100; i++) {
        bt.addObservations(`entity-${1850 + i}`, [`added-${i}`]);
      }
      for (let i = 0; i < 50; i++) {
        bt.deleteEntity(`entity-${1700 + i}`);
      }
      const res = await bt.execute();
      if (!res.success) throw new Error(res.error);
    });
  } finally {
    await storage.close();
    removeDir(dir);
  }
}

// 15. RelationManager: queryAsOf & timeline (100 calls on 2000-entity + 2000-relation graph)
{
  const dir = makeTempDir('rel-temporal');
  const storage = new GraphStorage(join(dir, 'memory.jsonl'));
  const temporalRelations: Relation[] = seedGraph2000.relations.map((r, i) => ({
    ...r,
    properties: {
      validFrom: `2025-0${(i % 9) + 1}-01`,
      validUntil: `2026-12-31`,
    },
  }));
  await storage.saveGraph({ entities: seedGraph2000.entities, relations: temporalRelations });
  const rm = new RelationManager(storage);
  try {
    await benchAsync('relationManager_queryAsOf_100', async () => {
      for (let i = 0; i < 100; i++) {
        await rm.queryAsOf(`entity-${i}`, '2026-01-15');
      }
    });
    await benchAsync('relationManager_timeline_100', async () => {
      for (let i = 0; i < 100; i++) {
        await rm.timeline(`entity-${i}`);
      }
    });
  } finally {
    await storage.close();
    removeDir(dir);
  }
}
